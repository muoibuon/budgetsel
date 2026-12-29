/* BudgetSel: khung chat ở trang chủ.
   Trợ lý AI (Claude, qua /api/chat) đọc tin nhắn, gọi các công cụ bên dưới; công cụ chạy ngay trong trình duyệt
   trên bảng St và bộ giải nhánh cận của BudgetSel. Không có AI (chưa cấu hình, mất mạng, lỗi) thì dùng bộ đọc câu
   trong chat-hieu.js. */
(function () {
"use strict";
const H = window.BSHieu, $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nf = (x, d = 2) => Number.isFinite(+x) ? (+x).toLocaleString("vi-VN", { maximumFractionDigits: d }) : "?";
const KEY = "budgetsel-trang-chu-1", HKEY = "budgetsel-trang-chu-ai-1", HANDOFF = "budgetsel-tu-chat";
const MAX_BUOC = 10;

/* ---------------- trạng thái ---------------- */
let St = H.blank(), undo = [], log = [], hist = [], last = null;
const api = { on: null, khoa: false, ten: null, tools: null, model: null, nha: null, tep: false };
let busy = false, ctl = null, kem = [];

function luu() {
  try { localStorage.setItem(KEY, JSON.stringify({ St, undo: undo.slice(-20), log: log.slice(-80) })); } catch (e) {}
  try { sessionStorage.setItem(HKEY, JSON.stringify(hist)); } catch (e) { try { sessionStorage.removeItem(HKEY); } catch (e2) {} }
}
function nap() {
  try { const z = JSON.parse(localStorage.getItem(KEY)); if (z && z.St && Array.isArray(z.St.rows)) { St = { ...H.blank(), ...z.St }; undo = Array.isArray(z.undo) ? z.undo : []; log = Array.isArray(z.log) ? z.log : []; } } catch (e) {}
  try { const h = JSON.parse(sessionStorage.getItem(HKEY)); if (Array.isArray(h)) hist = h; } catch (e) {}
}
const ghiLai = () => { undo.push(H.clone(St)); if (undo.length > 30) undo.shift(); };

/* mã giới hạn: tien, kg, gio, lit; giới hạn riêng lưu là "x:<tên không dấu>" */
const keyOf = ma => { ma = String(ma || "").trim(); if (H.KIND[ma]) return ma; if (ma.startsWith("x:")) return ma; return "x:" + H.plain(ma.replace(/_/g, " ")); };
const maOf = k => H.KIND[k] ? k : k.slice(2).replace(/ /g, "_");
const resOf = k => St.res.find(q => q.k === k);
const tenGH = q => q.n + (q.u ? ` (${q.u})` : "");
const timMon = ten => { const p = H.plain(ten); let j = St.rows.findIndex(r => H.plain(r.ten) === p); return j; };
const timMonLong = ten => { const j = timMon(ten); return j >= 0 ? j : H.findRow(St, ten); };

/* ---------------- dữ liệu mẫu (trùng với các mẫu của công cụ đầy đủ) ---------------- */
const MAU = {
  mua_sam: { val: "Mức cần", res: [["tien", "Tiền", "nghìn đ", 3000, 1]], rows: "Tai nghe Bluetooth|6|450\nTai nghe chống ồn|8|1500\nChuột không dây|6|250\nBàn phím cơ|5|900\nỔ cứng di động|7|1200\nĐèn bàn|5|300\nBalo|6|400\nKhóa học trực tuyến|8|500\nBình giữ nhiệt|4|200\nGiày chạy bộ|6|1100\nSách|6|250" },
  vali: { val: "Mức cần", res: [["kg", "Khối lượng", "kg", 7, .001], ["lit", "Thể tích", "lít", 35, 1]], rows: "Laptop|9|1500,3|M02||bắt buộc\nSạc laptop|7|350,0.8\nMáy ảnh|8|900,2.5\nQuần áo ba ngày|10|1800,8|||bắt buộc\nÁo khoác dày|5|900,6|/M06\nÁo khoác mỏng|5|350,3|/M05\nÔ gấp|5|300,0.8\nGiày thể thao|4|700,5\nDép|4|300,2\nĐồ vệ sinh cá nhân|7|400,1\nPin dự phòng|7|350,0.4\nSách|3|400,1\nMáy tính bảng|5|500,0.8\nBình nước|4|350,1" },
  vali5: { val: "Mức cần", res: [["kg", "Khối lượng", "kg", 7, 1]], rows: "Máy ảnh|8|1\nLaptop|8|2\nSách|3|1\nQuần áo|10|4\nGiày|3|3" },
  tuan: { val: "Quan trọng", res: [["gio", "Thời gian", "giờ", 24, 1], ["x:nang luong", "Năng lượng", "điểm", 22, 1]], rows: "Ôn thi|10|8,5|||bắt buộc\nLàm bài tập nhóm|8|5,4\nTập thể dục ba buổi|7|3,3\nDọn phòng|4|2,2\nĐi làm thêm|7|8,5\nGặp bạn bè|6|3,1\nHọc ngoại ngữ|7|4,3\nĐọc sách|4|3,1\nNấu ăn cho cả tuần|6|3,2\nSửa xe|5|2,2\nXem phim|3|2,1" },
  nhap_hang: { val: "Lãi dự kiến (nghìn đ)", res: [["tien", "Vốn", "nghìn đ", 10000, 1], ["x:cho kho", "Chỗ kho", "ngăn", 20, 1]], rows: "Mì gói (10 thùng)|260|1100,4\nNước suối (20 thùng)|320|1500,7\nSữa hộp (8 thùng)|410|2300,4\nBánh quy (6 thùng)|290|1300,3\nDầu ăn (5 thùng)|330|2100,3\nGiấy vệ sinh (15 bịch)|280|1000,6\nVở học sinh (100 cuốn)|240|700,2\nBút bi (10 hộp)|150|350,1\nCà phê gói (6 thùng)|450|2400,2\nNước giặt (6 thùng)|360|2200,4" },
  clb: { val: "Điểm", san: 5, res: [["tien", "Kinh phí", "nghìn đ", 12000, 1], ["x:gio may", "Giờ máy", "giờ", 90, 1], ["x:gio cong", "Giờ công", "giờ", 480, 1], ["x:rui ro", "Rủi ro", "điểm", null, 1]], rows: "Robot dò line cải tiến|7.8|1200,6,60,2\nCánh tay robot ba bậc|8.6|3400,32,110,3|M05\nDrone khung in 3D|8.1|2900,28,90,4|/M11\nTrạm đo chất lượng không khí|7.2|900,5,40,1\nMạch điều khiển động cơ dùng chung|7|1100,4,45,2\nXe giao đồ trong khuôn viên|8.8|4200,24,140,4|M05\nMáy in 3D tự lắp|7.5|3600,18,80,3\nBộ kit dạy lập trình cho tân sinh viên|8.3|1500,10,50,1\nBàn phím cơ tự thiết kế|6.4|1300,12,35,1\nTủ linh kiện thông minh|7.6|1800,9,55,2\nDrone quan sát ruộng lúa|8.4|3800,20,120,4|/M03\nGăng tay điều khiển robot|7.9|1700,11,70,3|M02\nRobot sumo|8|1600,14,65,2\nĐèn học tự chỉnh sáng|6.2|600,4,25,1\nHệ tưới vườn tự động|7.1|1000,6,40,1\nLoa không dây vỏ gỗ|5.9|800,16,30,1" },
};
function mau(ten) {
  const T = MAU[ten], S = { ...H.blank(), val: T.val, san: T.san || 0 };
  S.res = T.res.map(([k, n, u, b]) => ({ k, n, u, b }));
  const L = T.rows.split("\n").map(l => l.split("|"));
  S.rows = L.map(([t, v, a]) => ({ ten: t, v: +v, vg: 0, a: Object.fromEntries(a.split(",").map((z, i) => [T.res[i][0], Math.round(+z * T.res[i][4] * 1e6) / 1e6])), ghim: 0, can: [], trung: [] }));
  L.forEach(([, , , rule, , g], j) => {
    const r = S.rows[j];
    if (g === "bắt buộc") r.ghim = 1; else if (g === "loại") r.ghim = -1;
    if (rule) { const k = +rule.replace(/\D/g, "") - 1; if (S.rows[k]) (rule[0] === "/" ? r.trung : r.can).push(S.rows[k].ten); }
  });
  return S;
}

/* ---------------- bộ giải (chạy trong luồng phụ để trang không đứng) ---------------- */
let wk = null, wid = 0; const cho = new Map();
function giaiNhieu(jobs) {
  if (wk !== false) try {
    if (!wk) {
      const src = duSolve.toString() + ";onmessage=e=>{const[id,J]=e.data;postMessage([id,J.map(([M,l])=>duSolve(M,l))])}";
      const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
      wk = new Worker(url); URL.revokeObjectURL(url);
      wk.onmessage = e => { const f = cho.get(e.data[0]); cho.delete(e.data[0]); f && f(e.data[1]); };
      wk.onerror = () => { wk = false; for (const [id, f] of cho) { cho.delete(id); f(null); } };
    }
    return new Promise(res => { const id = ++wid; cho.set(id, r => res(r || jobs.map(([M, l]) => duSolve(M, Math.min(l, 400))))); wk.postMessage([id, jobs]); });
  } catch (e) { wk = false; }
  return Promise.resolve(jobs.map(([M, l]) => duSolve(M, Math.min(l, 400))));
}
const tongV = (x, rows = St.rows) => x ? rows.reduce((s, r, j) => s + (x[j] ? +r.v || 0 : 0), 0) : null;
function lech(x, y, rows) { const bo = [], them = []; rows.forEach((r, j) => { if (x[j] && !y[j]) bo.push(r.ten); if (!x[j] && y[j]) them.push(r.ten); }); return [bo, them]; }

async function giai(S = St, lyDo = true) {
  const { M, R, n } = H.model(S);
  if (!n) return { loi: "Bảng chưa có món nào." };
  if (!R.length) return { loi: "Chưa có giới hạn nào có mức tối đa, nên mọi món đều chọn được. Hãy cho biết ít nhất một giới hạn." };
  const [opt] = await giaiNhieu([[M, n > 80 ? 2500 : 1500]]);
  const out = { S, M, R, opt, why: null };
  if (lyDo && opt.x && n <= 60) {
    const J = [], idx = [];
    for (let j = 0; j < n; j++) if (!M.fix[j]) { const f = M.fix.slice(); f[j] = opt.x[j] ? -1 : 1; J.push([{ ...M, fix: f }, n > 30 ? 120 : 250]); idx.push(j); }
    const W = J.length ? await giaiNhieu(J) : [];
    out.why = {}; idx.forEach((j, i) => out.why[j] = W[i]);
  }
  return out;
}
function lyDo(z, j) {
  const { M, opt, why, S } = z, on = opt.x[j];
  if (M.fix[j] > 0) return "Bạn đã ghim bắt buộc.";
  if (M.fix[j] < 0) return "Bạn đã ghim loại.";
  const w = why && why[j];
  if (!w) return on ? "Nằm trong phương án tốt nhất tìm được." : M.v[j] <= 0 ? "Không vượt điểm sàn." : "Không vào được phương án tốt nhất tìm được.";
  const ab = w.sure && opt.sure ? "" : "khoảng ";
  if (on) { if (!w.x) return "Bỏ đi thì không còn cách chọn hợp lệ."; const d = opt.val - w.val; return d > 1e-6 ? `Bỏ đi thì tổng giảm ${ab}${nf(d)}.` : "Có cách khác ngang giá trị mà không cần món này."; }
  if (!w.x) return M.A.some((a, i) => a[j] > M.b[i]) ? "Một mình nó đã vượt giới hạn." : "Không thể chọn cùng các giới hạn và món đã ghim.";
  const d = opt.val - w.val, [bo, them] = lech(opt.x, w.x, S.rows), t = them.filter(z => z !== S.rows[j].ten);
  const vs = `bỏ ${bo.join(", ") || "không món nào"}${t.length ? ` và thêm ${t.join(", ")}` : ""}`;
  return d <= 1e-6 ? `Ngang giá trị: chọn được nếu ${vs}.` : `Muốn chọn phải ${vs}; tổng giảm ${ab}${nf(d)}.`;
}
const dungGH = (z, x) => z.R.map((q, i) => ({ q, d: z.M.A[i].reduce((s, a, j) => s + (x[j] ? a : 0), 0), b: z.M.b[i] }));
const phanTram = o => (o.ub - o.val) / Math.max(1e-9, Math.abs(o.val)) * 100;

/* ---------------- công cụ cho trợ lý ---------------- */
const ghimSo = g => g === "bat_buoc" ? 1 : g === "loai" ? -1 : 0;
const ghimChu = g => g > 0 ? "bat_buoc" : g < 0 ? "loai" : undefined;
function bangChoAI() {
  return {
    gioi_han: St.res.map(q => ({ ma: maOf(q.k), ten: q.n, don_vi: q.u, toi_da: q.b })),
    diem_san: +St.san || 0, thang_diem: St.val,
    mon: St.rows.map(r => {
      const o = { ten: r.ten, muc_can: r.v, chi_phi: Object.fromEntries(Object.entries(r.a).map(([k, v]) => [maOf(k), v])) };
      if (r.vg) o.muc_can_uoc_doan = true;
      if (r.ghim) o.ghim = ghimChu(r.ghim);
      if (r.can.length) o.can_co = r.can;
      if (r.trung.length) o.trung_voi = r.trung;
      return o;
    }),
  };
}
const CC = {
  dat_gioi_han(p) {
    ghiLai(); const ghi = [], cb = [];
    for (const g of p.gioi_han || []) {
      const k = keyOf(g.ma);
      if (g.xoa) { St.res = St.res.filter(q => q.k !== k); St.rows.forEach(r => delete r.a[k]); ghi.push(`bỏ giới hạn ${g.ten || g.ma}`); continue; }
      let q = resOf(k);
      if (!q) { if (St.res.length >= 8) { cb.push("Tối đa 8 giới hạn."); continue; } q = { k, n: g.ten || H.KIND[k]?.n || g.ma, u: g.don_vi ?? H.KIND[k]?.u ?? "", b: null }; St.res.push(q); }
      if (g.ten) q.n = g.ten;
      if (g.don_vi !== undefined && !H.KIND[k]) q.u = g.don_vi;
      if (g.toi_da !== undefined) q.b = g.toi_da;
      ghi.push(q.b == null ? `${q.n}: chưa có mức tối đa` : `${q.n} tối đa ${nf(q.b)} ${q.u}`.trim());
    }
    if (p.diem_san !== undefined) { St.san = p.diem_san; ghi.push(`điểm sàn ${nf(p.diem_san)}`); }
    return { note: "Giới hạn: " + (ghi.join("; ") || "không đổi"), out: { ok: true, gioi_han: bangChoAI().gioi_han, diem_san: +St.san || 0, canh_bao: cb } };
  },
  ghi_mon(p) {
    ghiLai(); const them = [], sua = [], cb = [];
    let gh = null; /* đặt luôn giới hạn trong cùng lời gọi; một lần hoàn tác lùi cả hai */
    if (p.gioi_han && p.gioi_han.length) { gh = CC.dat_gioi_han({ gioi_han: p.gioi_han }); undo.pop(); cb.push(...gh.out.canh_bao); }
    if (p.thay_het) St.rows = [];
    for (const m of p.mon) {
      let j = timMon(m.ten), r;
      if (j < 0) {
        if (St.rows.length >= 200) { cb.push("Tối đa 200 món."); break; }
        r = { ten: m.ten.trim().slice(0, 120), v: 5, vg: 1, a: {}, ghim: 0, can: [], trung: [] }; St.rows.push(r); them.push(r.ten);
      } else { r = St.rows[j]; sua.push(r.ten); }
      if (m.muc_can !== undefined) { r.v = m.muc_can; r.vg = m.muc_can_uoc_doan ? 1 : 0; } else if (j < 0) cb.push(`${r.ten}: chưa có mức cần, tạm để 5.`);
      for (const [ma, v] of Object.entries(m.chi_phi || {})) {
        const k = keyOf(ma);
        if (!resOf(k)) { if (St.res.length >= 8) { cb.push(`Bỏ qua chi phí "${ma}" vì đã đủ 8 giới hạn.`); continue; } St.res.push({ k, n: H.KIND[k]?.n || ma.replace(/_/g, " "), u: H.KIND[k]?.u || "", b: null }); cb.push(`Đã tạo giới hạn "${ma}" nhưng chưa có mức tối đa.`); }
        r.a[k] = v;
      }
      if (m.ghim) r.ghim = ghimSo(m.ghim);
    }
    const note = [them.length && `thêm ${them.length} món (${them.slice(0, 6).join(", ")}${them.length > 6 ? "…" : ""})`, sua.length && `sửa ${sua.slice(0, 6).join(", ")}${sua.length > 6 ? "…" : ""}`].filter(Boolean).join("; ");
    return { note: (gh ? gh.note + ". " : "") + "Bảng: " + (note || "không đổi"), out: { ok: true, them, sua, canh_bao: [...new Set(cb)], so_mon: St.rows.length, ...(gh ? { gioi_han: gh.out.gioi_han } : {}) } };
  },
  xoa_mon(p) {
    ghiLai(); const xoa = [], thieu = [];
    for (const t of p.ten) { const j = timMonLong(t); if (j < 0) { thieu.push(t); continue; } xoa.push(St.rows[j].ten); St.rows.splice(j, 1); }
    St.rows.forEach(r => { r.can = r.can.filter(z => !xoa.includes(z)); r.trung = r.trung.filter(z => !xoa.includes(z)); });
    return { note: xoa.length ? `Xóa ${xoa.join(", ")}` : "Không xóa món nào", out: { xoa, khong_thay: thieu, so_mon: St.rows.length } };
  },
  dat_rang_buoc(p) {
    ghiLai(); const ok = [], loi = [];
    for (const c of p.rang_buoc) {
      const a = timMonLong(c.a), b = timMonLong(c.b);
      if (a < 0 || b < 0 || a === b) { loi.push(`Không tìm thấy ${a < 0 ? c.a : c.b}.`); continue; }
      const A = St.rows[a], B = St.rows[b];
      if (c.loai === "can_co") { A.can = A.can.filter(z => z !== B.ten); if (!c.bo) A.can.push(B.ten); ok.push(`${A.ten} ${c.bo ? "không còn cần" : "cần có"} ${B.ten}`); }
      else { A.trung = A.trung.filter(z => z !== B.ten); B.trung = B.trung.filter(z => z !== A.ten); if (!c.bo) A.trung.push(B.ten); ok.push(`${A.ten} ${c.bo ? "không còn trùng với" : "và"} ${B.ten}${c.bo ? "" : " chỉ chọn một"}`); }
    }
    return { note: "Luật: " + (ok.join("; ") || "không đổi"), out: { da_dat: ok, loi } };
  },
  async giai() {
    const z = await giai();
    if (z.loi) return { note: z.loi, out: { loi: z.loi }, loi: true };
    last = z;
    const { opt, S } = z;
    if (!opt.x) { const msg = "Không có cách chọn nào thỏa mọi giới hạn cùng các món đã ghim bắt buộc."; return { note: msg, out: { kha_thi: false, loi: msg }, loi: true }; }
    const card = theKetQua(z);
    const out = {
      chon: S.rows.filter((r, j) => opt.x[j]).map(r => r.ten), khong_chon: S.rows.filter((r, j) => !opt.x[j]).map(r => r.ten),
      tong_diem: tongV(opt.x, S.rows), chung_nhan_toi_uu: !!opt.sure,
      dung: dungGH(z, opt.x).map(({ q, d, b }) => ({ gioi_han: q.n, ma: maOf(q.k), da_dung: +d.toFixed(4), toi_da: b, con_lai: +(b - d).toFixed(4), don_vi: q.u })),
      so_nut_da_xet: opt.nodes,
    };
    if (+S.san) out.tong_sau_tru_san = +opt.val.toFixed(4);
    if (!opt.sure) out.con_cach_toi_uu_nhieu_nhat_phan_tram = +phanTram(opt).toFixed(1);
    const chua = S.res.filter(q => q.b == null).map(q => q.n); if (chua.length) out.gioi_han_chua_tinh = chua;
    const uoc = S.rows.filter(r => r.vg).map(r => r.ten); if (uoc.length) out.muc_can_dang_uoc_doan = uoc;
    if (z.why) out.ly_do = Object.fromEntries(S.rows.map((r, j) => [r.ten, lyDo(z, j)]));
    return { card, out };
  },
  async thu_neu(p) {
    const goc = await giai(St, false);
    if (goc.loi) return { note: goc.loi, out: { loi: goc.loi }, loi: true };
    const hang = [];
    for (const pa of p.phuong_an) {
      const S = H.clone(St), loi = [];
      for (const g of pa.gioi_han || []) { const q = S.res.find(r => r.k === keyOf(g.ma)); if (q) q.b = g.toi_da; else loi.push(`không có giới hạn ${g.ma}`); }
      for (const g of pa.ghim || []) { const j = S.rows.findIndex(r => H.plain(r.ten) === H.plain(g.ten)); const jj = j >= 0 ? j : H.findRow(S, g.ten); if (jj >= 0) S.rows[jj].ghim = ghimSo(g.ghim); else loi.push(`không có món ${g.ten}`); }
      const z = await giai(S, false);
      const ten = pa.ten || [...(pa.gioi_han || []).map(g => `${maOf(keyOf(g.ma))} = ${nf(g.toi_da)}`), ...(pa.ghim || []).map(g => `${g.ten}: ${g.ghim}`)].join(", ");
      if (z.loi || !z.opt.x) { hang.push({ ten, kha_thi: false, loi: z.loi || "Không có cách chọn hợp lệ.", canh_bao: loi }); continue; }
      const [bo, them] = lech(goc.opt.x || z.opt.x.map(() => 0), z.opt.x, St.rows);
      hang.push({ ten, kha_thi: true, tong_diem: tongV(z.opt.x, S.rows), chenh: +(tongV(z.opt.x, S.rows) - (tongV(goc.opt.x, St.rows) || 0)).toFixed(4), them, bot: bo, chung_nhan_toi_uu: !!z.opt.sure, canh_bao: loi });
    }
    const out = { hien_tai: goc.opt.x ? { tong_diem: tongV(goc.opt.x, St.rows), chung_nhan_toi_uu: !!goc.opt.sure } : { kha_thi: false }, phuong_an: hang };
    return { card: theSoSanh(out), out };
  },
  xem_bang() { return { note: "Đọc bảng", out: bangChoAI(), im: true }; },
  lam_moi_bang() { ghiLai(); St = H.blank(); last = null; return { note: "Đã xóa trắng bảng", out: { ok: true } }; },
  nap_vi_du(p) {
    ghiLai(); St = mau(p.mau); last = null;
    const ten = { vali: "Vali 7 kg của Minh", vali5: "Ví dụ 5 món trong phim", nhap_hang: "Nhập hàng của cô Lan", clb: "Dự án câu lạc bộ", mua_sam: "Mua sắm 3 triệu", tuan: "Việc trong tuần" }[p.mau];
    return { note: `Nạp mẫu: ${ten}, ${St.rows.length} món`, out: { ok: true, ...bangChoAI() } };
  },
};

/* kiểm tra đầu vào công cụ theo JSON Schema (đủ cho các kiểu dùng ở đây) */
function hopLe(s, v, p = "input") {
  if (!s) return null;
  if (s.enum && !s.enum.includes(v)) return `${p} phải là một trong ${s.enum.join(", ")}`;
  const T = Array.isArray(s.type) ? s.type : s.type ? [s.type] : null;
  const kieu = v === null ? "null" : Array.isArray(v) ? "array" : typeof v === "number" ? (Number.isFinite(v) ? "number" : "nan") : typeof v;
  if (T && !T.some(t => t === kieu || t === "integer" && kieu === "number" && Number.isInteger(v))) return `${p} sai kiểu (cần ${T.join(" hoặc ")})`;
  if (kieu === "string") { if (s.minLength && v.length < s.minLength) return `${p} rỗng`; if (s.maxLength && v.length > s.maxLength) return `${p} quá dài`; }
  if (kieu === "number" && s.minimum !== undefined && v < s.minimum) return `${p} phải ≥ ${s.minimum}`;
  if (kieu === "array") {
    if (s.minItems && v.length < s.minItems) return `${p} cần ít nhất ${s.minItems} phần tử`;
    if (s.maxItems && v.length > s.maxItems) return `${p} quá ${s.maxItems} phần tử`;
    for (let i = 0; i < v.length; i++) { const e = hopLe(s.items, v[i], `${p}[${i}]`); if (e) return e; }
  }
  if (kieu === "object") {
    for (const k of s.required || []) if (!(k in v)) return `${p} thiếu ${k}`;
    for (const [k, x] of Object.entries(v)) {
      const sub = s.properties && s.properties[k];
      if (sub) { const e = hopLe(sub, x, `${p}.${k}`); if (e) return e; }
      else if (s.additionalProperties === false) return `${p} có trường lạ ${k}`;
      else if (typeof s.additionalProperties === "object") { const e = hopLe(s.additionalProperties, x, `${p}.${k}`); if (e) return e; }
    }
  }
  return null;
}

/* ---------------- hiển thị ---------------- */
const thread = $("thread"), khung = $("khung");
const cuon = () => { const g = khung.scrollHeight - khung.scrollTop - khung.clientHeight; if (g < 260) khung.scrollTop = khung.scrollHeight; };
function md(t) {
  const L = esc(t).split("\n"); let h = "", ul = false, p = [];
  const xa = () => { if (p.length) { h += "<p>" + p.join("<br>") + "</p>"; p = []; } };
  for (const l of L) {
    const m = /^\s*(?:[-•*]|\d+[.)])\s+(.*)$/.exec(l);
    if (m) { xa(); if (!ul) { h += "<ul>"; ul = true; } h += "<li>" + m[1] + "</li>"; continue; }
    if (ul) { h += "</ul>"; ul = false; }
    if (!l.trim()) { xa(); continue; }
    p.push(l);
  }
  xa(); if (ul) h += "</ul>";
  return h.replace(/\*\*([^*\n]+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*\w])\*([^*\n]+?)\*(?![*\w])/g, "$1<i>$2</i>").replace(/^#{1,4}\s*/gm, "");
}
const AV = '<svg viewBox="40 0 160 160" aria-hidden="true"><g class="the2"><path d="M120 58V36" stroke="#fdf6e4" stroke-width="6" stroke-linecap="round"/><path d="M103 10h24l11 11v16h-35z" fill="#d8412f"/></g><rect x="56" y="56" width="128" height="94" rx="28" fill="#fdf6e4"/><rect x="70" y="70" width="100" height="64" rx="19" fill="#14173a"/><g class="mat2"><rect x="91" y="88" width="15" height="21" rx="7.5" fill="#ffcf4a"/><rect x="134" y="88" width="15" height="21" rx="7.5" fill="#ffcf4a"/></g><path d="M107 118q13 10 26 0" stroke="#ffcf4a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';

function uMsg(t, tep, luuLog = true) {
  const d = document.createElement("div"); d.className = "u";
  d.textContent = t;
  if (tep && tep.length) { const f = document.createElement("div"); f.className = "tep"; tep.forEach(n => { const s = document.createElement("span"); s.textContent = "📎 " + n; f.append(s); }); d.append(f); }
  thread.append(d); if (luuLog) log.push({ r: "u", t, tep }); khung.scrollTop = khung.scrollHeight;
}
/* một lượt trả lời của trợ lý: suy nghĩ, chữ, công cụ, thẻ kết quả */
function aTurn() {
  const box = document.createElement("div"); box.className = "a dang"; box.setAttribute("aria-busy", "true");
  box.innerHTML = `<div class="av">${AV}</div><div class="noi"><div class="cho">Đang suy nghĩ <i><span></span></i></div></div>`;
  thread.append(box); cuon();
  const noi = box.querySelector(".noi"); let cho = noi.querySelector(".cho");
  let nghi = null, nghiT = "", nghiBD = 0, chu = null, chuT = "", raf = 0, cong = [], buocDom = [];
  const boCho = () => { if (cho) { cho.remove(); cho = null; } };
  const them = el => { boCho(); noi.append(el); buocDom.push(el); cuon(); return el; };
  const dongNghi = () => {
    if (!nghi) return;
    const s = Math.max(1, Math.round((Date.now() - nghiBD) / 1000));
    if (!nghiT.trim()) nghi.remove();
    else { nghi.classList.remove("dang"); nghi.classList.add("xong"); nghi.open = false; nghi.querySelector("summary").textContent = `Đã suy nghĩ ${s} giây`; log.push({ r: "n", t: nghiT, s }); }
    nghi = null; nghiT = "";
  };
  const dongChu = () => { if (chu) { log.push({ r: "a", t: chuT }); chu = null; chuT = ""; } };
  const ve = () => { raf = 0; if (chu) chu.innerHTML = md(chuT); if (nghi) { const nd = nghi.querySelector(".nd"); nd.textContent = nghiT; nd.scrollTop = nd.scrollHeight; } cuon(); };
  const hen = () => { if (!raf) raf = requestAnimationFrame(ve); };
  return {
    box,
    nghiMoi() { dongChu(); if (nghi && !nghiT) return; dongNghi(); nghi = them(document.createElement("details")); nghi.className = "nghi dang"; nghi.open = true; nghi.innerHTML = "<summary>Đang suy nghĩ…</summary><div class='nd'></div>"; nghiBD = Date.now(); },
    nghi(d) { if (!nghi) this.nghiMoi(); nghiT += d; hen(); },
    chu(d) { dongNghi(); if (!chu) { chu = them(document.createElement("div")); chu.className = "chu"; } chuT += d; hen(); },
    congCu(ten) { dongNghi(); dongChu(); const c = them(document.createElement("div")); c.className = "cc cho2"; c.textContent = TEN_CC[ten] || "Đang dùng công cụ…"; cong.push(c); },
    ketQua(i, r) {
      const c = cong[i] || them(document.createElement("div"));
      c.className = "cc" + (r.loi ? " loi" : ""); c.textContent = r.note || TEN_XONG[r.ten] || "Xong";
      if (r.im && !r.note) c.remove();
      if (r.note) log.push({ r: "c", t: r.note, loi: !!r.loi });
      if (r.card) { const k = them(r.card.el); log.push({ r: "k", k: r.card.k, d: r.card.d }); c.remove(); return k; }
    },
    buocMoi() { /* bước sau: bỏ các ô công cụ chưa dùng */ cong.forEach(c => c.classList.contains("cho2") && c.remove()); cong = []; dongNghi(); dongChu(); buocDom = []; },
    huyBuoc() { /* máy chủ hỏi lại lượt này: xóa phần đang dở */ buocDom.forEach(e => e.remove()); buocDom = []; cong = []; nghi = null; nghiT = ""; chu = null; chuT = ""; },
    ghi(t, cls = "ghi") { dongNghi(); dongChu(); const p = them(document.createElement("p")); p.className = cls; p.textContent = t; log.push({ r: "g", t, cls }); },
    chuCucBo(t) { dongNghi(); const d = them(document.createElement("div")); d.className = "chu"; d.innerHTML = md(t); log.push({ r: "a", t }); },
    the(card) { const k = them(card.el); log.push({ r: "k", k: card.k, d: card.d }); return k; },
    xong() {
      cancelAnimationFrame(raf); ve(); dongNghi(); dongChu(); boCho();
      cong.forEach(c => c.classList.contains("cho2") && c.remove());
      box.classList.remove("dang"); box.setAttribute("aria-busy", "false");
      if (!noi.children.length) box.remove();
      const t = noi.innerText.trim(); $("bao").textContent = t ? "Trợ lý: " + t.slice(0, 300) : "";
      luu(); thanh();
    },
  };
}
const SUA = new Set(["dat_gioi_han", "ghi_mon", "xoa_mon", "dat_rang_buoc", "nap_vi_du"]);
const TEN_CC = { dat_gioi_han: "Đang đặt giới hạn…", ghi_mon: "Đang ghi các món vào bảng…", xoa_mon: "Đang xóa món…", dat_rang_buoc: "Đang đặt luật…", giai: "Đang chạy nhánh cận…", thu_neu: "Đang thử các giả định…", xem_bang: "Đang đọc bảng…", lam_moi_bang: "Đang làm mới bảng…", nap_vi_du: "Đang nạp ví dụ…" };
const TEN_XONG = { giai: "Đã giải", thu_neu: "Đã so sánh" };

/* thẻ kết quả: dữ liệu gọn để vẽ lại được sau khi tải lại trang */
function duLieuKQ(z) {
  const { S, opt } = z;
  return {
    tong: tongV(opt.x, S.rows), sau: +S.san ? opt.val : null, val: S.val, sure: !!opt.sure, pct: opt.sure ? 0 : phanTram(opt), nodes: opt.nodes,
    dung: dungGH(z, opt.x).map(({ q, d, b }) => [q.n, q.u, d, b]),
    mon: S.rows.map((r, j) => [r.ten, opt.x[j] ? 1 : 0, r.ghim || 0, z.why || S.rows.length > 60 ? lyDo(z, j) : ""]),
    chua: S.res.filter(q => q.b == null).map(q => q.n),
  };
}
function theKetQua(z) { const d = duLieuKQ(z); return { k: "kq", d, el: veKQ(d) }; }
function veKQ(d) {
  const el = document.createElement("article"); el.className = "tag";
  const chon = d.mon.filter(m => m[1]), bo = d.mon.filter(m => !m[1]);
  el.innerHTML = `<p class="k">Phương án tốt nhất</p>
    <h3>${nf(d.tong)} <small>tổng ${esc(String(d.val || "điểm").toLowerCase())}${d.sau != null ? `, trừ sàn còn ${nf(d.sau)}` : ""} · chọn ${chon.length}/${d.mon.length} món</small></h3>
    <p class="badge${d.sure ? "" : " chua"}">${d.sure ? "✓ Đã chứng nhận tối ưu" : `Tốt nhất tìm được · còn cách tối ưu nhiều nhất ${nf(d.pct, 1)}%`}</p>
    <div class="dung">${d.dung.map(([n, u, x, b]) => `<div>${esc(n)}: <b>${nf(x)}</b> / ${nf(b)} ${esc(u)}<div class="bar"><i class="${x >= b - 1e-9 ? "day" : ""}" style="width:${Math.min(100, b > 0 ? x / b * 100 : 0).toFixed(1)}%"></i></div></div>`).join("")}</div>
    ${d.chua.length ? `<p class="ghi" style="color:#4a5170;margin-top:8px">Chưa tính: ${esc(d.chua.join(", "))} (chưa có mức tối đa)</p>` : ""}
    <div class="mon">${chon.map(m => `<span class="${m[2] ? "gh" : ""}" title="${esc(m[3])}">${esc(m[0])}</span>`).join("")}${bo.map(m => `<span class="bo" title="${esc(m[3])}">${esc(m[0])}</span>`).join("")}</div>
    ${d.mon.some(m => m[3]) ? `<details><summary>Vì sao từng món</summary><ul>${d.mon.map(m => `<li><b>${m[1] ? "Chọn" : "Không"}: ${esc(m[0])}.</b> ${esc(m[3])}</li>`).join("")}</ul></details>` : ""}
    <div class="nut"><button type="button" class="btn" data-mo>Mở trong công cụ đầy đủ</button><button type="button" class="btn nhe" data-chep>Chép kết quả</button></div>`;
  el.querySelector("[data-chep]").onclick = e => {
    const t = [`BudgetSel: ${nf(d.tong)} ${d.val.toLowerCase()}, ${chon.length}/${d.mon.length} món. ${d.sure ? "Đã chứng nhận tối ưu." : ""}`, ...d.dung.map(([n, u, x, b]) => `${n}: ${nf(x)}/${nf(b)} ${u}`), "", ...d.mon.map(m => `${m[1] ? "Chọn" : "Không"}: ${m[0]}${m[3] ? ". " + m[3] : ""}`)].join("\n");
    navigator.clipboard?.writeText(t).then(() => { e.target.textContent = "Đã chép"; }, () => {});
  };
  return el;
}
function theSoSanh(o) { return { k: "ss", d: o, el: veSS(o) }; }
function veSS(o) {
  const el = document.createElement("article"); el.className = "tag";
  const ds = x => x && x.length ? esc(x.join(", ")) : "–";
  el.innerHTML = `<p class="k">Thử nếu…</p><h3>Hiện tại: ${o.hien_tai.kha_thi === false ? "chưa có cách hợp lệ" : nf(o.hien_tai.tong_diem)}</h3>
    <div style="overflow-x:auto"><table class="so"><thead><tr><th>Giả định</th><th>Tổng</th><th>Thêm</th><th>Bớt</th></tr></thead><tbody>
    ${o.phuong_an.map(p => p.kha_thi ? `<tr><td>${esc(p.ten)}${p.canh_bao && p.canh_bao.length ? `<br><small style="color:#b2321f">Bỏ qua: ${esc(p.canh_bao.join("; "))}</small>` : ""}</td><td class="n">${nf(p.tong_diem)} <span class="${p.chenh > 0 ? "t" : p.chenh < 0 ? "g" : ""}">(${p.chenh > 0 ? "+" : ""}${nf(p.chenh)})</span></td><td>${ds(p.them)}</td><td>${ds(p.bot)}</td></tr>` : `<tr><td>${esc(p.ten)}</td><td colspan="3">${esc(p.loi)}</td></tr>`).join("")}
    </tbody></table></div>`;
  return el;
}
document.addEventListener("click", e => { if (e.target.closest("[data-mo]")) moBang(); });

/* thanh bảng: số món, hoàn tác, xem, mở trong công cụ đầy đủ */
function thanh() {
  const n = St.rows.length, g = St.res.filter(q => q.b != null).length;
  $("bar").hidden = !n && !St.res.length && !undo.length;
  $("bangtt").textContent = `${innerWidth > 640 ? "Bảng: " : ""}${n} món · ${g} giới hạn${St.res.length > g ? ` (+${St.res.length - g} chưa có mức)` : ""}`;
  $("hoantac").disabled = !undo.length || busy;
  $("mobang").disabled = !n || !St.res.length;
  if (!$("bang").hidden) veBang();
}
function veBang() {
  const R = St.res;
  $("bang").innerHTML = `<table><thead><tr><th>Món</th><th>${esc(St.val)}</th>${R.map(q => `<th>${esc(tenGH(q))}</th>`).join("")}<th>Ghim, luật</th></tr></thead><tbody>
    <tr class="lim"><td>Tối đa${+St.san ? ` · sàn ${nf(St.san)}` : ""}</td><td></td>${R.map(q => `<td>${q.b == null ? "chưa có" : nf(q.b)}</td>`).join("")}<td></td></tr>
    ${St.rows.map(r => `<tr><td>${esc(r.ten)}</td><td>${nf(r.v)}${r.vg ? " (tạm)" : ""}</td>${R.map(q => `<td>${r.a[q.k] != null ? nf(r.a[q.k], 3) : "–"}</td>`).join("")}<td>${[r.ghim > 0 ? "bắt buộc" : r.ghim < 0 ? "loại" : "", r.can.length ? "cần " + r.can.join(", ") : "", r.trung.length ? "trùng " + r.trung.join(", ") : ""].filter(Boolean).map(esc).join("; ")}</td></tr>`).join("")}
  </tbody></table>`;
}
$("xembang").onclick = () => { const b = $("bang"); b.hidden = !b.hidden; $("xembang").setAttribute("aria-expanded", String(!b.hidden)); $("xembang").textContent = b.hidden ? "Xem bảng" : "Ẩn bảng"; if (!b.hidden) veBang(); };
$("hoantac").onclick = () => { if (!undo.length || busy) return; St = undo.pop(); last = null; batDau(); const t = aTurn(); t.ghi("Đã hoàn tác thay đổi gần nhất trên bảng."); t.xong(); };
function moBang() {
  if (!St.rows.length || !St.res.length) return;
  try { localStorage.setItem(HANDOFF, JSON.stringify({ t: Date.now(), d: H.sangBang(St) })); } catch (e) {}
  location.href = "budgetsel/#duan";
}
$("mobang").onclick = moBang;

/* ---------------- gọi trợ lý AI: một bước, truyền dần ---------------- */
async function goiBuoc(turn) {
  ctl = new AbortController();
  let res;
  try { res = await fetch("api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: hist }), signal: ctl.signal }); }
  catch (e) { return { loi: ctl.signal.aborted ? "dung" : "mang" }; }
  if (!res.ok) { let j = {}; try { j = await res.json(); } catch (e) {} return { loi: j.loi || "http" + res.status, msg: j.msg }; }
  const rd = res.body.getReader(), dec = new TextDecoder(); let buf = "", kq = null;
  try {
    for (;;) {
      const { value, done } = await rd.read(); if (done) break;
      buf += dec.decode(value, { stream: true });
      let i; while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue;
        let ev; try { ev = JSON.parse(line); } catch (e) { continue; }
        if (ev.t === "nghi_moi") turn.nghiMoi();
        else if (ev.t === "nghi") turn.nghi(ev.d);
        else if (ev.t === "chu") turn.chu(ev.d);
        else if (ev.t === "cong_cu") turn.congCu(ev.ten);
        else if (ev.t === "doi_mo_hinh") turn.ghi("Chuyển sang mô hình dự phòng để trả lời tiếp.");
        else if (ev.t === "thu_lai") turn.huyBuoc();
        else if (ev.t === "bat_dau") api.model = ev.model;
        else if (ev.t === "cho") turn.ghi(`Trợ lý miễn phí đang hết lượt trong phút này, chờ ${ev.s} giây…`);
        else if (ev.t === "xong") kq = { msg: ev.msg };
        else if (ev.t === "loi") kq = { loi: ev.loi, msg: ev.msg };
      }
    }
  } catch (e) { return { loi: ctl.signal.aborted ? "dung" : "mang" }; }
  return kq || { loi: "mang" };
}

/* vòng lặp: hỏi, chạy công cụ trong trình duyệt, gửi kết quả, hỏi tiếp tới khi trợ lý trả lời xong */
async function hoiAI(blocks, turn) {
  const kc = JSON.stringify(hist).length;
  if (hist.length > 90 || kc > 3_000_000) { hist = []; turn.ghi("Cuộc trò chuyện với AI đã dài, mình bắt đầu đoạn mới; bảng vẫn giữ nguyên."); }
  const l = hist[hist.length - 1];
  if (l && l.role === "user") l.content.push(...blocks); else hist.push({ role: "user", content: blocks });
  for (let b = 0; b < MAX_BUOC; b++) {
    if (b) turn.buocMoi();
    const r = await goiBuoc(turn);
    if (r.loi) return { ...r, buoc: b };
    const m = r.msg, C = Array.isArray(m.content) ? m.content : [];
    if (m.stop_reason === "refusal") { hist = []; turn.ghi("Trợ lý không trả lời được câu này. Bạn thử hỏi cách khác về việc chọn lựa nhé.", "ghi loi-ai"); return { ok: 1 }; }
    /* sau khi đổi mô hình giữa chừng: bỏ suy nghĩ và lời gọi công cụ đứng trước khối fallback cuối, giữ khối đó tại chỗ */
    let fb = -1; C.forEach((x, i) => { if (x.type === "fallback") fb = i; });
    const echo = fb < 0 ? C : C.filter((x, i) => i >= fb || x.type === "text");
    const off = fb < 0 ? 0 : C.slice(0, fb).filter(x => x.type === "tool_use").length;
    if (!echo.length) return { ok: 1 };
    hist.push({ role: "assistant", content: echo });
    const calls = echo.filter(x => x.type === "tool_use");
    if (!calls.length) { if (m.stop_reason === "max_tokens") turn.ghi("Câu trả lời dài quá nên bị cắt."); return { ok: 1 }; }
    const kqs = [];
    for (let i = 0; i < calls.length; i++) {
      const c = calls[i];
      if (m.stop_reason === "max_tokens") { kqs.push({ type: "tool_result", tool_use_id: c.id, is_error: true, content: "Lời gọi bị cắt vì quá dài nên chưa chạy. Hãy chia nhỏ, ví dụ ghi_mon mỗi lần 40 món." }); continue; }
      const def = (api.tools || []).find(t => t.name === c.name), sai = !CC[c.name] ? "Công cụ lạ" : hopLe(def && def.input_schema, c.input);
      if (sai) { kqs.push({ type: "tool_result", tool_use_id: c.id, is_error: true, content: JSON.stringify({ INVALID_JSON: JSON.stringify(c.input), loi: sai }) }); turn.ketQua(i + off, { note: "Lời gọi công cụ chưa hợp lệ, trợ lý sẽ thử lại.", loi: true }); continue; }
      let kq;
      try { kq = await CC[c.name](c.input); } catch (e) { kq = { note: "Công cụ gặp lỗi.", out: { loi: String(e && e.message || e) }, loi: true }; }
      turn.ketQua(i + off, { ...kq, ten: c.name });
      kqs.push({ type: "tool_result", tool_use_id: c.id, content: JSON.stringify(kq.out), ...(kq.loi ? { is_error: true } : {}) });
      thanh();
    }
    if (api.nha === "groq" && kqs.length && !calls.some(c => c.name === "giai" || c.name === "thu_neu") && calls.some(c => SUA.has(c.name)) && St.rows.length && St.res.some(q => q.b != null)) {
      const k = await CC.giai(); turn.ketQua(99, kq(k));
      const cuoi = kqs[kqs.length - 1];
      if (!cuoi.is_error) { const o = JSON.parse(cuoi.content); o.giai_tu_dong = k.out; cuoi.content = JSON.stringify(o); }
    }
    hist.push({ role: "user", content: kqs }); luu();
  }
  turn.ghi(`Dừng sau ${MAX_BUOC} bước. Bạn nhắn tiếp để mình làm nốt nhé.`);
  return { ok: 1 };
}

/* tin nhắn cuối chưa được AI trả lời (đã dừng, hoặc bộ đọc câu đã trả lời thay): bỏ đi, chỉ giữ kết quả công cụ nếu có */
function boTinChuaTraLoi() {
  const l = hist[hist.length - 1];
  if (!l || l.role !== "user") return;
  const kq = l.content.filter(x => x.type === "tool_result");
  if (kq.length) l.content = kq; else hist.pop();
  luu();
}

/* ---------------- chế độ không có AI: bộ đọc câu ---------------- */
const TRUYEN = {
  cuoi: "Trong phim, vali bảy ký có năm món: máy ảnh 8 điểm, 1 kg; laptop 8 điểm, 2 kg; sách 3 điểm, 1 kg; quần áo 10 điểm, 4 kg; giày 3 điểm, 3 kg.\n\n- **Robot Cuội tham lam**: chia điểm cho cân nặng, món nào lời nhất thì xếp trước. Máy ảnh, laptop, sách; quần áo không còn vừa nên lấy giày. Đủ 7 kg, **22 điểm**, mà vali không có quần áo.\n- **Nhánh cận**: mỗi món là một ngã rẽ, mang hoặc bỏ. Trước mỗi nhánh, máy hỏi *giỏi lắm thì được bao nhiêu* bằng cách cho cắt lẻ món cuối; nhánh nào không vượt kỷ lục thì cắt. Bỏ sách, thêm quần áo: đúng 7 kg, **26 điểm**, và không nhánh nào còn lại hơn được.\n\nCuội thua vì không bao giờ chịu gỡ món đã xếp. Gõ \"ví dụ 5 món\" để mình nạp đúng ví dụ này vào bảng.",
  saola: "Tàu Sao La chở được 1.000 kg, 28 m³ và có 50 giờ lắp đặt, trong khi 14 thiết bị cần gấp gần đôi. Có 16.384 cách chọn, 4.713 cách hợp lệ sau các luật (xe tự hành cần pin mặt trời, nhà kính cần máy lọc nước, nhà phồng hoặc máy in nhà).\n\n- Robot Cuội xếp tham lam được **76 điểm**.\n- Kỹ sư An vẽ cây nhánh cận, chỉ xét 73 nút; kỷ lục đi 76 → 79 → 80 → **83**, và chứng minh 83 là tốt nhất.\n- Phương án 83 đầy 28/28 m³, dùng 49/50 giờ, còn dư 110 kg: món nặng chưa chắc là món đắt.\n\nĐọc trọn truyện ở công cụ đầy đủ, mục \"Xem cách máy chọn\".",
};
const GIUP = "Bạn cứ kể tự nhiên, ví dụ:\n- \"mình có 3 triệu\", \"hành lý 7 kg\", \"tuần này rảnh 20 giờ\"\n- \"tai nghe 1,5tr cần 8, bàn phím 900k cần 5\" (cần là mức cần từ 1 đến 10)\n- \"tai nghe bắt buộc\", \"không mua bàn phím\", \"chuột cần có bàn phím\", \"chỉ chọn một trong áo dày, áo mỏng\"\n- \"nếu có thêm 500k thì sao\", \"tại sao không chọn sách\"\n- \"ví dụ vali\", \"hoàn tác\", \"làm lại\"\nCũng có thể đính kèm bảng Excel hoặc CSV.";
async function cucBo(text, turn) {
  const P = H.plain(text);
  if (/(robot )?cuoi|tham lam/.test(P) && !/\d/.test(P)) { turn.chuCucBo(TRUYEN.cuoi); return; }
  if (/sao la|sao hoa|con tau|tau vu tru/.test(P)) { turn.chuCucBo(TRUYEN.saola); return; }
  if (/vi du 5 mon|vi du nam mon|5 mon trong phim/.test(P)) return chay(turn, "nap_vi_du", { mau: "vali5" }, true);
  if (/cau lac bo|clb/.test(P) && /du an/.test(P) && P.length < 90) return chay(turn, "nap_vi_du", { mau: "clb" }, true);
  if (/vali|hanh ly/.test(P) && /(trong|nhu|cua) (phim|minh)/.test(P) && P.length < 90) return chay(turn, "nap_vi_du", { mau: "vali" }, true);
  const r = H.hieu(text, St);
  switch (r.cmd) {
    case "rong": return;
    case "chao": turn.chuCucBo("Chào bạn! Kể mình nghe bạn đang có bao nhiêu tiền, thời gian hay chỗ chứa, và những thứ bạn muốn nhé."); return;
    case "camon": turn.chuCucBo("Không có gì! Cần thử giả định nào nữa thì cứ nhắn."); return;
    case "giup": turn.chuCucBo(GIUP); return;
    case "hoantac": if (undo.length) { St = undo.pop(); last = null; turn.ghi("Đã hoàn tác."); } else turn.ghi("Chưa có gì để hoàn tác."); return;
    case "lamlai": return chay(turn, "lam_moi_bang", {});
    case "xem": $("bang").hidden = true; $("xembang").click(); turn.ghi("Bảng đang mở ở phía dưới."); return;
    case "mo": moBang(); return;
    case "chep": turn.ghi("Bấm \"Chép kết quả\" trên thẻ kết quả nhé."); return;
    case "vidu": return chay(turn, "nap_vi_du", { mau: { vali: "vali", tuan: "tuan", hang: "nhap_hang" }[r.loai] || "mua_sam" }, true);
    case "taisao": {
      if (!last || !last.opt || !last.opt.x || last.S.rows.length !== St.rows.length) { const z = await giai(); if (z.loi || !z.opt.x) { turn.chuCucBo(z.loi || "Chưa có cách chọn hợp lệ."); return; } last = z; }
      const j = r.j; turn.chuCucBo(`**${St.rows[j].ten}**: ${last.opt.x[j] ? "được chọn" : "không được chọn"}. ${lyDo(last, j)}`); return;
    }
    case "neu": {
      const pa = r.ghim ? { ghim: r.ghim.map(([j, g]) => ({ ten: St.rows[j].ten, ghim: ghimChu(g) || "tu_do" })) } : { gioi_han: [{ ma: maOf(r.k), toi_da: r.b }], ten: `${(resOf(r.k) || {}).n || r.k} = ${nf(r.b)} ${(resOf(r.k) || {}).u || ""}`.trim() };
      return chay(turn, "thu_neu", { phuong_an: [pa] });
    }
    case "khonghieu": turn.chuCucBo("Mình chưa hiểu câu này" + (r.unk && r.unk.length ? `: "${r.unk.join("; ").slice(0, 80)}"` : "") + ". " + (api.on ? "" : "Lúc này trợ lý AI chưa bật nên mình chỉ hiểu những câu như sau:\n\n") + GIUP); return;
  }
  /* ghi, ghim, xoa, can, trung: các lệnh sửa bảng */
  ghiLai(); St = r.St; last = null;
  const L = [];
  if (r.cmd === "ghi") {
    if (r.lim.length) L.push("Giới hạn: " + r.lim.map(k => { const q = resOf(k); return `${q.n} ${q.b == null ? "chưa có mức" : nf(q.b) + " " + q.u}`; }).join("; "));
    if (r.add.length) L.push(`Thêm ${r.add.length} món: ${r.add.map(j => St.rows[j].ten).join(", ")}`);
    if (r.upd.length) L.push(`Sửa: ${r.upd.map(j => St.rows[j].ten).join(", ")}`);
  } else if (r.cmd === "ghim") L.push(`${r.js.map(j => St.rows[j].ten).join(", ")}: ${r.g > 0 ? "ghim bắt buộc" : r.g < 0 ? "ghim loại" : "bỏ ghim"}`);
  else if (r.cmd === "xoa") L.push(`Xóa ${r.names.join(", ")}`);
  else if (r.cmd === "can") L.push(`${St.rows[r.a].ten} cần có ${St.rows[r.b].ten}`);
  else if (r.cmd === "trung") L.push(`Chỉ chọn một trong: ${r.js.map(j => St.rows[j].ten).join(", ")}`);
  L.forEach(t => turn.ketQua(99, { note: t }));
  const nhac = [];
  if (r.guessV && r.guessV.length) nhac.push(`Mức cần của ${r.guessV.join(", ")} đang để tạm 5; nhắn kiểu "${r.guessV[0].toLowerCase()} cần 7" để sửa.`);
  if (r.warn && r.warn.length) nhac.push(...r.warn);
  if (r.unk && r.unk.length) nhac.push(`Chưa hiểu: "${r.unk.join("; ").slice(0, 80)}".`);
  if (!St.res.some(q => q.b != null)) nhac.push("Bạn có tối đa bao nhiêu tiền, giờ hay cân nặng? Ví dụ: \"mình có 3 triệu\".");
  else if (St.rows.length) { const k = await CC.giai(); turn.ketQua(99, kq(k)); if (!k.loi) nhac.unshift(tomTat(k.out)); }
  if (nhac.length) turn.chuCucBo(nhac.join("\n\n"));
}
const kq = k => ({ ...k, note: k.card ? null : k.note });
function tomTat(o) {
  const day = (o.dung || []).filter(d => d.con_lai <= 1e-9).map(d => d.gioi_han);
  return `Chọn **${o.chon.length}/${o.chon.length + o.khong_chon.length}** món, tổng **${nf(o.tong_diem)}**${o.chung_nhan_toi_uu ? ", đã chứng nhận tối ưu" : ""}.${day.length ? ` Đang chật: ${day.join(", ")}.` : ""} Hỏi "tại sao không chọn …" hoặc "nếu có thêm …" để xem tiếp.`;
}
async function chay(turn, ten, p, giaiLuon) {
  const r = await CC[ten](p); turn.ketQua(99, kq(r)); if (r.card || !giaiLuon) return;
  const k = await CC.giai(); turn.ketQua(99, kq(k)); if (!k.loi) turn.chuCucBo(tomTat(k.out));
}

/* ---------------- tệp đính kèm ---------------- */
const XL = ["budgetsel/vendor/xlsx.full.min.js", "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"];
const PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/";
const taiJS = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
async function layXL() { if (window.XLSX) return window.XLSX; for (const u of XL) { try { await taiJS(u); if (window.XLSX) return window.XLSX; } catch (e) {} } throw new Error("Không tải được thư viện đọc Excel."); }
let pdfjs = null;
async function layPDF() { if (!pdfjs) { pdfjs = await import(PDFJS + "pdf.min.mjs"); pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.mjs"; } return pdfjs; }
const b64 = buf => { const u = new Uint8Array(buf); let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const MAXF = 3 * 1024 * 1024;

/* đọc một tệp: trả về khối gửi cho AI và việc đã làm trên bảng */
async function docTep(f, turn) {
  const ten = f.name.slice(0, 80), duoi = (ten.split(".").pop() || "").toLowerCase();
  if (["xlsx", "xls", "csv", "tsv", "txt"].includes(duoi)) {
    let R;
    if (duoi === "xlsx" || duoi === "xls") { const X = await layXL(); const wb = X.read(await f.arrayBuffer(), { type: "array" }); R = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: "" }); }
    else { const t = await f.text(); if (duoi === "txt" && !/[\t,;].*\n.*[\t,;]/.test(t)) return { chu: t.slice(0, 40000), ten }; R = H.csv(t); }
    R = R.map(r => r.map(c => String(c ?? "").trim())).filter(r => r.some(Boolean));
    const z = H.bang(R, St);
    if (!z.err) {
      ghiLai(); St = z.St; last = null;
      const ghiChu = [`Đã nạp ${z.n} món từ ${ten}`, z.thieu && z.thieu.length ? `chưa có mức tối đa cho ${z.thieu.join(", ")}` : "", z.noVal ? "không thấy cột mức cần nên tạm để 5" : "", z.skip && z.skip.length ? `bỏ qua cột ${z.skip.join(", ")}` : ""].filter(Boolean).join("; ");
      turn.ketQua(99, { note: ghiChu });
      return { da: ghiChu, ten };
    }
    const csvT = R.slice(0, 300).map(r => r.map(c => /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(",")).join("\n").slice(0, 40000);
    return { chu: csvT, ten, loi: z.err === "khongtieude" ? "Không thấy dòng tiêu đề (tên, điểm, chi phí…)." : z.err };
  }
  if (duoi === "pdf") {
    let t = "";
    try {
      const P = await layPDF(), doc = await P.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
      for (let i = 1; i <= Math.min(doc.numPages, 30); i++) {
        const tc = await (await doc.getPage(i)).getTextContent(); let y = null;
        for (const it of tc.items) { if (y !== null && Math.abs(it.transform[5] - y) > 2) t += "\n"; else if (y !== null) t += " "; t += it.str; y = it.transform[5]; }
        t += "\n";
      }
    } catch (e) {}
    t = t.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    if (t.length > 40) return { chu: t.slice(0, 40000), ten };
    if (!api.tep) return { loi: api.on ? "PDF này là ảnh quét; trợ lý hiện tại chưa đọc được ảnh." : "PDF này là ảnh quét, cần trợ lý AI để đọc.", ten };
    if (f.size <= MAXF) return { khoi: { type: "document", source: { type: "base64", media_type: "application/pdf", data: b64(await f.arrayBuffer()) } }, ten, anh: true };
    return { loi: "PDF dạng ảnh quét lớn hơn 3 MB, mình chưa đọc được.", ten };
  }
  if (/^image\/(png|jpeg|webp)$/.test(f.type)) {
    if (!api.tep) return { loi: api.on ? "Trợ lý hiện tại chưa đọc được ảnh." : "Đọc ảnh cần trợ lý AI.", ten };
    if (f.size > MAXF) return { loi: "Ảnh lớn hơn 3 MB.", ten };
    return { khoi: { type: "image", source: { type: "base64", media_type: f.type, data: b64(await f.arrayBuffer()) } }, ten, anh: true };
  }
  return { loi: "Chưa đọc được loại tệp này.", ten };
}

/* ---------------- gửi tin nhắn ---------------- */
function batDau() { if (!document.body.classList.contains("dang-chat")) { document.body.classList.add("dang-chat"); $("moi").hidden = false; } }
async function gui(text) {
  text = (text || "").trim();
  const tep = kem.slice(); kem = []; veKem();
  if ((!text && !tep.length) || busy) return;
  busy = true; nut(); batDau();
  uMsg(text || "(gửi tệp)", tep.map(f => f.name));
  const turn = aTurn();
  try {
    const docs = [];
    for (const f of tep) { try { docs.push(await docTep(f, turn)); } catch (e) { docs.push({ loi: String(e.message || e), ten: f.name }); } }
    docs.filter(d => d.loi && !d.chu).forEach(d => turn.ketQua(99, { note: `${d.ten}: ${d.loi}`, loi: true }));
    if (api.on === null) await kiemTra();
    let r = { loi: "tat" };
    if (api.on) {
      const blocks = [];
      docs.filter(d => d.khoi).forEach(d => blocks.push(d.khoi));
      const tepT = docs.map(d => d.da ? `<tep ten="${esc(d.ten)}" da_nap_vao_bang="true">${esc(d.da)}</tep>` : d.chu ? `<tep ten="${esc(d.ten)}">\n${d.chu}\n</tep>` : d.khoi ? `<tep ten="${esc(d.ten)}">Nội dung ở khối tệp đính kèm phía trên.</tep>` : "").filter(Boolean).join("\n");
      const ban = `<bang_hien_tai>${JSON.stringify(bangChoAI())}</bang_hien_tai>`;
      blocks.push({ type: "text", text: [ban, tepT, text || "Mình vừa gửi tệp, bạn xem và giải giúp mình."].filter(Boolean).join("\n\n") });
      r = await hoiAI(blocks, turn);
      if (r.loi === "dung") { turn.ghi("Đã dừng."); boTinChuaTraLoi(); }
      else if (r.loi === "chua_cau_hinh" || r.loi === "http404" || r.loi === "http405") { api.on = false; trangThai(); }
      else if (r.loi === "can_dang_nhap") { api.on = false; api.khoa = true; api.ten = null; trangThai(); turn.ghi("Phiên đăng nhập đã hết, cần đăng nhập lại để dùng trợ lý AI. Mình trả lời tạm bằng bộ đọc câu có sẵn.", "ghi loi-ai"); r = { loi: "chua_cau_hinh" }; }
      else if (r.loi === "yeu_cau") { hist = []; }
    }
    if (r.loi && r.loi !== "dung" && r.buoc > 0) turn.ghi((r.msg || "Mất kết nối với trợ lý AI giữa chừng.") + " Bạn nhắn lại để mình làm tiếp nhé.", "ghi loi-ai");
    else if (r.loi && r.loi !== "dung") {
      if (api.on && r.loi !== "chua_cau_hinh") turn.ghi((r.msg || "Không gọi được trợ lý AI.") + " Mình trả lời tạm bằng bộ đọc câu có sẵn.", "ghi loi-ai");
      boTinChuaTraLoi();
      const pdfT = docs.filter(d => d.chu).map(d => d.chu).join("\n");
      if (docs.some(d => d.anh)) turn.ghi("Lúc này chưa đọc được ảnh hay PDF dạng ảnh.", "ghi loi-ai");
      if (docs.some(d => d.da)) { const k = await CC.giai(); turn.ketQua(99, kq(k)); if (!k.loi) turn.chuCucBo(tomTat(k.out)); }
      const lenh = text ? H.hieu(text, St).cmd : "rong";
      if (pdfT || text && !(docs.some(d => d.da) && (lenh === "khonghieu" || lenh === "rong"))) await cucBo([pdfT.slice(0, 6000), text].filter(Boolean).join("\n"), turn);
    }
  } catch (e) {
    console.error(e); turn.ghi("Có lỗi: " + (e && e.message || e), "ghi loi-ai");
  } finally {
    busy = false; ctl = null; turn.xong(); nut(); $("o").focus();
  }
}

/* ---------------- khung nhập ---------------- */
const o = $("o");
function nut() { $("gui").classList.toggle("dung", busy); $("gui").setAttribute("aria-label", busy ? "Dừng" : "Gửi"); $("gui").disabled = !busy && !o.value.trim() && !kem.length; $("hoantac").disabled = !undo.length || busy; }
const cao = () => { o.style.height = "auto"; o.style.height = Math.min(o.scrollHeight, 200) + "px"; };
o.addEventListener("input", () => { cao(); nut(); });
o.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("ask").requestSubmit(); } });
$("ask").addEventListener("submit", e => { e.preventDefault(); if (busy) { ctl && ctl.abort(); return; } const t = o.value; o.value = ""; cao(); gui(t); });
$("goiy").addEventListener("click", e => { const b = e.target.closest("button"); if (b) gui(b.textContent); });
$("kem").onclick = () => $("tep").click();
$("tep").onchange = e => { for (const f of e.target.files) if (kem.length < 4) kem.push(f); e.target.value = ""; veKem(); };
function veKem() {
  const d = $("dinh"); d.innerHTML = "";
  kem.forEach((f, i) => { const s = document.createElement("span"); s.textContent = f.name; const x = document.createElement("button"); x.type = "button"; x.textContent = "×"; x.setAttribute("aria-label", "Bỏ " + f.name); x.onclick = () => { kem.splice(i, 1); veKem(); }; s.append(x); d.append(s); });
  nut();
}
["dragover", "drop"].forEach(t => document.addEventListener(t, e => { if (!e.dataTransfer || ![...e.dataTransfer.types].includes("Files")) return; e.preventDefault(); if (t === "drop") { for (const f of e.dataTransfer.files) if (kem.length < 4) kem.push(f); veKem(); } }));
$("moi").onclick = () => {
  if (busy) return;
  log = []; hist = []; thread.innerHTML = ""; luu();
  document.body.classList.remove("dang-chat"); $("moi").hidden = true; khung.scrollTop = 0; o.focus();
};

/* ---------------- trạng thái trợ lý ---------------- */
function trangThai() {
  const t = $("tt");
  t.classList.toggle("on", !!api.on);
  t.classList.toggle("khoa", !api.on && !!api.khoa);
  const g = api.nha === "groq";
  t.textContent = api.on ? (g ? "Trợ lý AI: gpt-oss-120b qua Groq" : "Trợ lý AI: Claude") : api.khoa ? "Trợ lý AI cần đăng nhập" : api.on === false ? "Chế độ không AI: bộ đọc câu trong trình duyệt" : "Đang kiểm tra trợ lý…";
  $("rieng").innerHTML = api.on ? `Tin nhắn và tệp bạn gửi được chuyển tới <b>${g ? "Groq" : "Anthropic"}</b> để xử lý; bảng và bộ giải chạy trong trình duyệt.`
    : api.khoa ? `<a href="dang-nhap/">Đăng nhập</a> để mở trợ lý. Lúc này bộ đọc câu chạy trong trình duyệt, không gửi đi đâu.` : "Mọi thứ chạy trong trình duyệt, không gửi đi đâu.";
  const dn = $("dn");
  if (dn) {
    dn.querySelector(".dai").textContent = api.ten ? "👤 " + api.ten : "Đăng nhập";
    dn.title = api.ten ? "Tài khoản " + api.ten + " · bấm để đăng xuất" : "Đăng nhập để dùng trợ lý AI";
    dn.setAttribute("aria-label", api.ten ? "Tài khoản " + api.ten : "Đăng nhập");
    dn.hidden = location.protocol === "file:";
  }
}
async function kiemTra() {
  try { const r = await fetch("api/chat", { cache: "no-store" }); const j = r.ok ? await r.json() : null; api.on = !!(j && j.ai && j.dangNhap); api.khoa = !!(j && j.ai && !j.dangNhap); api.ten = j && j.dangNhap ? j.ten : null; api.tools = j && j.tools; api.model = j && j.model; api.nha = j && j.nha; api.tep = !!(j && j.tep); }
  catch (e) { api.on = false; }
  trangThai();
}

/* ---------------- vẽ lại cuộc trò chuyện đã lưu ---------------- */
function veLai() {
  if (!log.length) return;
  document.body.classList.add("ngay"); batDau(); setTimeout(() => document.body.classList.remove("ngay"), 50);
  let a = null, noi = null;
  const moA = () => { if (!a) { a = document.createElement("div"); a.className = "a"; a.innerHTML = `<div class="av">${AV}</div><div class="noi"></div>`; noi = a.querySelector(".noi"); thread.append(a); } };
  for (const e of log) {
    if (e.r === "u") { a = null; uMsg(e.t, e.tep, false); continue; }
    moA(); let el;
    if (e.r === "a") { el = document.createElement("div"); el.className = "chu"; el.innerHTML = md(e.t); }
    else if (e.r === "n") { el = document.createElement("details"); el.className = "nghi xong"; el.innerHTML = `<summary>Đã suy nghĩ ${e.s || 1} giây</summary><div class="nd"></div>`; el.querySelector(".nd").textContent = e.t; }
    else if (e.r === "c") { el = document.createElement("div"); el.className = "cc" + (e.loi ? " loi" : ""); el.textContent = e.t; }
    else if (e.r === "g") { el = document.createElement("p"); el.className = e.cls || "ghi"; el.textContent = e.t; }
    else if (e.r === "k") { try { el = e.k === "kq" ? veKQ(e.d) : veSS(e.d); el.style.animation = "none"; } catch (x) { continue; } }
    if (el) noi.append(el);
  }
  khung.scrollTop = khung.scrollHeight;
}

nap(); trangThai(); veLai(); thanh(); nut(); kiemTra();
})();
