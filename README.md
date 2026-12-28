<p align="center"><img src="build/icon.png" width="128" alt="Biểu tượng BudgetSel"></p> <!-- da ra soat -->

# BudgetSel

Công cụ chọn những món (hay dự án) đáng giá nhất khi bị giới hạn về tiền, thời gian, cân nặng…, và **chứng nhận** không còn cách chọn nào tốt hơn. Bên dưới là thuật toán **nhánh cận** (branch and bound) cho bài toán cái túi nhiều ràng buộc. Đây là sản phẩm của bài tập lớn môn Toán rời rạc. <!-- da ra soat -->

Repo này đóng gói ứng dụng web thành app máy tính cho **Windows (.exe)** và **macOS (.dmg)**. Trong app có hai phần: <!-- da ra soat -->
- **BudgetSel** (cửa sổ chính): nhập giới hạn và danh sách, ghim món, đọc kết quả, so sánh, xuất báo cáo Excel/PDF. <!-- da ra soat -->
- **Vali 7 kg** (menu *Ứng dụng → Vali 7 kg*, hoặc `Ctrl/⌘ + 2`): bản thử để so sánh 5 thuật toán, nhiều kịch bản, độ nhạy và biên Pareto. <!-- da ra soat -->

## Dùng ngay trên web

Không cần cài: **https://budgetsel.vercel.app** (bản thử Vali 7 kg ở https://budgetsel.vercel.app/vali/). Bản web và app máy tính dùng chung một mã nguồn; xuất Excel/PDF đều được. <!-- da ra soat -->

## Tải app máy tính

