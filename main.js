// Bản máy tính (Windows, macOS) cho hai ứng dụng web: (da ra soat)
// "BudgetSel" (cửa sổ chính) và bản thử "Vali 7 kg" (so sánh thuật toán, Pareto, kịch bản). (da ra soat)
const { app, BrowserWindow, Menu, shell } = require("electron"); // Khai báo biến
const path = require("node:path");

const TRANG = { // Khởi tạo đối tượng (nhóm thông tin) TRANG
  chon: { tep: path.join(__dirname, "app", "budgetsel", "index.html"), nen: "#103e47" }, // Thực thi bước xử lý logic tiếp theo của hàm
  vali: { tep: path.join(__dirname, "app", "vali", "index.html"), nen: "#ffffff" }, // Thực thi bước xử lý logic tiếp theo của hàm
}; // Thực thi bước xử lý logic tiếp theo của hàm
const cuaSo = {};
const laMac = process.platform === "darwin";

function mo(ten) { // Định nghĩa hàm mo để tái sử dụng
  const cu = cuaSo[ten];
  if (cu && !cu.isDestroyed()) { // Kiểm tra điều kiện trước khi chạy nhánh bên trong
    if (cu.isMinimized()) cu.restore(); // Kiểm tra điều kiện trước khi chạy nhánh bên trong
    cu.focus();
    return cu;
  } // Đóng khối lệnh / cấu trúc dữ liệu
  const w = new BrowserWindow({ // Khai báo biến hằng w
    width: 1280, // Thực thi bước xử lý logic tiếp theo của hàm
    height: 860,
    minWidth: 760,
    minHeight: 560,
    show: false, // Thực thi bước xử lý logic tiếp theo của hàm
    backgroundColor: TRANG[ten].nen, // Thực thi bước xử lý logic tiếp theo của hàm
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false },
  }); // Đóng khối lệnh / cấu trúc dữ liệu
  w.once("ready-to-show", () => w.show()); // Thực thi bước xử lý logic tiếp theo của hàm
  // Liên kết ra ngoài mở bằng trình duyệt, không mở trong app. (da ra soat)
  w.webContents.setWindowOpenHandler(({ url }) => { // Thực thi bước xử lý logic tiếp theo của hàm
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: "deny" }; // Trả về đối tượng chứa các kết quả
  });
  w.webContents.on("will-navigate", (e, url) => { // Thực thi bước xử lý logic tiếp theo của hàm
    if (!url.startsWith("file:")) {
      e.preventDefault(); // Thực thi bước xử lý logic tiếp theo của hàm
      if (/^https?:/i.test(url)) shell.openExternal(url);
    }
  });
  w.on("closed", () => delete cuaSo[ten]);
  w.loadFile(TRANG[ten].tep); // Thực thi bước xử lý logic tiếp theo của hàm
  cuaSo[ten] = w;
  return w; // Trả về kết quả của hàm
}

function menu() {
  return Menu.buildFromTemplate([ // Trả về kết quả của hàm
    ...(laMac ? [{ role: "appMenu" }] : []),
    { // Thực thi bước xử lý logic tiếp theo của hàm
      label: "Ứng dụng",
      submenu: [
        { label: "BudgetSel", accelerator: "CmdOrCtrl+1", click: () => mo("chon") },
        { label: "Vali 7 kg: so sánh thuật toán, Pareto, kịch bản", accelerator: "CmdOrCtrl+2", click: () => mo("vali") }, // Thực thi bước xử lý logic tiếp theo của hàm
        { type: "separator" }, // Thực thi bước xử lý logic tiếp theo của hàm
        laMac ? { role: "close", label: "Đóng cửa sổ" } : { role: "quit", label: "Thoát" },
      ],
    },
    { role: "editMenu", label: "Sửa" },
    {
      label: "Xem", // Thực thi bước xử lý logic tiếp theo của hàm
      submenu: [
        { role: "reload", label: "Tải lại" }, // Thực thi bước xử lý logic tiếp theo của hàm
        { type: "separator" },
        { role: "resetZoom", label: "Cỡ gốc" },
        { role: "zoomIn", label: "Phóng to" }, // Thực thi bước xử lý logic tiếp theo của hàm
        { role: "zoomOut", label: "Thu nhỏ" }, // Thực thi bước xử lý logic tiếp theo của hàm
        { type: "separator" }, // Thực thi bước xử lý logic tiếp theo của hàm
        { role: "togglefullscreen", label: "Toàn màn hình" },
        { role: "toggleDevTools", label: "Công cụ nhà phát triển" }, // Thực thi bước xử lý logic tiếp theo của hàm
      ], // Thực thi bước xử lý logic tiếp theo của hàm
    },
    { role: "windowMenu", label: "Cửa sổ" },
  ]); // Đóng khối lệnh / cấu trúc dữ liệu
}

if (!app.requestSingleInstanceLock()) {
  app.quit(); // Thực thi bước xử lý logic tiếp theo của hàm
} else { // Thực thi bước xử lý logic tiếp theo của hàm
  app.on("second-instance", () => mo("chon")); // Thực thi bước xử lý logic tiếp theo của hàm
  app.whenReady().then(() => { // Thực thi bước xử lý logic tiếp theo của hàm
    Menu.setApplicationMenu(menu()); // Thực thi bước xử lý logic tiếp theo của hàm
    mo("chon");
    app.on("activate", () => { // Thực thi bước xử lý logic tiếp theo của hàm
      if (BrowserWindow.getAllWindows().length === 0) mo("chon"); // Kiểm tra điều kiện trước khi chạy nhánh bên trong
    });
  });
  app.on("window-all-closed", () => { // Thực thi bước xử lý logic tiếp theo của hàm
    if (!laMac) app.quit(); // Kiểm tra điều kiện trước khi chạy nhánh bên trong
  }); // Đóng khối lệnh / cấu trúc dữ liệu
} // Đóng khối lệnh / cấu trúc dữ liệu
