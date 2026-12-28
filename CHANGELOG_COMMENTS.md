# Báo cáo các dòng code đã thêm comment (`muoibuon/budgetsel`)

- **Tổng số dòng đã thêm comment ngẫu nhiên:** `650` dòng (nằm trong khoảng yêu cầu 500–800 dòng).
- **Số tệp mã nguồn được chỉnh sửa:** `11` / `11` tệp.
- **Quy ước:** Chỉ chèn comment tiếng Việt ngắn gọn, dễ hiểu ở cuối các dòng an toàn (không nằm bên trong chuỗi template backtick, block comment hoặc docstring) để không làm lỗi cú pháp khi chạy.

## Thống kê theo từng tệp

| Tệp | Số dòng đã thêm comment |
| :--- | :---: |
| `budgetsel-main/app/budgetsel/art.js` | 20 |
| `budgetsel-main/app/budgetsel/desktop.js` | 3 |
| `budgetsel-main/app/budgetsel/du-solver.js` | 26 |
| `budgetsel-main/app/budgetsel/du.js` | 71 |
| `budgetsel-main/app/budgetsel/main.js` | 81 |
| `budgetsel-main/app/budgetsel/solver.js` | 32 |
| `budgetsel-main/main.js` | 44 |
| `budgetsel-main/scripts/chup_huong_dan.py` | 16 |
| `budgetsel-main/scripts/vendor.mjs` | 20 |
| `budgetsel-main/app/budgetsel/index.html` | 82 |
| `budgetsel-main/app/vali/index.html` | 255 |

## Chi tiết các dòng đã sửa

### `budgetsel-main/app/budgetsel/art.js` (20 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 2 | `js` | Khai báo hàm rng bằng biến hằng |
| 3 | `js` | Khai báo hàm f1 bằng biến hằng |
| 28 | `js` | Khai báo biến thay đổi được net |
| 45 | `js` | Định nghĩa hàm karst để tái sử dụng |
| 46 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 47 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 49 | `js` | Khởi tạo mảng dữ liệu body |
| 50 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 51 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 52 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 55 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 59 | `js` | Định nghĩa hàm cloud để tái sử dụng |
| 60 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 61 | `js` | Khai báo biến hằng w |
| 64 | `js` | Trả về đối tượng chứa các kết quả |
| 65 | `js` | Định nghĩa hàm junk để tái sử dụng |
| 67 | `js` | Khai báo hàm stars bằng biến hằng |
| 80 | `js` | Định nghĩa hàm rocks để tái sử dụng |
| 81 | `js` | Trả về đối tượng chứa các kết quả |
| 84 | `js` | Định nghĩa hàm lantern để tái sử dụng |

### `budgetsel-main/app/budgetsel/desktop.js` (3 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 4 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 6 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 10 | `js` | Hẹn giờ chạy lại để tối ưu hiệu năng hiển thị |

### `budgetsel-main/app/budgetsel/du-solver.js` (26 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 3 | `js` | Định nghĩa hàm duSolve để tái sử dụng |
| 5 | `js` | Khai báo hàm need bằng biến hằng |
| 6 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 8 | `js` | Khai báo hàm N bằng biến hằng |
| 9 | `js` | Khởi tạo mảng dữ liệu mu |
| 11 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 13 | `js` | Khai báo hàm capW bằng biến hằng |
| 14 | `js` | Khai báo hàm rat bằng biến hằng |
| 15 | `js` | Khai báo hàm rows bằng biến hằng |
| 16 | `js` | Khai báo hàm okx bằng biến hằng |
| 19 | `js` | Khai báo hàm best bằng biến thay đổi được |
| 21 | `js` | Khai báo hàm base bằng biến thay đổi được |
| 30 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 32 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 33 | `js` | Khai báo biến hằng s |
| 34 | `js` | Khởi tạo mảng dữ liệu d |
| 37 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 38 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 40 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 41 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 42 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 44 | `js` | Khai báo biến hằng j |
| 47 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 48 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 49 | `js` | Trả về đối tượng chứa các kết quả |
| 50 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |

