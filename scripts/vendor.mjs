// Tải sẵn phông chữ (Google Fonts) và thư viện xuất Excel/PDF vào app/*/vendor/ (da ra soat)
// để app máy tính chạy được khi không có mạng. Chạy lúc build (GitHub Actions): node scripts/vendor.mjs (da ra soat)
// Lỗi ở bước này không làm hỏng bản build: app sẽ tự lấy từ mạng như bản web. (da ra soat)
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const GOC = path.resolve(import.meta.dirname, "..");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"; // Khai báo biến hằng UA

async function lay(url, nhiPhan) { // Định nghĩa hàm lay để tái sử dụng
  const r = await fetch(url, { headers: { "user-agent": UA } });
  if (!r.ok) throw new Error(`${url}: ${r.status}`); // Kiểm tra điều kiện trước khi chạy nhánh bên trong
  return nhiPhan ? Buffer.from(await r.arrayBuffer()) : r.text();
} // Đóng khối lệnh / cấu trúc dữ liệu

async function phong(thuMuc) { // Định nghĩa hàm phong để tái sử dụng
  const html = await readFile(path.join(thuMuc, "index.html"), "utf8"); // Khai báo biến hằng html
  const url = html.match(/https:\/\/fonts\.googleapis\.com\/css2\?[^"]+/)[0].replaceAll("&amp;", "&");
  let css = await lay(url); // Khai báo biến thay đổi được css
  await mkdir(path.join(thuMuc, "vendor", "fonts"), { recursive: true }); // Chờ tác vụ bất đồng bộ chạy xong rồi mới tiếp tục
  const cacTep = [...new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)\s'"]+/g) || [])];
  for (const [i, u] of cacTep.entries()) {
    const ten = `f${i}${path.extname(new URL(u).pathname) || ".woff2"}`;
    await writeFile(path.join(thuMuc, "vendor", "fonts", ten), await lay(u, true)); // Chờ tác vụ bất đồng bộ chạy xong rồi mới tiếp tục
    css = css.split(u).join(`fonts/${ten}`);
  }
  await writeFile(path.join(thuMuc, "vendor", "fonts.css"), css); // Chờ tác vụ bất đồng bộ chạy xong rồi mới tiếp tục
  console.log(`${path.basename(thuMuc)}: ${cacTep.length} tệp phông chữ`); // In thông tin theo dõi ra bảng điều khiển
}

async function thuVien(thuMuc) {
  const du = await readFile(path.join(thuMuc, "du.js"), "utf8"); // Khai báo biến hằng du
  const xl = du.match(/const XL="([^"]+)"/)[1];
  const pm = du.match(/PM="([^"]+)"/)[1]; // Xử lý chuỗi văn bản và lưu vào pm
  await mkdir(path.join(thuMuc, "vendor"), { recursive: true });
  for (const u of [xl, pm + "pdfmake.min.js", pm + "vfs_fonts.js"]) {
    await writeFile(path.join(thuMuc, "vendor", u.split("/").pop()), await lay(u, true));
    console.log("đã lưu", u.split("/").pop()); // In thông tin theo dõi ra bảng điều khiển
  } // Đóng khối lệnh / cấu trúc dữ liệu
}

const viec = [
  ["phông chữ BudgetSel", () => phong(path.join(GOC, "app", "budgetsel"))], // Thực thi bước xử lý logic tiếp theo của hàm
  ["phông chữ Vali 7 kg", () => phong(path.join(GOC, "app", "vali"))],
  ["thư viện Excel/PDF", () => thuVien(path.join(GOC, "app", "budgetsel"))], // Thực thi bước xử lý logic tiếp theo của hàm
];
for (const [ten, f] of viec) {
  try { // Thử chạy đoạn lệnh có thể phát sinh lỗi
    await f();
  } catch (e) {
    console.warn(`::warning::Không tải được ${ten}, app sẽ lấy từ mạng: ${e.message}`);
  } // Đóng khối lệnh / cấu trúc dữ liệu
} // Đóng khối lệnh / cấu trúc dữ liệu
