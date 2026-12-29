// Tài khoản để mở trợ lý AI. Công cụ và bộ giải vẫn dùng được mà không cần đăng nhập.
//
// Danh sách tài khoản chỉ nằm trong biến môi trường BUDGETSEL_TAI_KHOAN trên Vercel, không có trong repo:
// mỗi tài khoản là "tên:muối:băm" (scrypt N=16384, r=8, p=1, 32 byte, base64url), nhiều tài khoản cách nhau bởi dấu ";".
// Tạo dòng đó bằng: node scripts/tao-tai-khoan.mjs <tên>   (gõ mật khẩu, không hiện lên màn hình)
//
// Đăng nhập xong, máy chủ đặt cookie "bs_phien" (HttpOnly, SameSite=Lax, 7 ngày) ký bằng HMAC-SHA256.
// Khóa ký lấy từ BUDGETSEL_PHIEN_KHOA nếu có, không thì suy ra từ chính danh sách tài khoản,
// nên đổi mật khẩu là mọi phiên cũ hết hiệu lực.

import { scryptSync, timingSafeEqual, createHmac } from "node:crypto";

const COOKIE = "bs_phien";
const HAN = 7 * 86400;
const SCRYPT = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const MUOI_GIA = "AAAAAAAAAAAAAAAAAAAAAA"; // dùng khi tên không tồn tại, để thời gian trả lời như nhau

export const bam = (mk, muoi) => scryptSync(String(mk).normalize("NFC"), Buffer.from(muoi, "base64url"), 32, SCRYPT);

function danhSach() {
  const m = new Map();
  for (const d of (process.env.BUDGETSEL_TAI_KHOAN || "").split(/[;\n]/)) {
    const [ten, muoi, b] = d.trim().split(":");
    if (ten && muoi && b) m.set(ten, { muoi, b });
  }
  return m;
}
export const coTaiKhoan = () => danhSach().size > 0;

export function dungMatKhau(ten, mk) {
  const tk = danhSach().get(ten);
  const ra = bam(mk, tk ? tk.muoi : MUOI_GIA);
  if (!tk) return false;
  const can = Buffer.from(tk.b, "base64url");
  return can.length === ra.length && timingSafeEqual(can, ra);
}

const khoa = () => createHmac("sha256", "budgetsel-phien-v1").update(process.env.BUDGETSEL_PHIEN_KHOA || process.env.BUDGETSEL_TAI_KHOAN || "").digest();
const ky = v => createHmac("sha256", khoa()).update(v).digest();

export function taoPhien(ten) {
  const v = `${Buffer.from(ten).toString("base64url")}.${Math.floor(Date.now() / 1000) + HAN}`;
  return `${v}.${ky(v).toString("base64url")}`;
}

// Trả về tên người dùng nếu cookie phiên hợp lệ, không thì null.
export function docPhien(req) {
  if (!coTaiKhoan()) return null;
  const m = (req.headers.get("cookie") || "").match(/(?:^|;\s*)bs_phien=([A-Za-z0-9_\-.]+)/);
  if (!m) return null;
  const [t, het, k] = m[1].split(".");
  if (!t || !het || !k || !/^\d+$/.test(het) || +het < Date.now() / 1000) return null;
  const can = ky(`${t}.${het}`), co = Buffer.from(k, "base64url");
  if (co.length !== can.length || !timingSafeEqual(co, can)) return null;
  const ten = Buffer.from(t, "base64url").toString();
  return danhSach().has(ten) ? ten : null;
}

export function cookiePhien(req, giaTri, tuoi = HAN) {
  const proto = req.headers.get("x-forwarded-proto") || new URL(req.url).protocol.replace(":", "");
  return `${COOKIE}=${giaTri}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${tuoi}${proto === "https" ? "; Secure" : ""}`;
}