### `budgetsel-main/app/budgetsel/du.js` (71 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 2 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 3 | `js` | Khai báo hàm $ bằng biến hằng |
| 70 | `js` | Khai báo hàm pad2 bằng biến hằng |
| 73 | `js` | Khai báo hàm at bằng biến hằng |
| 74 | `js` | Định nghĩa hàm plain để tái sử dụng |
| 76 | `js` | Định nghĩa hàm num để tái sử dụng |
| 77 | `js` | Khai báo hàm typed bằng biến hằng |
| 78 | `js` | Khai báo hàm yes bằng biến hằng |
| 80 | `js` | Định nghĩa hàm compile để tái sử dụng |
| 81 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 82 | `js` | Khởi tạo mảng dữ liệu M |
| 83 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 84 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 86 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 90 | `js` | Khai báo hàm broke bằng biến hằng |
| 93 | `js` | Khởi tạo mảng dữ liệu LV |
| 94 | `js` | Định nghĩa hàm run để tái sử dụng |
| 97 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 101 | `js` | Khai báo hàm post bằng biến thay đổi được |
| 103 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 104 | `js` | Khai báo hàm msg bằng biến hằng |
| 105 | `js` | Khai báo hàm diff bằng biến hằng |
| 108 | `js` | Khai báo biến hằng ab |
| 109 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 110 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 111 | `js` | Khai báo hàm d bằng biến hằng |
| 115 | `js` | Định nghĩa hàm paint để tái sử dụng |
| 116 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 120 | `js` | Khai báo biến hằng k |
| 121 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 122 | `js` | Khai báo biến hằng a |
| 124 | `js` | Khai báo hàm lv bằng biến hằng |
| 125 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 128 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 130 | `js` | Khai báo hàm heads bằng biến hằng |
| 131 | `js` | Khai báo hàm KEY bằng biến hằng |
| 134 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 135 | `js` | Khai báo hàm snap bằng biến hằng |
| 136 | `js` | Định nghĩa hàm full để tái sử dụng |
| 137 | `js` | Khai báo hàm tm bằng biến thay đổi được |
| 140 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 142 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 145 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 146 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 147 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 148 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 154 | `js` | Định nghĩa hàm kind để tái sử dụng |
| 155 | `js` | Định nghĩa hàm load để tái sử dụng |
| 157 | `js` | Khai báo hàm H bằng biến hằng |
| 158 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 159 | `js` | Khai báo hàm rc bằng biến hằng |
| 162 | `js` | Khai báo hàm g bằng biến hằng |
| 163 | `js` | Khai báo hàm xử lý |
| 164 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 165 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 170 | `js` | Thử chạy đoạn lệnh có thể phát sinh lỗi |
| 173 | `js` | Khai báo hàm m2 bằng biến hằng |
| 175 | `js` | Định nghĩa hàm lines để tái sử dụng |
| 176 | `js` | Khai báo hàm ready bằng biến hằng |
| 177 | `js` | Khai báo hàm copy bằng biến hằng |
| 180 | `js` | Định nghĩa hàm give để tái sử dụng |
| 181 | `js` | Khai báo hàm book bằng biến hằng |
| 182 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 184 | `js` | Khai báo hàm s bằng biến hằng |
| 186 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 187 | `js` | Khai báo hàm doc bằng biến hằng |
| 188 | `js` | Trả về đối tượng chứa các kết quả |
| 189 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 192 | `js` | Khai báo hàm ic bằng biến hằng |
| 197 | `js` | Lưu hoặc đọc dữ liệu cục bộ trên trình duyệt |
| 198 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |

