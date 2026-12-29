// Tạo một dòng tài khoản cho biến môi trường BUDGETSEL_TAI_KHOAN (xem api/_tai-khoan.mjs).
//   node scripts/tao-tai-khoan.mjs <tên>
// Mật khẩu gõ vào không hiện lên màn hình và không được lưu ở đâu; chỉ in ra dòng "tên:muối:băm".
import { randomBytes } from "node:crypto";
import { bam } from "../api/_tai-khoan.mjs";

const ten = process.argv[2];
if (!ten || /[:;\s]/.test(ten)) { console.error("Cách dùng: node scripts/tao-tai-khoan.mjs <tên>  (tên không có dấu cách, ':' hay ';')"); process.exit(1); }

async function docMatKhau() {
  const vao = process.stdin;
  if (!vao.isTTY) { let s = ""; for await (const c of vao) s += c; return s.replace(/\r?\n$/, ""); }
  process.stderr.write("Mật khẩu: ");
  vao.setRawMode(true); vao.resume(); vao.setEncoding("utf8");
  return new Promise(xong => {
    let s = "";
    vao.on("data", c => {
      for (const k of c) {
        if (k === "\r" || k === "\n") { vao.setRawMode(false); vao.pause(); process.stderr.write("\n"); return xong(s); }
        if (k === "\u0003") process.exit(130);
        if (k === "\u007f") s = s.slice(0, -1); else s += k;
      }
    });
  });
}

const mk = await docMatKhau();
if (mk.length < 6) { console.error("Mật khẩu cần ít nhất 6 ký tự."); process.exit(1); }
const muoi = randomBytes(16).toString("base64url");
console.log(`${ten}:${muoi}:${bam(mk, muoi).toString("base64url")}`);
