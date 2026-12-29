// /api/chat: cầu nối giữa khung chat ở trang chủ và mô hình AI.
// Có ANTHROPIC_API_KEY thì dùng Claude; chỉ có GROQ_API_KEY thì dùng gpt-oss-120b qua Groq (BUDGETSEL_PROVIDER để chọn hẳn).
// Khóa chỉ nằm trong biến môi trường trên Vercel, không bao giờ gửi xuống trình duyệt.
// Mỗi lần gọi là một bước của vòng lặp: trình duyệt gửi cả cuộc hội thoại (định dạng khối của Messages API), máy chủ hỏi
// mô hình một lượt, truyền dần suy nghĩ và chữ về theo dòng NDJSON, cuối cùng gửi tin nhắn đầy đủ để trình duyệt chạy công cụ.

import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM, SYSTEM_GROQ } from "./_ngu-canh.mjs";
import { TOOLS, TOOLS_GROQ } from "./_cong-cu.mjs";

const NHA = () => {
  const p = process.env.BUDGETSEL_PROVIDER;
  if (p === "anthropic" || p === "groq") return p;
  return process.env.ANTHROPIC_API_KEY ? "anthropic" : process.env.GROQ_API_KEY ? "groq" : null;
};
const MODEL = process.env.BUDGETSEL_MODEL || "claude-opus-5-5";
const EFFORT = ["low", "medium", "high"].includes(process.env.BUDGETSEL_EFFORT) ? process.env.BUDGETSEL_EFFORT : "medium";
const MAX_TOKENS = 32000;
const BETAS = ["server-side-fallback-2026-07-01"];

const GROQ_URL = (process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1") + "/chat/completions";
const GROQ_MODEL = process.env.BUDGETSEL_GROQ_MODEL || "openai/gpt-oss-120b";
const GROQ_EFFORT = ["low", "medium", "high"].includes(process.env.BUDGETSEL_GROQ_EFFORT) ? process.env.BUDGETSEL_GROQ_EFFORT : "low";
const GROQ_MAX = 2048; // gói miễn phí: 8.000 token mỗi phút, nên giữ phần trả lời ngắn

const GIOI_HAN = {
  body: 4_300_000,         // Vercel nhận tối đa 4,5 MB mỗi yêu cầu
  messages: 120,
  textChars: 60_000,       // mỗi khối chữ
  fileB64: 4_000_000,      // PDF hay ảnh, dạng base64
  files: 4,
  perIp10m: 60,            // số bước mỗi 10 phút cho một địa chỉ IP
  perIpDay: 400,
  dayAll: Number(process.env.BUDGETSEL_DAILY_CAP) || 3000, // tổng số bước mỗi ngày (mỗi phiên bản máy chủ)
};

const TOOLS_REQ = TOOLS.map(t => ({ ...t, eager_input_streaming: true }));
const TOOL_NAMES = new Set(TOOLS.map(t => t.name));

let client = null;
function getClient() {
  if (!client) client = new Anthropic({ maxRetries: 2 });
  return client;
}
const coKhoa = () => {
  const n = NHA();
  return n === "anthropic" ? Boolean(process.env.ANTHROPIC_API_KEY) : n === "groq" ? Boolean(process.env.GROQ_API_KEY) : false;
};

// ---- giới hạn lượt dùng (trong bộ nhớ, theo từng phiên bản máy chủ: chỉ để chặn lạm dụng thô) ----
const dem = new Map();
let ngay = "", demNgay = 0;
function choPhep(ip) {
  const now = Date.now(), d = new Date().toISOString().slice(0, 10);
  if (d !== ngay) { ngay = d; demNgay = 0; dem.clear(); }
  if (demNgay >= GIOI_HAN.dayAll) return "het_ngay";
  const r = dem.get(ip) || { t: [], ngay: 0 };
  r.t = r.t.filter(x => now - x < 600_000);
  if (r.t.length >= GIOI_HAN.perIp10m || r.ngay >= GIOI_HAN.perIpDay) return "qua_nhanh";
  r.t.push(now); r.ngay++; demNgay++;
  dem.set(ip, r);
  if (dem.size > 5000) for (const k of dem.keys()) { dem.delete(k); if (dem.size < 4000) break; }
  return null;
}

function ipCua(req) {
  const f = req.headers.get("x-forwarded-for");
  return (f ? f.split(",")[0] : req.headers.get("x-real-ip") || "?").trim();
}

function cungNguon(req) {
  const o = req.headers.get("origin");
  if (!o) return true; // trình duyệt luôn gửi Origin khi POST bằng fetch; thiếu thì là công cụ dòng lệnh, giới hạn lượt vẫn áp dụng
  let h;
  try { h = new URL(o).hostname; } catch { return false; }
  const host = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").split(":")[0];
  const them = (process.env.BUDGETSEL_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
  return h === host || h === "localhost" || h === "127.0.0.1" || them.includes(h);
}

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

// ---- kiểm tra cuộc hội thoại trình duyệt gửi lên ----
const KIEU_USER = new Set(["text", "tool_result", "document", "image"]);
const KIEU_AI = new Set(["text", "thinking", "redacted_thinking", "tool_use", "fallback"]);

function kiemTra(messages) {
  if (!Array.isArray(messages) || !messages.length) return "Thiếu tin nhắn.";
  if (messages.length > GIOI_HAN.messages) return "Cuộc trò chuyện quá dài.";
  if (messages[0].role !== "user" || messages[messages.length - 1].role !== "user") return "Sai thứ tự tin nhắn.";
  let files = 0;
  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];
    if (!m || (m.role !== "user" && m.role !== "assistant")) return "Sai vai trò tin nhắn.";
    if (i && messages[i - 1].role === m.role) return "Sai thứ tự tin nhắn.";
    if (!Array.isArray(m.content) || !m.content.length) return "Tin nhắn rỗng.";
    const ok = m.role === "user" ? KIEU_USER : KIEU_AI;
    for (const b of m.content) {
      if (!b || !ok.has(b.type)) return "Có khối nội dung không được hỗ trợ.";
      if (b.type === "text" && (typeof b.text !== "string" || b.text.length > GIOI_HAN.textChars)) return "Đoạn chữ quá dài.";
      if (b.type === "tool_use" && !/^[\w-]{1,64}$/.test(b.name)) return "Tên công cụ không hợp lệ.";
      if (b.type === "tool_result") {
        if (typeof b.tool_use_id !== "string") return "Kết quả công cụ không hợp lệ.";
        if (typeof b.content === "string" && b.content.length > GIOI_HAN.textChars) return "Kết quả công cụ quá dài.";
        if (b.content !== undefined && typeof b.content !== "string") return "Kết quả công cụ phải là chữ.";
      }
      if (b.type === "document" || b.type === "image") {
        const s = b.source;
        if (!s || s.type !== "base64" || typeof s.data !== "string" || s.data.length > GIOI_HAN.fileB64) return "Tệp không hợp lệ hoặc quá lớn.";
        if (b.type === "document" && s.media_type !== "application/pdf") return "Chỉ nhận PDF.";
        if (b.type === "image" && !["image/png", "image/jpeg", "image/webp", "image/gif"].includes(s.media_type)) return "Định dạng ảnh không hỗ trợ.";
        if (++files > GIOI_HAN.files) return "Quá nhiều tệp trong một cuộc trò chuyện.";
      }
    }
  }
  return null;
}