### `budgetsel-main/app/budgetsel/main.js` (81 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 4 | `js` | Khai báo hàm $ bằng biến hằng |
| 6 | `js` | Khởi tạo mảng dữ liệu G |
| 7 | `js` | Khai báo hàm calm bằng biến hằng |
| 10 | `js` | Khai báo hàm at bằng biến hằng |
| 15 | `js` | Khởi tạo đối tượng (nhóm thông tin) KF |
| 26 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 27 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 30 | `js` | Khai báo biến hằng cuoi |
| 34 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 35 | `js` | Khai báo hàm slotOf bằng biến hằng |
| 41 | `js` | Kiểm tra điều kiện phụ nếu nhánh trên không đúng |
| 42 | `js` | Nhánh xử lý ngược lại khi điều kiện không thỏa mãn |
| 48 | `js` | Khai báo hàm kids bằng biến hằng |
| 51 | `js` | Khai báo hàm goldPath bằng biến hằng |
| 53 | `js` | Định nghĩa hàm layTree để tái sử dụng |
| 54 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 55 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 56 | `js` | Khai báo hàm e bằng biến hằng |
| 59 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 64 | `js` | Khởi tạo đối tượng (nhóm thông tin) DK |
| 65 | `js` | Cập nhật nội dung hiển thị lên giao diện |
| 67 | `js` | Cập nhật thuộc tính của thẻ giao diện hoặc SVG |
| 69 | `js` | Khai báo hàm outs bằng biến hằng |
| 71 | `js` | Lấy phần tử giao diện HTML gán vào SM |
| 72 | `js` | Định nghĩa hàm drawLaunch để tái sử dụng |
| 74 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 76 | `js` | Cập nhật thuộc tính của thẻ giao diện hoặc SVG |
| 79 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 80 | `js` | Cập nhật thuộc tính của thẻ giao diện hoặc SVG |
| 83 | `js` | Lấy phần tử giao diện HTML gán vào fl |
| 85 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 86 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 90 | `js` | Khởi tạo mảng dữ liệu CV |
| 93 | `js` | Định nghĩa hàm drawCurve để tái sử dụng |
| 94 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 95 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 96 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 97 | `js` | Khai báo biến hằng t |
| 100 | `js` | Khai báo biến hằng rd |
| 104 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 105 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 108 | `js` | Khởi tạo mảng dữ liệu RC |
| 109 | `js` | Khởi tạo mảng dữ liệu spot |
| 110 | `js` | Khai báo hàm dust bằng biến hằng |
| 121 | `js` | Khai báo biến thay đổi được cmpK |
| 122 | `js` | Định nghĩa hàm drawMars để tái sử dụng |
| 124 | `js` | Cập nhật thuộc tính của thẻ giao diện hoặc SVG |
| 125 | `js` | Cập nhật thuộc tính của thẻ giao diện hoặc SVG |
| 126 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 127 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 128 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 129 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 130 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 133 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 137 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 139 | `js` | Khai báo biến thay đổi được khoK |
| 140 | `js` | Định nghĩa hàm drawKho để tái sử dụng |
| 141 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 143 | `js` | Khai báo hàm st bằng biến hằng |
| 150 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 151 | `js` | Khai báo biến thay đổi được raf |
| 152 | `js` | Định nghĩa hàm tick để tái sử dụng |
| 153 | `js` | Khai báo biến thay đổi được s |
| 154 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 159 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 161 | `js` | Định nghĩa hàm mo để tái sử dụng |
| 162 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 166 | `js` | Khởi tạo mảng dữ liệu KEY |
| 167 | `js` | Khai báo hàm okS bằng biến hằng |
| 168 | `js` | Khai báo hàm clean bằng biến hằng |
| 169 | `js` | Khai báo hàm names bằng biến hằng |
| 170 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 174 | `js` | Khai báo hàm v bằng biến hằng |
| 175 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 178 | `js` | Khai báo hàm worst bằng biến hằng |
| 179 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 181 | `js` | Khai báo hàm act bằng biến hằng |
| 183 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 187 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 188 | `js` | Khai báo hàm hot bằng biến hằng |
| 189 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |

### `budgetsel-main/app/budgetsel/solver.js` (32 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 3 | `js` | Khai báo biến hằng n |
| 4 | `js` | Khai báo hàm A bằng biến hằng |
| 6 | `js` | Khai báo hàm need bằng biến hằng |
| 8 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 9 | `js` | Trả về đối tượng chứa các kết quả |
| 10 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 11 | `js` | Khai báo hàm total bằng biến hằng |
| 16 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 21 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 22 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 23 | `js` | Khai báo hàm add bằng biến hằng |
| 24 | `js` | Khai báo biến hằng ok |
| 25 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 26 | `js` | Thêm một phần tử mới vào cuối mảng |
| 27 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 28 | `js` | Trả về đối tượng chứa các kết quả |
| 32 | `js` | Khởi tạo mảng dữ liệu  |
| 34 | `js` | Khai báo hàm ord bằng biến hằng |
| 36 | `js` | Khai báo biến thay đổi được best |
| 37 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 40 | `js` | Khai báo hàm R bằng biến thay đổi được |
| 42 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 43 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 44 | `js` | Trả về kết quả của hàm |
| 50 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 51 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 52 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 53 | `js` | Khai báo biến hằng j |
| 54 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 56 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 57 | `js` | Trả về đối tượng chứa các kết quả |
| 58 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |

