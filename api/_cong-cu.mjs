// Công cụ của trợ lý BudgetSel. Tất cả chạy trong trình duyệt của người dùng (app/chat.js):
// máy chủ chỉ khai báo cho Claude, nhận lại lời gọi và chuyển về trình duyệt.
// Mã giới hạn: tien (nghìn đồng), kg, gio (giờ), lit; giới hạn riêng dùng mã ngắn không dấu.

const MA = { type: "string", minLength: 1, maxLength: 40, description: "tien | kg | gio | lit, hoặc mã riêng không dấu như nang_luong, gio_may" };
const TEN_MON = { type: "string", minLength: 1, maxLength: 120 };
const GIOI_HAN = {
  type: "array",
  maxItems: 8,
  items: {
    type: "object",
    properties: {
      ma: MA,
      ten: { type: "string", maxLength: 60, description: "Tên hiển thị, ví dụ Kinh phí, Giờ máy" },
      don_vi: { type: "string", maxLength: 20 },
      toi_da: { type: ["number", "null"], minimum: 0 },
      xoa: { type: "boolean" },
    },
    required: ["ma"],
    additionalProperties: false,
  },
};

export const TOOLS = [
  {
    name: "dat_gioi_han",
    description:
      "Đặt, sửa hoặc bỏ các giới hạn (tiền, khối lượng, thời gian, thể tích hay giới hạn riêng) và điểm sàn. " +
      "Gọi khi người dùng nói họ có bao nhiêu tiền, giờ, cân nặng, chỗ chứa…, hoặc muốn đổi hẳn một giới hạn. " +
      "Đơn vị cố định: tien tính bằng nghìn đồng (3 triệu = 3000), kg bằng kg, gio bằng giờ, lit bằng lít. " +
      "Giới hạn khác (năng lượng, giờ máy, chỗ kho…) thì đặt mã riêng, kèm ten và don_vi. " +
      "toi_da = null nghĩa là chưa biết mức tối đa, giới hạn đó tạm chưa tính. xoa = true để bỏ hẳn giới hạn. " +
      "diem_san: trừ một mức sàn khỏi điểm của mọi món, để không gom quá nhiều món nhỏ (mẫu câu lạc bộ dùng 5); mặc định 0.",
    input_schema: {
      type: "object",
      properties: {
        gioi_han: GIOI_HAN,
        diem_san: { type: "number" },
      },
      additionalProperties: false,
    },
  },
  {
    name: "ghi_mon",
    description:
      "Thêm mới hoặc sửa các món (lựa chọn) trong bảng. Gọi ngay khi người dùng kể ra những thứ họ đang cân nhắc, " +
      "kể cả khi còn thiếu số: điền những gì đã biết. Món trùng tên với món đã có thì chỉ các trường được gửi bị thay. " +
      "muc_can là điểm giá trị, cùng một thang cho mọi món (thường 1 đến 10; với nhập hàng có thể là lãi dự kiến, nghìn đồng). " +
      "chi_phi ghi lượng tiêu tốn theo mã giới hạn, cùng đơn vị với giới hạn đó, ví dụ {\"tien\": 450, \"kg\": 0.3}. " +
      "Nếu muc_can do bạn tự đoán thì đặt muc_can_uoc_doan = true. thay_het = true để thay cả danh sách cũ bằng danh sách mới. " +
      "Có thể đặt luôn giới hạn bằng trường gioi_han, như dat_gioi_han.",
    input_schema: {
      type: "object",
      properties: {
        mon: {
          type: "array",
          minItems: 1,
          maxItems: 200,
          items: {
            type: "object",
            properties: {
              ten: TEN_MON,
              muc_can: { type: "number" },
              muc_can_uoc_doan: { type: "boolean" },
              chi_phi: { type: "object", additionalProperties: { type: "number", minimum: 0 } },
              ghim: { type: "string", enum: ["bat_buoc", "loai", "tu_do"], description: "bat_buoc: phải chọn; loai: không chọn nhưng vẫn giữ trong bảng; tu_do: để máy quyết" },
            },
            required: ["ten"],
            additionalProperties: false,
          },
        },
        thay_het: { type: "boolean" },
        gioi_han: { ...GIOI_HAN, description: "Không bắt buộc: đặt luôn các giới hạn trong cùng lời gọi, như dat_gioi_han" },
      },
      required: ["mon"],
      additionalProperties: false,
    },
  },
  {
    name: "xoa_mon",
    description: "Xóa hẳn các món khỏi bảng theo tên. Chỉ gọi khi người dùng muốn xóa khỏi danh sách; nếu họ chỉ không muốn chọn món đó thì dùng ghi_mon với ghim = loai.",
    input_schema: {
      type: "object",
      properties: { ten: { type: "array", minItems: 1, maxItems: 200, items: TEN_MON } },
      required: ["ten"],
      additionalProperties: false,
    },
  },
  {
    name: "dat_rang_buoc",
    description:
      "Thêm hoặc bỏ ràng buộc logic giữa hai món đã có trong bảng. can_co: chọn a thì phải chọn b (laptop cần sạc). " +
      "trung_nhau: a và b không được chọn cùng lúc (hai chiếc áo khoác chỉ mang một). bo = true để bỏ ràng buộc đó.",
    input_schema: {
      type: "object",
      properties: {
        rang_buoc: {
          type: "array",
          minItems: 1,
          maxItems: 50,
          items: {
            type: "object",
            properties: { loai: { type: "string", enum: ["can_co", "trung_nhau"] }, a: TEN_MON, b: TEN_MON, bo: { type: "boolean" } },
            required: ["loai", "a", "b"],
            additionalProperties: false,
          },
        },
      },
      required: ["rang_buoc"],
      additionalProperties: false,
    },
  },
  {
    name: "giai",
    description:
      "Chạy bộ giải nhánh cận chính xác của BudgetSel trên bảng hiện tại. Người dùng thấy thẻ kết quả đầy đủ; bạn nhận lại phương án, " +
      "tổng điểm, mức dùng từng giới hạn, có chứng nhận tối ưu hay chưa và lý do cho từng món. " +
      "Gọi mỗi khi bảng đã có món và ít nhất một giới hạn có mức tối đa, sau mọi thay đổi mà người dùng muốn thấy kết quả. " +
      "Không bao giờ tự nhẩm phương án tối ưu thay cho công cụ này.",
    input_schema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "thu_neu",
    description:
      "Thử giả định mà không đổi bảng: đổi mức tối đa của giới hạn, hoặc ghim, bỏ ghim một số món. Người dùng thấy thẻ so sánh; " +
      "bạn nhận lại tổng mới, món thêm, món bớt cho từng phương án. Gọi khi người dùng hỏi \"nếu…\", \"giả sử…\", \"có thêm… thì sao\", " +
      "hoặc để gợi ý nên nới giới hạn nào. Gửi tối đa 6 phương án để so sánh cùng lúc.",
    input_schema: {
      type: "object",
      properties: {
        phuong_an: {
          type: "array",
          minItems: 1,
          maxItems: 6,
          items: {
            type: "object",
            properties: {
              ten: { type: "string", maxLength: 60, description: "Nhãn ngắn, ví dụ +500 nghìn" },
              gioi_han: {
                type: "array",
                maxItems: 8,
                items: { type: "object", properties: { ma: MA, toi_da: { type: "number", minimum: 0 } }, required: ["ma", "toi_da"], additionalProperties: false },
              },
              ghim: {
                type: "array",
                maxItems: 50,
                items: { type: "object", properties: { ten: TEN_MON, ghim: { type: "string", enum: ["bat_buoc", "loai", "tu_do"] } }, required: ["ten", "ghim"], additionalProperties: false },
              },
            },
            additionalProperties: false,
          },
        },
      },
      required: ["phuong_an"],
      additionalProperties: false,
    },
  },
  {
    name: "xem_bang",
    description: "Đọc toàn bộ bảng hiện tại: giới hạn, điểm sàn, các món, ghim và ràng buộc. Gọi khi cần chắc chắn về dữ liệu trước khi trả lời.",
    input_schema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "lam_moi_bang",
    description: "Xóa trắng bảng để bắt đầu một bài toán mới. Chỉ gọi khi người dùng rõ ràng muốn bắt đầu lại hoặc chuyển sang bài toán khác hẳn; người dùng vẫn bấm Hoàn tác được.",
    input_schema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "nap_vi_du",
    description:
      "Nạp một bộ dữ liệu mẫu từ câu chuyện của BudgetSel vào bảng (thay bảng hiện tại, người dùng vẫn Hoàn tác được). " +
      "vali: vali 7 kg của Minh trong phim, 14 món. vali5: ví dụ 5 món trong phim, dùng để giải thích nhánh cận. " +
      "nhap_hang: cô Lan có 10 triệu và kho 20 ngăn. clb: câu lạc bộ, 16 dự án, kinh phí 12 triệu, 90 giờ máy, 480 giờ công, điểm sàn 5 (bài toán gốc của đề). " +
      "mua_sam: mua sắm với 3 triệu. tuan: việc trong tuần, 24 giờ và 22 điểm năng lượng. " +
      "Gọi khi người dùng muốn xem ví dụ, hỏi về phim hay câu chuyện, hoặc muốn thử mà chưa có dữ liệu.",
    input_schema: {
      type: "object",
      properties: { mau: { type: "string", enum: ["vali", "vali5", "nhap_hang", "clb", "mua_sam", "tuan"] } },
      required: ["mau"],
      additionalProperties: false,
    },
  },
];

