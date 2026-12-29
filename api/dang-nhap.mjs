// /api/dang-nhap: GET xem đã đăng nhập chưa, POST đăng nhập ({ ten, mk }), DELETE đăng xuất.

import { json, ipCua, cungNguon } from "./_chung.mjs";
import { coTaiKhoan, dungMatKhau, taoPhien, docPhien, cookiePhien } from "./_tai-khoan.mjs";

// Chặn dò mật khẩu: mỗi địa chỉ IP được sai tối đa 8 lần trong 15 phút (trong bộ nhớ, theo từng phiên bản máy chủ).
const sai = new Map();
const CUA_SO = 15 * 60_000, TOI_DA = 8;
const soLanSai = ip => (sai.get(ip) || []).filter(t => Date.now() - t < CUA_SO);

export function GET(req) {
  const ten = docPhien(req);
  return json({ dangNhap: !!ten, ten, coTaiKhoan: coTaiKhoan() });
}

export async function POST(req) {
  if (!cungNguon(req)) return json({ loi: "nguon", msg: "Không nhận yêu cầu từ trang khác." }, 403);
  if (!coTaiKhoan()) return json({ loi: "chua_cau_hinh", msg: "Máy chủ chưa có tài khoản nào." }, 503);
  const ip = ipCua(req), lan = soLanSai(ip);
  if (lan.length >= TOI_DA) return json({ loi: "qua_nhieu", msg: "Sai quá nhiều lần. Thử lại sau 15 phút." }, 429);

  let b;
  try { const raw = await req.text(); if (raw.length > 2000) throw 0; b = JSON.parse(raw); } catch { return json({ loi: "yeu_cau", msg: "Dữ liệu gửi lên không đọc được." }, 400); }
  const ten = typeof b?.ten === "string" ? b.ten.trim() : "", mk = typeof b?.mk === "string" ? b.mk : "";
  if (!ten || !mk || ten.length > 64 || mk.length > 200) return json({ loi: "thieu", msg: "Nhập tên đăng nhập và mật khẩu." }, 400);

  if (!dungMatKhau(ten, mk)) {
    lan.push(Date.now()); sai.set(ip, lan);
    if (sai.size > 5000) for (const k of sai.keys()) { sai.delete(k); if (sai.size < 4000) break; }
    return json({ loi: "sai", msg: "Tên đăng nhập hoặc mật khẩu không đúng." }, 401);
  }
  sai.delete(ip);
  return json({ ok: true, ten }, 200, { "set-cookie": cookiePhien(req, taoPhien(ten)) });
}

export function DELETE(req) {
  if (!cungNguon(req)) return json({ loi: "nguon", msg: "Không nhận yêu cầu từ trang khác." }, 403);
  return json({ ok: true }, 200, { "set-cookie": cookiePhien(req, "", 0) });
}
