/* Khi chạy ngoài Claude (app máy tính hoặc trình duyệt thường), nút xuất Excel/PDF
   dùng cách tải tệp thông thường: app máy tính sẽ hỏi chỗ lưu. */
if (!window.claude) {
  window.claude = {
    use: async (ten) => ten === "downloads" ? {
      save: async ({ filename, data }) => {
        const b = data instanceof Blob ? data : new Blob([data]);
        const u = URL.createObjectURL(b), a = document.createElement("a");
        a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(u), 60000);
      }
    } : undefined
  };
}