export const TOOL_NAMES = new Set(TOOLS.map(t => t.name));

// Cho Groq (định dạng OpenAI): mô tả ngắn để vừa giới hạn token mỗi phút của gói miễn phí.
const NGAN = {
  dat_gioi_han: "Đặt, sửa hoặc bỏ giới hạn (tien nghìn đồng, kg, gio, lit, hoặc mã riêng kèm ten, don_vi) và điểm sàn. toi_da null = chưa biết.",
  ghi_mon: "Thêm hoặc sửa món theo tên: muc_can (điểm), chi_phi theo mã giới hạn, ghim. Có thể đặt luôn gioi_han. thay_het = thay cả danh sách.",
  xoa_mon: "Xóa hẳn món khỏi bảng. Nếu chỉ không muốn chọn thì dùng ghi_mon với ghim = loai.",
  dat_rang_buoc: "Luật giữa hai món: can_co (chọn a thì phải có b), trung_nhau (a và b không cùng chọn). bo = true để bỏ luật.",
  giai: "Chạy bộ giải nhánh cận trên bảng hiện tại; trả về món chọn, tổng điểm, mức dùng, chứng nhận tối ưu, lý do từng món.",
  thu_neu: "Thử giả định mà không đổi bảng (đổi mức tối đa, ghim món), tối đa 6 phương án; trả về tổng mới, món thêm, món bớt.",
  xem_bang: "Đọc toàn bộ bảng hiện tại.",
  lam_moi_bang: "Xóa trắng bảng để bắt đầu bài toán mới.",
  nap_vi_du: "Nạp dữ liệu mẫu: vali (14 món, 7 kg), vali5 (ví dụ 5 món trong phim), nhap_hang, clb (16 dự án), mua_sam, tuan.",
};
export const TOOLS_GROQ = TOOLS.map(t => ({ type: "function", function: { name: t.name, description: NGAN[t.name], parameters: t.input_schema } }));
