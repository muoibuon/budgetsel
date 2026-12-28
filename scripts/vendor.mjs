// Tải sẵn phông chữ (Google Fonts) và thư viện xuất Excel/PDF vào app/*/vendor/
// để app máy tính chạy được khi không có mạng. Chạy lúc build (GitHub Actions): node scripts/vendor.mjs
// Lỗi ở bước này không làm hỏng bản build: app sẽ tự lấy từ mạng như bản web.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const GOC = path.resolve(import.meta.dirname, "..");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

async function lay(url, nhiPhan) {
  const r = await fetch(url, { headers: { "user-agent": UA } });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return nhiPhan ? Buffer.from(await r.arrayBuffer()) : r.text();
}

async function phong(thuMuc) {
  const html = await readFile(path.join(thuMuc, "index.html"), "utf8");
  const url = html.match(/https:\/\/fonts\.googleapis\.com\/css2\?[^"]+/)[0].replaceAll("&amp;", "&");
  let css = await lay(url);
  await mkdir(path.join(thuMuc, "vendor", "fonts"), { recursive: true });
  const cacTep = [...new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)\s'"]+/g) || [])];
  for (const [i, u] of cacTep.entries()) {
    const ten = `f${i}${path.extname(new URL(u).pathname) || ".woff2"}`;
    await writeFile(path.join(thuMuc, "vendor", "fonts", ten), await lay(u, true));
    css = css.split(u).join(`fonts/${ten}`);
  }
  await writeFile(path.join(thuMuc, "vendor", "fonts.css"), css);
  console.log(`${path.basename(thuMuc)}: ${cacTep.length} tệp phông chữ`);
}

async function thuVien(thuMuc) {
  const du = await readFile(path.join(thuMuc, "du.js"), "utf8");
  const xl = du.match(/const XL="([^"]+)"/)[1];
  const pm = du.match(/PM="([^"]+)"/)[1];
  await mkdir(path.join(thuMuc, "vendor"), { recursive: true });
  for (const u of [xl, pm + "pdfmake.min.js", pm + "vfs_fonts.js"]) {
    await writeFile(path.join(thuMuc, "vendor", u.split("/").pop()), await lay(u, true));
    console.log("đã lưu", u.split("/").pop());
  }
}

const viec = [
  ["phông chữ Chọn gì, bỏ gì", () => phong(path.join(GOC, "app", "chon-gi"))],
  ["phông chữ Vali 7 kg", () => phong(path.join(GOC, "app", "vali"))],
  ["thư viện Excel/PDF", () => thuVien(path.join(GOC, "app", "chon-gi"))],
];
for (const [ten, f] of viec) {
  try {
    await f();
  } catch (e) {
    console.warn(`::warning::Không tải được ${ten}, app sẽ lấy từ mạng: ${e.message}`);
  }
}
