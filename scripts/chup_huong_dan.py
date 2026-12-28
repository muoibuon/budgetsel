"""Chụp ảnh hướng dẫn có tô sáng cho README (docs/huong-dan/*.jpg).
   Cần Python có playwright và Google Chrome:  python scripts/chup_huong_dan.py"""
import functools, http.server, pathlib, threading  # Nạp thư viện Python phục vụ cho script
from playwright.sync_api import sync_playwright

GOC = pathlib.Path(__file__).resolve().parent.parent
RA = GOC / "docs" / "huong-dan"; RA.mkdir(parents=True, exist_ok=True)

# Vẽ lớp phủ: tối phần ngoài, khoanh cam các vùng, số bước và lời nhắn đặt cạnh vùng đầu tiên. (da ra soat)
VE = r"""([vung, so, loi]) => {
  document.getElementById('hd-phu')?.remove();
  const W = document.documentElement.scrollWidth, H = document.documentElement.scrollHeight, p = 10;
  let d = `M0 0H${W}V${H}H0Z`, khung = '';
  for (const [x, y, w, h] of vung) {
    const X = x - p, Y = y - p, R = 14, w2 = w + 2 * p, h2 = h + 2 * p;
    d += `M${X + R} ${Y}H${X + w2 - R}Q${X + w2} ${Y} ${X + w2} ${Y + R}V${Y + h2 - R}Q${X + w2} ${Y + h2} ${X + w2 - R} ${Y + h2}H${X + R}Q${X} ${Y + h2} ${X} ${Y + h2 - R}V${Y + R}Q${X} ${Y} ${X + R} ${Y}Z`;
    khung += `<rect x="${X}" y="${Y}" width="${w2}" height="${h2}" rx="${R}" fill="none" stroke="#ff8a1f" stroke-width="5"/>`;
  }
  const el = document.createElement('div'); el.id = 'hd-phu';
  el.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;z-index:2147483647;pointer-events:none`;
  el.innerHTML = `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0"><path d="${d}" fill="rgba(10,14,36,.58)" fill-rule="evenodd"/>${khung}</svg>`;
  const [x, y] = vung[0], nhan = document.createElement('div');
  const tren = y - p - 64 > 8;
  nhan.style.cssText = `position:absolute;left:${Math.max(8, x - p)}px;top:${tren ? y - p - 62 : y + vung[0][3] + p + 10}px;display:flex;align-items:center;gap:10px;font:700 20px/1.25 system-ui,"Segoe UI",sans-serif`;
  nhan.innerHTML = `<span style="flex:none;width:44px;height:44px;border-radius:50%;background:#ffcf4a;color:#1b2140;display:grid;place-items:center;font-size:24px;box-shadow:0 0 0 4px #1b2140">${so}</span><span style="background:#fff;color:#1b2140;padding:9px 16px;border-radius:12px;box-shadow:0 0 0 3px #ff8a1f;white-space:nowrap">${loi}</span>`;
  el.append(nhan); document.body.append(el);
  const q = nhan.getBoundingClientRect(), trai = Math.min(q.left, W - q.width - 12);
  nhan.style.left = Math.max(8, trai) + 'px';
  const q2 = nhan.getBoundingClientRect();
  return [q2.left, q2.top + scrollY, q2.width, q2.height];
}"""

# Hộp (x, y, rộng, cao) theo tọa độ trang của các phần tử, có thể gộp nhiều phần tử. (da ra soat)
HOP = r"""(cs) => cs.map(c => {
  const els = c.flatMap(s => s.startsWith('h3:') ? [[...document.querySelectorAll('h3')].find(h => h.textContent.includes(s.slice(3))).parentElement]
    : s.startsWith('cot:') ? (() => { const [i, n] = s.slice(4).split(',').map(Number); const t = document.getElementById('duT');
        return [t.querySelectorAll('th')[i], ...[...t.querySelectorAll('tbody tr')].slice(0, n).map(r => r.children[i])]; })()
    : s.startsWith('cha:') ? [document.querySelector(s.slice(4)).parentElement] : [document.querySelector(s)]);
  const r = els.map(e => e.getBoundingClientRect()), x = Math.min(...r.map(q => q.left)), y = Math.min(...r.map(q => q.top)) + scrollY;
  return [x, y, Math.max(...r.map(q => q.right)) - x, Math.max(...r.map(q => q.bottom)) + scrollY - y];
})"""

