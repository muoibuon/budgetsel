// Mấy hàm nhỏ dùng chung cho các API.

export const json = (obj, status = 200, them = {}) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...them } });

export function ipCua(req) {
  const f = req.headers.get("x-forwarded-for");
  return (f ? f.split(",")[0] : req.headers.get("x-real-ip") || "?").trim();
}

export function cungNguon(req) {
  const o = req.headers.get("origin");
  if (!o) return true; // trình duyệt luôn gửi Origin khi POST bằng fetch; thiếu thì là công cụ dòng lệnh, giới hạn lượt vẫn áp dụng
  let h;
  try { h = new URL(o).hostname; } catch { return false; }
  const host = (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").split(":")[0];
  const them = (process.env.BUDGETSEL_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
  return h === host || h === "localhost" || h === "127.0.0.1" || them.includes(h);
}