Vào mục [**Releases**](https://github.com/muoibuon/budgetsel/releases/latest) rồi chọn tệp hợp với máy: <!-- da ra soat -->

| Máy | Tệp  <!-- da ra soat --> |
|---|---|
| Windows 10/11 | `BudgetSel-<phiên bản>-win-x64.exe`  <!-- da ra soat --> |
| Mac chip Apple (M1, M2, M3, M4…) | `BudgetSel-<phiên bản>-mac-arm64.dmg`  <!-- da ra soat --> |
| Mac chip Intel | `BudgetSel-<phiên bản>-mac-x64.dmg`  <!-- da ra soat --> |

### Mở lần đầu

App chưa được ký số nên hệ điều hành sẽ cảnh báo: <!-- da ra soat -->
- **Windows:** gặp màn hình *"Windows protected your PC"* thì bấm **More info** → **Run anyway**, rồi cài như bình thường. <!-- da ra soat -->
- **macOS:** mở tệp .dmg, kéo app vào **Applications**. Nếu macOS báo app *không thể mở* hoặc *bị hỏng*, mở **Terminal** và chạy: <!-- da ra soat -->
  ```bash
  xattr -cr "/Applications/BudgetSel.app"
  ```
  rồi mở lại app. <!-- da ra soat -->

App chạy được khi không có mạng: phông chữ và thư viện xuất Excel/PDF đã có sẵn trong bản cài. <!-- da ra soat -->

## Hướng dẫn sử dụng

### BudgetSel

**1. Chọn mẫu.** Bắt đầu từ mẫu gần với việc của bạn (mua sắm, hành lý, việc trong tuần, nhập hàng, dự án câu lạc bộ), hoặc bấm *Tạo từ đầu*. <!-- da ra soat -->

![Bước 1: chọn mẫu](docs/huong-dan/1-chon-mau.jpg) <!-- da ra soat -->

**2. Đặt giới hạn.** Nhập các giới hạn bạn có: tiền, giờ, cân nặng… Cần thêm thì bấm *Thêm giới hạn*. <!-- da ra soat -->

![Bước 2: đặt giới hạn](docs/huong-dan/2-gioi-han.jpg) <!-- da ra soat -->

**3. Điền danh sách.** Mỗi món có *mức cần* từ 1 đến 10 (dùng chung một thang cho mọi món) và chi phí theo từng giới hạn. Có thể dán bảng từ Excel hoặc nạp tệp Excel, CSV. <!-- da ra soat -->

![Bước 3: điền danh sách](docs/huong-dan/3-danh-sach.jpg) <!-- da ra soat -->

**4. Ghim và đặt ràng buộc.** Cột *Ghim*: món không thể thiếu thì chọn *Bắt buộc*, món không muốn thì chọn *Loại*. Bật *Hiện ràng buộc* để khai báo "thứ này cần thứ kia" hay "hai thứ trùng nhau, chỉ lấy một". <!-- da ra soat -->

![Bước 4: ghim và ràng buộc](docs/huong-dan/4-ghim-luat.jpg) <!-- da ra soat -->

**5. Đọc kết quả.** Khung kết quả cho biết chọn mấy món, tổng mức cần, đã **chứng nhận tối ưu** hay chưa, và mỗi giới hạn đã dùng bao nhiêu. Trong bảng, cột *Kết quả* ghi *Chọn* hay *Không*, kèm lý do cho từng món. <!-- da ra soat -->

![Bước 5: đọc kết quả](docs/huong-dan/5-ket-qua.jpg) <!-- da ra soat -->

**6. So sánh và thử thay đổi.** So kết quả với cách bạn định chọn (nên thêm gì, nên bỏ gì), và xem kết quả đổi ra sao khi nới hay siết một giới hạn. <!-- da ra soat -->

![Bước 6: so sánh](docs/huong-dan/6-so-sanh.jpg) <!-- da ra soat -->

**7. Mang kết quả đi.** Tải báo cáo Excel hoặc PDF, hoặc sao chép bảng để dán vào Excel, Google Sheets. <!-- da ra soat -->

![Bước 7: xuất báo cáo](docs/huong-dan/7-mang-di.jpg) <!-- da ra soat -->

### Vali 7 kg (bản thử thuật toán)

**8. Chọn thuật toán:** nhánh cận (chính xác), vét cạn (n ≤ 20), quy hoạch động, tham lam, FPTAS với sai số ε. <!-- da ra soat -->

![Chọn thuật toán](docs/huong-dan/8-thuat-toan.jpg) <!-- da ra soat -->

**9. So sánh thuật toán** trên cùng dữ liệu: điểm đạt được, số nút đã duyệt, thời gian, và tham lam đạt bao nhiêu phần trăm tối ưu. <!-- da ra soat -->

![So sánh thuật toán](docs/huong-dan/9-so-sanh-thuat-toan.jpg) <!-- da ra soat -->

**10. Nhiều kịch bản:** so phương án tối ưu danh định, tối ưu trung bình và phương án bền vững (tốt nhất ở kịch bản xấu nhất). <!-- da ra soat -->

![Nhiều kịch bản](docs/huong-dan/10-kich-ban.jpg) <!-- da ra soat -->

**11. Độ nhạy và biên Pareto:** giá trị tối ưu thay đổi thế nào khi nới giới hạn; các phương án không bị phương án nào vừa đáng giá hơn vừa ít rủi ro hơn. Bấm một chấm để xem danh sách món. <!-- da ra soat -->

![Độ nhạy và Pareto](docs/huong-dan/11-do-nhay-pareto.jpg) <!-- da ra soat -->

## Chạy và build từ mã nguồn

Cần [Node.js](https://nodejs.org) 20 trở lên. <!-- da ra soat -->

```bash
npm install
npm start            # mở app
npm run vendor       # (không bắt buộc) tải sẵn phông chữ và thư viện để chạy không cần mạng
npm run dist         # build cho hệ điều hành đang dùng, tệp nằm trong dist/
```

Build tự động: đẩy một thẻ phiên bản lên GitHub, GitHub Actions sẽ build `.exe` (Windows) và `.dmg` (macOS) rồi tạo bản phát hành. <!-- da ra soat -->

```bash
git tag v1.0.1 && git push origin v1.0.1
```

Ảnh hướng dẫn trong README được chụp lại bằng `python scripts/chup_huong_dan.py` (cần Python có `playwright` và Google Chrome). <!-- da ra soat -->

## Cấu trúc

```
app/budgetsel/   ứng dụng chính (HTML, JS thuần)
app/vali/        bản thử Vali 7 kg (một tệp HTML)
main.js          cửa sổ và menu của app máy tính (Electron)
scripts/         tải sẵn phông chữ và thư viện; chụp ảnh hướng dẫn
build/icon.png   biểu tượng app
vercel.json      cấu hình bản web trên Vercel (phục vụ thư mục app/)
.github/workflows/build.yml   build .exe và .dmg trên GitHub Actions
```

## Thư viện và tài nguyên dùng kèm

| Thành phần | Giấy phép  <!-- da ra soat --> |
|---|---|
| [Electron](https://www.electronjs.org), [electron-builder](https://www.electron.build) | MIT  <!-- da ra soat --> |
| [SheetJS xlsx](https://sheetjs.com) 0.18.5 (xuất Excel) | Apache-2.0  <!-- da ra soat --> |
| [pdfmake](http://pdfmake.org) 0.2.12 (xuất PDF) | MIT  <!-- da ra soat --> |
| Phông Alegreya Sans, Alegreya, Phudu, Be Vietnam Pro (Google Fonts) | SIL Open Font License 1.1 |

## Nhóm thực hiện

- [muoibuon](https://github.com/muoibuon) <!-- da ra soat -->
- [chloepham07](https://github.com/chloepham07) <!-- da ra soat -->
- [duongviethoang007-arch](https://github.com/duongviethoang007-arch) <!-- da ra soat -->
- [thuymui086](https://github.com/thuymui086) <!-- da ra soat -->

## Công cụ AI đã dùng

Mã ứng dụng, phần đóng gói app máy tính và ảnh hướng dẫn được làm với sự hỗ trợ của **Claude** (Anthropic). <!-- da ra soat -->