export function GET() {
  const on = coKhoa(), n = NHA();
  return json({ ai: on, nha: on ? n : null, model: on ? (n === "groq" ? GROQ_MODEL : MODEL) : null, tep: on && n === "anthropic", tools: TOOLS });
}

export async function POST(req) {
  if (!cungNguon(req)) return json({ loi: "nguon", msg: "Không nhận yêu cầu từ trang khác." }, 403);
  if (!coKhoa()) return json({ loi: "chua_cau_hinh", msg: "Máy chủ chưa có khóa AI." }, 503);

  const len = Number(req.headers.get("content-length") || 0);
  if (len > GIOI_HAN.body) return json({ loi: "qua_lon", msg: "Yêu cầu quá lớn." }, 413);
  let body;
  try {
    const raw = await req.text();
    if (raw.length > GIOI_HAN.body) return json({ loi: "qua_lon", msg: "Yêu cầu quá lớn." }, 413);
    body = JSON.parse(raw);
  } catch { return json({ loi: "yeu_cau", msg: "Dữ liệu gửi lên không đọc được." }, 400); }

  const sai = kiemTra(body && body.messages);
  if (sai) return json({ loi: "yeu_cau", msg: sai }, 400);

  const chan = choPhep(ipCua(req));
  if (chan) return json({ loi: chan, msg: chan === "het_ngay" ? "Hôm nay trợ lý AI đã hết lượt." : "Bạn gửi hơi nhanh, chờ vài phút nhé." }, 429);

  if (NHA() === "groq") return groq(req, body.messages);

  const params = {
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system: SYSTEM,
    tools: TOOLS_REQ,
    messages: body.messages,
    thinking: { type: "adaptive", display: "summarized" },
    output_config: { effort: EFFORT },
    cache_control: { type: "ephemeral" },
    betas: BETAS,
    fallbacks: "default",
  };

  const enc = new TextEncoder();
  let dung = false;
  let stream = null;
  const out = new ReadableStream({
    async start(ctrl) {
      const gui = o => { if (!dung) { try { ctrl.enqueue(enc.encode(JSON.stringify(o) + "\n")); } catch { dung = true; } } };
      let lanThu = 0;
      for (;;) {
        stream = getClient().beta.messages.stream(params, { signal: req.signal });
        stream.on("streamEvent", ev => {
          if (ev.type === "message_start") gui({ t: "bat_dau", model: ev.message.model });
          else if (ev.type === "content_block_start") {
            const b = ev.content_block;
            if (b.type === "tool_use") gui({ t: "cong_cu", ten: b.name });
            else if (b.type === "fallback") gui({ t: "doi_mo_hinh", tu: b.from && b.from.model, sang: b.to && b.to.model });
            else if (b.type === "thinking" || b.type === "redacted_thinking") gui({ t: "nghi_moi" });
          }
        });
        stream.on("thinking", d => gui({ t: "nghi", d }));
        stream.on("text", d => gui({ t: "chu", d }));
        try {
          const m = await stream.finalMessage();
          gui({ t: "xong", msg: { id: m.id, model: m.model, content: m.content, stop_reason: m.stop_reason, stop_details: m.stop_details || null } });
          break;
        } catch (err) {
          if (dung || req.signal.aborted) break;
          if (!(err instanceof Anthropic.APIError) && lanThu++ < 2) {
            // Đầu vào công cụ không đọc được, hoặc kết nối rớt giữa chừng: hỏi lại lượt này.
            gui({ t: "thu_lai" });
            continue;
          }
          const st = err instanceof Anthropic.APIError ? err.status : 0;
          console.error("chat: lỗi", st, err && err.message);
          const loi = st === 429 ? "ban" : st === 529 || st === 503 ? "qua_tai" : st === 401 || st === 403 ? "khoa" : st === 400 ? "yeu_cau" : "loi";
          gui({ t: "loi", loi, msg: loi === "ban" || loi === "qua_tai" ? "Trợ lý AI đang bận, thử lại sau ít phút." : "Trợ lý AI gặp lỗi." });
          break;
        }
      }
      if (!dung) { dung = true; try { ctrl.close(); } catch {} }
    },
    cancel() { dung = true; try { stream && stream.abort(); } catch {} },
  });

  return new Response(out, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" },
  });
}