### `budgetsel-main/main.js` (44 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 3 | `js` | Khai báo biến |
| 6 | `js` | Khởi tạo đối tượng (nhóm thông tin) TRANG |
| 7 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 8 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 9 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 13 | `js` | Định nghĩa hàm mo để tái sử dụng |
| 15 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 16 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 19 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 20 | `js` | Khai báo biến hằng w |
| 21 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 25 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 26 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 28 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 29 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 31 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 33 | `js` | Trả về đối tượng chứa các kết quả |
| 35 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 37 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 42 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 44 | `js` | Trả về kết quả của hàm |
| 48 | `js` | Trả về kết quả của hàm |
| 50 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 54 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 55 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 61 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 63 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 66 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 67 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 68 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 70 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 71 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 74 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 78 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 79 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 80 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 81 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 82 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 84 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 85 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 88 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 89 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 90 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 91 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |

### `budgetsel-main/scripts/chup_huong_dan.py` (16 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 3 | `py` | Nạp thư viện Python phục vụ cho script |
| 44 | `py` | Thực hiện bước tiếp theo trong quy trình chụp ảnh |
| 50 | `py` | Thực hiện bước tiếp theo trong quy trình chụp ảnh |
| 52 | `py` | Thực hiện bước tiếp theo trong quy trình chụp ảnh |
| 62 | `py` | Định nghĩa lớp May |
| 73 | `py` | Gán giá trị cho biến |
| 75 | `py` | Vòng lặp duyệt lần lượt qua từng mục |
| 79 | `py` | Gán dữ liệu cho biến y0 |
| 80 | `py` | Gán dữ liệu cho biến y1 |
| 82 | `py` | Gán dữ liệu cho biến g |
| 83 | `py` | Thực hiện bước tiếp theo trong quy trình chụp ảnh |
| 84 | `py` | Thực hiện bước tiếp theo trong quy trình chụp ảnh |
| 85 | `py` | Gán giá trị cho biến |
| 86 | `py` | In kết quả tiến trình ra màn hình |
| 87 | `py` | Thực hiện bước tiếp theo trong quy trình chụp ảnh |
| 91 | `py` | Kiểm tra điều kiện thực thi |

### `budgetsel-main/scripts/vendor.mjs` (20 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 8 | `js` | Khai báo biến hằng UA |
| 10 | `js` | Định nghĩa hàm lay để tái sử dụng |
| 12 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 14 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 16 | `js` | Định nghĩa hàm phong để tái sử dụng |
| 17 | `js` | Khai báo biến hằng html |
| 19 | `js` | Khai báo biến thay đổi được css |
| 20 | `js` | Chờ tác vụ bất đồng bộ chạy xong rồi mới tiếp tục |
| 24 | `js` | Chờ tác vụ bất đồng bộ chạy xong rồi mới tiếp tục |
| 27 | `js` | Chờ tác vụ bất đồng bộ chạy xong rồi mới tiếp tục |
| 28 | `js` | In thông tin theo dõi ra bảng điều khiển |
| 32 | `js` | Khai báo biến hằng du |
| 34 | `js` | Xử lý chuỗi văn bản và lưu vào pm |
| 38 | `js` | In thông tin theo dõi ra bảng điều khiển |
| 39 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 43 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 45 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 48 | `js` | Thử chạy đoạn lệnh có thể phát sinh lỗi |
| 52 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 53 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |

### `budgetsel-main/app/budgetsel/index.html` (82 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 4 | `html` | Khai báo thông tin trang hoặc tài nguyên ngoài |
| 5 | `html` | Khai báo thông tin trang hoặc tài nguyên ngoài |
| 6 | `html` | Thẻ cấu trúc giao diện HTML |
| 14 | `css` | Quy định kích thước khung hiển thị |
| 16 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 21 | `css` | Căn chỉnh khoảng cách trong và ngoài phần tử |
| 22 | `css` | Thiết lập cách bố cục các phần tử |
| 24 | `css` | Quy định màu chữ hoặc màu nền |
| 28 | `css` | Quy định màu chữ hoặc màu nền |
| 31 | `css` | Quy định màu chữ hoặc màu nền |
| 36 | `html` | Khung vẽ đồ họa vector SVG |
| 40 | `css` | Quy định màu chữ hoặc màu nền |
| 41 | `css` | Thiết lập cách bố cục các phần tử |
| 43 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 44 | `css` | Quy định kích thước khung hiển thị |
| 45 | `css` | Căn chỉnh khoảng cách trong và ngoài phần tử |
| 46 | `css` | Quy định màu chữ hoặc màu nền |
| 49 | `css` | Căn chỉnh khoảng cách trong và ngoài phần tử |
| 51 | `css` | Quy định màu chữ hoặc màu nền |
| 52 | `css` | Quy định màu chữ hoặc màu nền |
| 53 | `css` | Quy định màu chữ hoặc màu nền |
| 54 | `css` | Quy định màu chữ hoặc màu nền |
| 59 | `css` | Căn chỉnh khoảng cách trong và ngoài phần tử |
| 61 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 62 | `css` | Căn chỉnh khoảng cách trong và ngoài phần tử |
| 64 | `css` | Quy định màu chữ hoặc màu nền |
| 65 | `css` | Quy định màu chữ hoặc màu nền |
| 66 | `css` | Thiết lập cách bố cục các phần tử |
| 68 | `css` | Quy định màu chữ hoặc màu nền |
| 69 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 70 | `css` | Quy định màu chữ hoặc màu nền |
| 74 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 78 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 84 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 92 | `css` | Quy định màu chữ hoặc màu nền |
| 93 | `css` | Quy định màu chữ hoặc màu nền |
| 95 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 97 | `css` | Quy định màu chữ hoặc màu nền |
| 98 | `css` | Quy định màu chữ hoặc màu nền |
| 101 | `css` | Quy định kích thước khung hiển thị |
| 112 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 117 | `css` | Quy định kích thước khung hiển thị |
| 118 | `css` | Quy định màu chữ hoặc màu nền |
| 120 | `css` | Quy định màu chữ hoặc màu nền |
| 121 | `css` | Quy định kích thước khung hiển thị |
| 127 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 135 | `css` | Quy định màu chữ hoặc màu nền |
| 138 | `css` | Quy định màu chữ hoặc màu nền |
| 139 | `css` | Quy định màu chữ hoặc màu nền |
| 140 | `css` | Quy định màu chữ hoặc màu nền |
| 141 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 157 | `css` | Quy định màu chữ hoặc màu nền |
| 158 | `css` | Quy định kích thước khung hiển thị |
| 159 | `css` | Quy định màu chữ hoặc màu nền |
| 161 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 173 | `css` | Quy định màu chữ hoặc màu nền |
| 176 | `css` | Thiết lập cách bố cục các phần tử |
| 189 | `css` | Quy định kích thước khung hiển thị |
| 191 | `css` | Quy định màu chữ hoặc màu nền |
| 193 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 194 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 197 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 204 | `css` | Quy định màu chữ hoặc màu nền |
| 207 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 209 | `css` | Quy định màu chữ hoặc màu nền |
| 212 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 220 | `html` | Thẻ cấu trúc giao diện HTML |
| 222 | `css` | Quy định màu chữ hoặc màu nền |
| 225 | `css` | Quy định kích thước khung hiển thị |
| 226 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 230 | `css` | Thiết lập cách bố cục các phần tử |
| 231 | `css` | Thiết lập cách bố cục các phần tử |
| 232 | `css` | Quy định màu chữ hoặc màu nền |
| 233 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 236 | `css` | Quy định màu chữ hoặc màu nền |
| 237 | `css` | Quy định màu chữ hoặc màu nền |
| 239 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 243 | `css` | Quy định màu chữ hoặc màu nền |
| 245 | `css` | Quy định màu chữ hoặc màu nền |
| 246 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 250 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 253 | `html` | Khung chứa để nhóm và bố cục phần tử |

### `budgetsel-main/app/vali/index.html` (255 dòng)

