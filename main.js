// Bản máy tính (Windows, macOS) cho hai ứng dụng web:
// "Chọn gì, bỏ gì" (cửa sổ chính) và bản thử "Vali 7 kg" (so sánh thuật toán, Pareto, kịch bản).
const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("node:path");

const TRANG = {
  chon: { tep: path.join(__dirname, "app", "chon-gi", "index.html"), nen: "#103e47" },
  vali: { tep: path.join(__dirname, "app", "vali", "index.html"), nen: "#ffffff" },
};
const cuaSo = {};
const laMac = process.platform === "darwin";

function mo(ten) {
  const cu = cuaSo[ten];
  if (cu && !cu.isDestroyed()) {
    if (cu.isMinimized()) cu.restore();
    cu.focus();
    return cu;
  }
  const w = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 760,
    minHeight: 560,
    show: false,
    backgroundColor: TRANG[ten].nen,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false },
  });
  w.once("ready-to-show", () => w.show());
  // Liên kết ra ngoài mở bằng trình duyệt, không mở trong app.
  w.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  w.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith("file:")) {
      e.preventDefault();
      if (/^https?:/i.test(url)) shell.openExternal(url);
    }
  });
  w.on("closed", () => delete cuaSo[ten]);
  w.loadFile(TRANG[ten].tep);
  cuaSo[ten] = w;
  return w;
}

function menu() {
  return Menu.buildFromTemplate([
    ...(laMac ? [{ role: "appMenu" }] : []),
    {
      label: "Ứng dụng",
      submenu: [
        { label: "Chọn gì, bỏ gì", accelerator: "CmdOrCtrl+1", click: () => mo("chon") },
        { label: "Vali 7 kg: so sánh thuật toán, Pareto, kịch bản", accelerator: "CmdOrCtrl+2", click: () => mo("vali") },
        { type: "separator" },
        laMac ? { role: "close", label: "Đóng cửa sổ" } : { role: "quit", label: "Thoát" },
      ],
    },
    { role: "editMenu", label: "Sửa" },
    {
      label: "Xem",
      submenu: [
        { role: "reload", label: "Tải lại" },
        { type: "separator" },
        { role: "resetZoom", label: "Cỡ gốc" },
        { role: "zoomIn", label: "Phóng to" },
        { role: "zoomOut", label: "Thu nhỏ" },
        { type: "separator" },
        { role: "togglefullscreen", label: "Toàn màn hình" },
        { role: "toggleDevTools", label: "Công cụ nhà phát triển" },
      ],
    },
    { role: "windowMenu", label: "Cửa sổ" },
  ]);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => mo("chon"));
  app.whenReady().then(() => {
    Menu.setApplicationMenu(menu());
    mo("chon");
    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) mo("chon");
    });
  });
  app.on("window-all-closed", () => {
    if (!laMac) app.quit();
  });
}