// ---------------- Groq (định dạng OpenAI) ----------------
// Đổi cuộc hội thoại dạng khối sang tin nhắn OpenAI. Suy nghĩ không gửi lại; tệp ảnh/PDF quét thì mô hình này không đọc được.
function sangOpenAI(messages) {
  const out = [{ role: "system", content: SYSTEM_GROQ }];
  for (const m of messages) {
    if (m.role === "user") {
      for (const b of m.content) if (b.type === "tool_result") out.push({ role: "tool", tool_call_id: b.tool_use_id, content: typeof b.content === "string" ? b.content : "" });
      const t = m.content.filter(b => b.type === "text").map(b => b.text);
      const f = m.content.filter(b => b.type === "document" || b.type === "image").length;
      if (f) t.unshift(`[Có ${f} tệp ảnh hoặc PDF dạng ảnh; mô hình hiện tại không đọc được, hãy báo người dùng.]`);
      if (t.length) out.push({ role: "user", content: t.join("\n\n") });
    } else {
      const text = m.content.filter(b => b.type === "text").map(b => b.text).join("\n\n");
      const calls = m.content.filter(b => b.type === "tool_use").map(b => ({ id: b.id, type: "function", function: { name: b.name, arguments: JSON.stringify(b.input ?? {}) } }));
      if (!text && !calls.length) continue;
      const o = { role: "assistant", content: text };
      if (calls.length) o.tool_calls = calls;
      out.push(o);
    }
  }
  return out;
}

const ngu = ms => new Promise(r => setTimeout(r, ms));