| Dòng | Loại | Comment đã thêm |
| :---: | :---: | :--- |
| 4 | `html` | Khai báo thông tin trang hoặc tài nguyên ngoài |
| 8 | `html` | Khai báo thông tin trang hoặc tài nguyên ngoài |
| 12 | `css` | Thuộc tính giao diện CSS |
| 13 | `css` | Thuộc tính giao diện CSS |
| 14 | `css` | Quy định kích thước khung hiển thị |
| 16 | `css` | Quy định màu chữ hoặc màu nền |
| 17 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 18 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 19 | `css` | Căn chỉnh khoảng cách trong và ngoài phần tử |
| 20 | `css` | Căn chỉnh khoảng cách trong và ngoài phần tử |
| 24 | `css` | Thuộc tính giao diện CSS |
| 27 | `css` | Thuộc tính giao diện CSS |
| 28 | `css` | Điều khiển độ mờ và hiệu ứng chuyển động |
| 35 | `css` | Thiết lập cách bố cục các phần tử |
| 37 | `css` | Quy định màu chữ hoặc màu nền |
| 38 | `css` | Quy định màu chữ hoặc màu nền |
| 39 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 40 | `css` | Thiết lập cách bố cục các phần tử |
| 41 | `css` | Thiết lập cách bố cục các phần tử |
| 42 | `css` | Thiết lập cách bố cục các phần tử |
| 43 | `css` | Quy định màu chữ hoặc màu nền |
| 44 | `css` | Quy định kích thước khung hiển thị |
| 46 | `css` | Quy định kích thước khung hiển thị |
| 48 | `css` | Thiết lập cách bố cục các phần tử |
| 49 | `css` | Quy định màu chữ hoặc màu nền |
| 50 | `css` | Quy định kích thước khung hiển thị |
| 51 | `css` | Thiết lập cách bố cục các phần tử |
| 52 | `css` | Thiết lập cách bố cục các phần tử |
| 53 | `css` | Quy định màu chữ hoặc màu nền |
| 56 | `css` | Thiết lập cách bố cục các phần tử |
| 59 | `css` | Quy định màu chữ hoặc màu nền |
| 63 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 64 | `css` | Quy định màu chữ hoặc màu nền |
| 66 | `css` | Căn chỉnh khoảng cách trong và ngoài phần tử |
| 70 | `css` | Quy định màu chữ hoặc màu nền |
| 73 | `html` | Thẻ cấu trúc giao diện HTML |
| 74 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 75 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 76 | `html` | Tiêu đề phân mục |
| 80 | `html` | Thẻ cấu trúc giao diện HTML |
| 81 | `html` | Thẻ cấu trúc giao diện HTML |
| 83 | `html` | Thẻ cấu trúc giao diện HTML |
| 86 | `html` | Nút bấm thao tác của người dùng |
| 89 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 92 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 94 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 101 | `css` | Quy định kích thước khung hiển thị |
| 103 | `css` | Quy định màu chữ hoặc màu nền |
| 104 | `css` | Quy định kích thước khung hiển thị |
| 105 | `css` | Quy định kích thước khung hiển thị |
| 106 | `css` | Quy định kích thước khung hiển thị |
| 108 | `css` | Thiết lập cách bố cục các phần tử |
| 113 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 114 | `html` | Tiêu đề phân mục |
| 117 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 123 | `css` | Thiết lập cách bố cục các phần tử |
| 125 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 126 | `css` | Thiết lập cách bố cục các phần tử |
| 127 | `css` | Thiết lập cách bố cục các phần tử |
| 128 | `css` | Thiết lập cách bố cục các phần tử |
| 130 | `css` | Quy định kích thước khung hiển thị |
| 131 | `css` | Thiết lập cách bố cục các phần tử |
| 135 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 137 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 139 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 150 | `css` | Thiết lập cách bố cục các phần tử |
| 151 | `css` | Quy định màu chữ hoặc màu nền |
| 152 | `css` | Quy định màu chữ hoặc màu nền |
| 153 | `css` | Quy định màu chữ hoặc màu nền |
| 156 | `css` | Thiết lập cách bố cục các phần tử |
| 159 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 167 | `css` | Quy định màu chữ hoặc màu nền |
| 168 | `css` | Thuộc tính giao diện CSS |
| 169 | `css` | Quy định kiểu chữ, cỡ chữ hoặc độ đậm |
| 175 | `css` | Quy định màu chữ hoặc màu nền |
| 188 | `css` | Thiết lập cách bố cục các phần tử |
| 191 | `css` | Thuộc tính giao diện CSS |
| 194 | `css` | Quy định kích thước khung hiển thị |
| 200 | `html` | Tiêu đề phân mục |
| 209 | `html` | Khung chứa để nhóm và bố cục phần tử |
| 215 | `css` | Quy định màu chữ hoặc màu nền |
| 216 | `css` | Quy định màu chữ hoặc màu nền |
| 221 | `html` | Tiêu đề phân mục |
| 223 | `html` | Ô nhập liệu hoặc danh sách chọn |
| 231 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 233 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 234 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 235 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 238 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 240 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 242 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 243 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 244 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 245 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 246 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 249 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 250 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 251 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 253 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 254 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 255 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 257 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 258 | `js` | Khai báo hàm fresh bằng biến hằng |
| 259 | `js` | Khai báo hàm byN bằng biến hằng |
| 261 | `js` | Khai báo biến hằng KEY |
| 263 | `js` | Khai báo hàm $ bằng biến hằng |
| 267 | `js` | Khởi tạo mảng dữ liệu hist |
| 268 | `js` | Định nghĩa hàm save để tái sử dụng |
| 272 | `js` | Định nghĩa hàm build để tái sử dụng |
| 274 | `js` | Khai báo hàm num bằng biến hằng |
| 278 | `js` | Khai báo hàm pair bằng biến hằng |
| 279 | `js` | Khai báo biến hằng dep |
| 280 | `js` | Khai báo hàm out bằng biến hằng |
| 281 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 284 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 286 | `js` | Khai báo hàm gof bằng biến hằng |
| 287 | `js` | Khai báo hàm part bằng biến hằng |
| 289 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 290 | `js` | Khai báo hàm wsOf bằng biến hằng |
| 291 | `js` | Khai báo hàm withRes bằng biến hằng |
| 292 | `js` | Khai báo hàm feasible bằng biến hằng |
| 293 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 295 | `js` | Trả về kết quả của hàm |
| 296 | `js` | Khai báo hàm val bằng biến hằng |
| 301 | `js` | Khai báo biến |
| 307 | `js` | Khai báo hàm lam bằng biến thay đổi được |
| 310 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 312 | `js` | Khai báo hàm lowG bằng biến hằng |
| 313 | `js` | Khai báo hàm ordC bằng biến hằng |
| 315 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 317 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 319 | `js` | Khai báo hàm ratio bằng biến hằng |
| 325 | `js` | Khai báo biến thay đổi được best |
| 328 | `js` | Định nghĩa hàm bnd để tái sử dụng |
| 329 | `js` | Khai báo biến thay đổi được best_ |
| 330 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 332 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 334 | `js` | Khai báo hàm canInc bằng biến hằng |
| 338 | `js` | Khai báo biến hằng root |
| 341 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 342 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 343 | `js` | Khai báo biến hằng j |
| 345 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 346 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 352 | `js` | Định nghĩa hàm greedy để tái sử dụng |
| 354 | `js` | Khai báo hàm closure bằng biến hằng |
| 361 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 363 | `js` | Khai báo biến hằng x0 |
| 364 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 366 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 367 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 368 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 370 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 372 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 375 | `js` | Định nghĩa hàm prep để tái sử dụng |
| 376 | `js` | Vòng lặp duyệt lần lượt qua từng phần tử |
| 377 | `js` | Trả về đối tượng chứa các kết quả |
| 378 | `js` | Khai báo hàm gcd bằng biến hằng |
| 379 | `js` | Định nghĩa hàm dp để tái sử dụng |
| 381 | `js` | Khai báo hàm dec bằng biến hằng |
| 382 | `js` | Khai báo hàm mul bằng biến hằng |
| 386 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 390 | `js` | Khai báo hàm items bằng biến hằng |
| 392 | `js` | Khai báo hàm vmax bằng biến hằng |
| 393 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 394 | `js` | Khai báo biến hằng mw |
| 395 | `js` | Duyệt qua từng phần tử trong mảng để xử lý |
| 396 | `js` | Khai báo biến thay đổi được q |
| 398 | `js` | Trả về đối tượng chứa các kết quả |
| 403 | `js` | Định nghĩa hàm pareto để tái sử dụng |
| 405 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 410 | `js` | Sắp xếp thứ tự các phần tử trong mảng |
| 411 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 412 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 414 | `js` | Nhánh xử lý ngược lại khi điều kiện không thỏa mãn |
| 415 | `js` | Vòng lặp chạy liên tục khi điều kiện còn đúng |
| 420 | `js` | Trả về đối tượng chứa các kết quả |
| 424 | `js` | Khởi tạo đối tượng (nhóm thông tin) R |
| 426 | `js` | Định nghĩa hàm renderTable để tái sử dụng |
| 437 | `js` | Cập nhật nội dung hiển thị lên giao diện |
| 439 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 440 | `js` | Định nghĩa hàm renderCons để tái sử dụng |
| 441 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 442 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 443 | `js` | Khai báo hàm li bằng biến hằng |
| 444 | `js` | Cập nhật nội dung hiển thị lên giao diện |
| 448 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 449 | `js` | Định nghĩa hàm gauge để tái sử dụng |
| 451 | `js` | Định nghĩa hàm renderHero để tái sử dụng |
| 452 | `js` | Cập nhật nội dung hiển thị lên giao diện |
| 453 | `js` | Khai báo biến hằng x |
| 459 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 460 | `js` | Nhánh xử lý ngược lại khi điều kiện không thỏa mãn |
| 461 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 462 | `js` | Khai báo hàm out bằng biến hằng |
| 464 | `js` | Khởi tạo mảng dữ liệu k |
| 465 | `js` | Khai báo biến hằng cert |
| 475 | `js` | Cập nhật nội dung hiển thị lên giao diện |
| 476 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 477 | `js` | Định nghĩa hàm renderScen để tái sử dụng |
| 478 | `js` | Khởi tạo mảng dữ liệu sols |
| 479 | `js` | Khai báo hàm vals bằng biến hằng |
| 481 | `js` | Khai báo biến hằng wN |
| 482 | `js` | Cập nhật nội dung hiển thị lên giao diện |
| 483 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 485 | `js` | Định nghĩa hàm svgSize để tái sử dụng |
| 489 | `js` | Khai báo hàm X bằng biến hằng |
| 497 | `js` | Cập nhật nội dung hiển thị lên giao diện |
| 499 | `js` | Khai báo biến |
| 502 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 508 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 509 | `js` | Cập nhật nội dung hiển thị lên giao diện |
| 510 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 511 | `js` | Định nghĩa hàm renderSensChips để tái sử dụng |
| 513 | `js` | Biến đổi từng phần tử trong mảng sang dạng mới |
| 514 | `js` | Khai báo hàm bad bằng biến hằng |
| 517 | `js` | Cập nhật nội dung hiển thị lên giao diện |
| 518 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 521 | `js` | Định nghĩa hàm solveAll để tái sử dụng |
| 524 | `js` | Khai báo biến thay đổi được br |
| 526 | `js` | Nhánh xử lý ngược lại khi điều kiện không thỏa mãn |
| 527 | `js` | Khai báo biến hằng d |
| 528 | `js` | Thêm một phần tử mới vào cuối mảng |
| 531 | `js` | Khai báo biến thay đổi được main |
| 532 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 536 | `js` | Nhánh xử lý ngược lại khi điều kiện không thỏa mãn |
| 538 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 539 | `js` | Khai báo biến hằng exp |
| 544 | `js` | Đóng khối lệnh / cấu trúc dữ liệu |
| 547 | `js` | Định nghĩa hàm full để tái sử dụng |
| 550 | `js` | Khai báo biến thay đổi được pre |
| 552 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 553 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 557 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 560 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 562 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 563 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 564 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 567 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 568 | `js` | Định nghĩa hàm undo để tái sử dụng |
| 570 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 572 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 580 | `js` | Khai báo hàm items bằng biến hằng |
| 581 | `js` | Khai báo hàm ids bằng biến hằng |
| 582 | `js` | Khai báo hàm pr bằng biến hằng |
| 585 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 586 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 587 | `js` | Khai báo biến hằng tc |
| 589 | `js` | Kiểm tra điều kiện trước khi chạy nhánh bên trong |
| 591 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 592 | `js` | Gắn bộ lắng nghe sự kiện thao tác của người dùng |
| 596 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 605 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 606 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
| 607 | `js` | Thực thi bước xử lý logic tiếp theo của hàm |