BUOC = {
    "budgetsel": [  # Thực hiện bước tiếp theo trong quy trình chụp ảnh
        ("1-chon-mau", [["#duTabs"]], "Chọn mẫu gần với việc của bạn, hoặc “Tạo từ đầu”"),
        ("2-gioi-han", [["h3:giới hạn bởi"]], "Nhập các giới hạn: tiền, giờ, cân nặng… Bấm “Thêm giới hạn” nếu cần"),
        ("3-danh-sach", [["cha:#duAdd"], ["cot:1,5", "cot:2,5", "cot:3,5"]], "Điền từng món: mức cần (1–10) và chi phí. Có thể dán từ Excel hoặc nạp tệp"),
        ("4-ghim-luat", [["cha:#duAdv"], ["cot:5,5"]], "Ghim “Bắt buộc” hay “Loại”; bật ràng buộc: thứ này cần thứ kia, hai thứ trùng nhau"),
        ("5-ket-qua", [["#duRes"]], "Đọc kết quả: chọn món nào, đã chứng nhận tối ưu chưa, mỗi giới hạn còn dư bao nhiêu"),
        ("6-so-sanh", [["h3:So với lựa chọn"], ["h3:Nếu thay đổi"]], "So với cách bạn định chọn, và xem kết quả đổi ra sao khi nới hay siết giới hạn"),  # Thực hiện bước tiếp theo trong quy trình chụp ảnh
        ("7-mang-di", [["cha:#duX"]], "Tải báo cáo Excel, PDF hoặc sao chép bảng"),
    ],  # Thực hiện bước tiếp theo trong quy trình chụp ảnh
    "vali": [
        ("8-thuat-toan", [["#method", "#eps"]], "Bản Vali 7 kg: chọn thuật toán giải"),
        ("9-so-sanh-thuat-toan", [["#cmpS"]], "So sánh các thuật toán trên cùng dữ liệu: điểm, số nút, thời gian"),
        ("10-kich-ban", [["#scS"]], "Nhiều kịch bản: phương án bền vững giữ điểm cao nhất ở ngày xấu nhất"),
        ("11-do-nhay-pareto", [["#anS"]], "Độ nhạy theo giới hạn và biên Pareto giá trị – rủi ro; bấm một chấm để xem danh sách"),
    ],
}


class May(http.server.SimpleHTTPRequestHandler):  # Định nghĩa lớp May
    def log_message(self, *a): pass


def chup():
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(May, directory=str(GOC / "app")))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome")
        mo = lambda trang, cao: (lambda g: (g.goto(f"http://127.0.0.1:{s.server_address[1]}/{trang}/index.html"), g.wait_for_timeout(2500),
            # khung ghim khi cuộn (sticky) sẽ dính vào ảnh: bỏ ghim lúc chụp (da ra soat)
            g.evaluate("[...document.querySelectorAll('*')].forEach(e=>{if(getComputedStyle(e).position==='sticky')e.style.position='static'})"), g)[-1])(  # Gán giá trị cho biến
            b.new_page(viewport={"width": 1280, "height": cao}, device_scale_factor=1.5, color_scheme="light"))
        for trang, ds in BUOC.items():  # Vòng lặp duyệt lần lượt qua từng mục
            do = mo(trang, 860)                     # trang đo: tính vùng chụp
            for ten, cs, loi in ds:
                vung = do.evaluate(HOP, cs); nhan = do.evaluate(VE, [vung, ten.split("-")[0], loi]); hop = vung + [nhan]
                y0 = max(0, min(v[1] for v in hop) - 40); y1 = max(v[1] + v[3] for v in hop) + 40  # Gán dữ liệu cho biến y0
                y1 = min(y1, y0 + 1000, do.evaluate("document.documentElement.scrollHeight"))  # Gán dữ liệu cho biến y1
                # mỗi ảnh chụp ở một trang mới, vẽ lớp phủ đúng một lần (vẽ lại trên cùng trang để lại bóng mờ) (da ra soat)
                g = mo(trang, round(y1 - y0))  # Gán dữ liệu cho biến g
                g.evaluate(VE, [g.evaluate(HOP, cs), ten.split("-")[0], loi])  # Thực hiện bước tiếp theo trong quy trình chụp ảnh
                g.evaluate(f"window.scrollTo(0,{y0})"); g.wait_for_timeout(400)  # Thực hiện bước tiếp theo trong quy trình chụp ảnh
                g.screenshot(path=str(RA / f"{ten}.jpg"), type="jpeg", quality=82)  # Gán giá trị cho biến
                print(ten, f"{y1 - y0:.0f}px, cuộn {g.evaluate('scrollY')}/{y0:.0f}"); g.close()  # In kết quả tiến trình ra màn hình
            do.close()  # Thực hiện bước tiếp theo trong quy trình chụp ảnh
        b.close()


if __name__ == "__main__":  # Kiểm tra điều kiện thực thi
    chup()