function groq(req, messages) {
  const enc = new TextEncoder();
  let dung = false;
  const ac = new AbortController();
  req.signal.addEventListener("abort", () => ac.abort());
  const out = new ReadableStream({
    async start(ctrl) {
      const gui = o => { if (!dung) { try { ctrl.enqueue(enc.encode(JSON.stringify(o) + "\n")); } catch { dung = true; } } };
      const body = {
        model: GROQ_MODEL, messages: sangOpenAI(messages), tools: TOOLS_GROQ, tool_choice: "auto", stream: true,
        reasoning_effort: GROQ_EFFORT, include_reasoning: true, max_completion_tokens: GROQ_MAX,
      };
      let lan = 0;
      for (;;) {
        let r;
        try {
          r = await fetch(GROQ_URL, { method: "POST", signal: ac.signal, headers: { authorization: `Bearer ${process.env.GROQ_API_KEY}`, "content-type": "application/json" }, body: JSON.stringify(body) });
        } catch (e) {
          if (!ac.signal.aborted) { console.error("groq: mạng", e && e.message); gui({ t: "loi", loi: "loi", msg: "Không kết nối được trợ lý AI." }); }
          break;
        }
        if (!r.ok) {
          const txt = await r.text().catch(() => "");
          const doi = Number(r.headers.get("retry-after"));
          // Gói miễn phí: hết lượt trong phút thì chờ một chút rồi thử lại một lần.
          if (r.status === 429 && lan++ === 0 && doi > 0 && doi <= 20) { gui({ t: "cho", s: Math.ceil(doi) }); await ngu(doi * 1000 + 300); if (ac.signal.aborted) break; continue; }
          // Mô hình viết lời gọi công cụ sai cú pháp: hỏi lại một lần.
          if (r.status === 400 && /tool_use_failed/.test(txt) && lan++ < 2) { gui({ t: "thu_lai" }); continue; }
          if (r.status >= 500 && lan++ < 2) { await ngu(800); continue; }
          console.error("groq: lỗi", r.status, txt.slice(0, 300));
          const loi = r.status === 429 ? "ban" : r.status === 401 || r.status === 403 ? "khoa" : r.status === 400 || r.status === 413 || r.status === 422 ? "yeu_cau" : "qua_tai";
          gui({ t: "loi", loi, msg: loi === "ban" ? "Trợ lý AI miễn phí đã hết lượt, thử lại sau ít phút." : loi === "yeu_cau" ? "Trợ lý AI không nhận yêu cầu này." : "Trợ lý AI đang gặp lỗi." });
          break;
        }
        gui({ t: "bat_dau", model: GROQ_MODEL });
        const rd = r.body.getReader(), dec = new TextDecoder();
        let buf = "", text = "", fin = null, nghi = false, id = "groq", calls = [], hong = null;
        try {
          for (;;) {
            const { value, done } = await rd.read(); if (done) break;
            buf += dec.decode(value, { stream: true });
            let i; while ((i = buf.indexOf("\n")) >= 0) {
              const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
              if (!line.startsWith("data:")) continue;
              const d = line.slice(5).trim(); if (d === "[DONE]") continue;
              let c; try { c = JSON.parse(d); } catch { continue; }
              if (c.error) { hong = c.error; continue; }
              if (c.id) id = c.id;
              const ch = c.choices && c.choices[0]; if (!ch) continue;
              const dl = ch.delta || {};
              const rs = dl.reasoning ?? dl.reasoning_content;
              if (rs) { if (!nghi) { nghi = true; gui({ t: "nghi_moi" }); } gui({ t: "nghi", d: rs }); }
              if (dl.content) { text += dl.content; gui({ t: "chu", d: dl.content }); }
              for (const tc of dl.tool_calls || []) {
                const k = tc.index ?? calls.length;
                if (!calls[k]) { calls[k] = { id: tc.id || `call_${Date.now()}_${k}`, name: "", args: "" }; }
                if (tc.id) calls[k].id = tc.id;
                if (tc.function?.name) { if (!calls[k].name) gui({ t: "cong_cu", ten: tc.function.name }); calls[k].name += tc.function.name; }
                if (tc.function?.arguments) calls[k].args += tc.function.arguments;
              }
              if (ch.finish_reason) fin = ch.finish_reason;
            }
          }
        } catch (e) {
          if (ac.signal.aborted) break;
          if (lan++ < 2) { gui({ t: "thu_lai" }); continue; }
          gui({ t: "loi", loi: "loi", msg: "Mất kết nối với trợ lý AI." }); break;
        }
        if (hong) {
          if (/tool_use_failed/.test(JSON.stringify(hong)) && lan++ < 2) { gui({ t: "thu_lai" }); continue; }
          console.error("groq: lỗi trong luồng", JSON.stringify(hong).slice(0, 300));
          gui({ t: "loi", loi: "loi", msg: "Trợ lý AI gặp lỗi." }); break;
        }
        const content = [];
        if (text) content.push({ type: "text", text });
        for (const c of calls.filter(Boolean)) {
          let input; try { input = c.args ? JSON.parse(c.args) : {}; } catch { input = { _khong_doc_duoc: c.args.slice(0, 2000) }; }
          content.push({ type: "tool_use", id: String(c.id).replace(/[^\w-]/g, "_").slice(0, 64), name: /^[\w-]{1,64}$/.test(c.name) ? c.name : "khong_ro", input });
        }
        const stop = calls.length ? "tool_use" : fin === "length" ? "max_tokens" : "end_turn";
        gui({ t: "xong", msg: { id, model: GROQ_MODEL, content, stop_reason: stop, stop_details: null } });
        break;
      }
      if (!dung) { dung = true; try { ctrl.close(); } catch {} }
    },
    cancel() { dung = true; ac.abort(); },
  });
  return new Response(out, { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" } });
}
