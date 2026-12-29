/* BudgetSel, khung chat: đọc tin nhắn tiếng Việt thành giới hạn, danh sách, ghim, ràng buộc và lệnh.
   Không dùng AI và không gửi đi đâu: chỉ là quy tắc đọc số, đơn vị và từ khóa, chạy ngay trong trình duyệt.
   Trạng thái St = {res:[{k,n,u,b}], rows:[{ten,v,vg,a:{k:số},ghim,can:[tên],trung:[tên]}], val}
   Đơn vị gốc: tiền tính bằng nghìn đồng, khối lượng kg, thời gian giờ, thể tích lít. */
(function (G) {
"use strict";
const KIND = { tien: { n: "Tiền", u: "nghìn đ" }, kg: { n: "Khối lượng", u: "kg" }, gio: { n: "Thời gian", u: "giờ" }, lit: { n: "Thể tích", u: "lít" } };
const UNIT = { trieu: ["tien", 1e3], tr: ["tien", 1e3], cu: ["tien", 1e3], ty: ["tien", 1e6], nghin: ["tien", 1], ngan: ["tien", 1], k: ["tien", 1], dong: ["tien", 1e-3], vnd: ["tien", 1e-3], d: ["tien", 1e-3],
  kg: ["kg", 1], kilo: ["kg", 1], ki: ["kg", 1], can: ["kg", 1], gram: ["kg", 1e-3], gam: ["kg", 1e-3], g: ["kg", 1e-3],
  gio: ["gio", 1], tieng: ["gio", 1], h: ["gio", 1], phut: ["gio", 1 / 60], ml: ["lit", 1e-3], lit: ["lit", 1], l: ["lit", 1] };
const MAXROWS = 200, MAXRES = 8;

/* bỏ dấu từng ký tự, giữ nguyên độ dài để cắt tên từ câu gốc */
const flat1 = c => { const k = c.charCodeAt(0); if (k >= 0xd800 && k <= 0xdfff) return " "; let b = c.normalize("NFD")[0] || " "; if (b === "đ" || b === "Đ") b = "d"; b = b.toLowerCase(); return b.length === 1 ? b : "?"; };
function norm(s) { s = String(s ?? "").normalize("NFC").replace(/[\u00a0\u2007\u202f\t]/g, " "); let f = ""; for (let i = 0; i < s.length; i++) f += flat1(s[i]); return [s, f]; }
const plain = s => norm(s)[1].replace(/\s+/g, " ").trim();
const cap = s => s ? s[0].toLocaleUpperCase("vi") + s.slice(1) : s;

/* số kiểu Việt: 1.200.000 là một triệu hai; 2,5 là hai phẩy năm. Dấu phẩy nhóm ba số là phần nghìn với tiền, phần thập phân với kg, giờ */
function num(s, k) {
  s = String(s).replace(/\s/g, "");
  if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(s)) return +s.replace(/\./g, "");
  if (/^[1-9]\d{0,2}(,\d{3})+$/.test(s)) return k && k !== "tien" && s.split(",").length === 2 ? +s.replace(",", ".") : +s.replace(/,/g, "");
  if (s.includes(".") && s.includes(",")) s = s.lastIndexOf(",") > s.lastIndexOf(".") ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  else s = s.replace(",", ".");
  return /^\d*\.?\d+$/.test(s) ? +s : NaN;
}

/* tìm các lượng: 450k, 1,5tr, 2tr5, 1.200.000đ, 7 kg, 500g, 3 giờ, 1h30, 2 tiếng rưỡi, 35 lít, và số trơn */
const QRE = /(?<![a-z\d.,])(\d+(?:[.,]\d+)*)(\s*)(trieu|tr|ty|cu|nghin|ngan|kg|kilo|ki|k|dong|vnd|d|can|gram|gam|g|gio|tieng|h|phut|ml|lit|l)?(?![a-z])/g;
function scan(O, F) {
  const T = []; let m; QRE.lastIndex = 0;
  while ((m = QRE.exec(F))) {
    let u = m[3] || "", end = m.index + m[0].length;
    const uo = O.slice(end - u.length, end);
    /* "cân" mới là kg, "cần" là mức cần; chữ đơn vị một ký tự viết hoa (3D, 4K, 5G) là một phần của tên */
    if ((u === "can" && uo.toLowerCase() !== "cân") || (u.length === 1 && uo !== uo.toLowerCase())) u = "";
    if (!u) end = m.index + m[1].length;
    const [k, f] = u ? UNIT[u] : [null, 1];
    let v = num(m[1], k); if (!Number.isFinite(v)) continue; v *= f;
    const rest = F.slice(end); let t;
    if (k === "tien" && f >= 1e3 && (t = /^(\d{1,3})(?![\d.,a-z])/.exec(rest))) { v += +("0." + t[1]) * f; end += t[0].length; }
    else if (k === "gio" && f === 1 && (t = /^(\d{1,2})(?:\s*(?:p|phut))?(?![\d.,a-z])/.exec(rest))) { v += t[1] / 60; end += t[0].length; }
    if (k && (t = /^\s*ruoi(?![a-z])/.exec(F.slice(end)))) { v += f * 0.5; end += t[0].length; }
    T.push({ i: m.index, e: end, v, k, raw: m[1] });
    QRE.lastIndex = Math.max(QRE.lastIndex, end);
  }
  /* 2 triệu 500 nghìn, 1 tiếng 30 phút */
  for (let j = T.length - 1; j > 0; j--) { const a = T[j - 1], b = T[j]; if (a.k && a.k === b.k && b.v < a.v && /^\s*(va\s+)?$/.test(F.slice(a.e, b.i))) { a.v += b.v; a.e = b.e; T.splice(j, 1); } }
  return T;
}

const VKEY = /(?:^|[^a-z])(?:muc can|muc do can|can|diem|do quan trong|quan trong|muc uu tien|uu tien|muc do|gia tri|loi ich|thich|danh gia|muc)\s*(?:la|:|=|-)?\s*\(?\s*$/;
const VMONEY = /(?:^|[^a-z])(?:lai du kien|lai|loi nhuan|loi ich|gia tri|thu ve|thu duoc)\s*(?:du kien|uoc tinh|khoang|tam)?\s*(?:la|:|=|-)?\s*$/;
const AFTERV = /^\s*(?:diem|\/\s*10|tren 10)(?![a-z])/;
const NAMEWORD = /^\s+(?!(?:can|muc|diem|quan|uu|bat|phai|nhat|chac|khong|lai|loi|gia|va|voi|hoac|con|thi|nhung|la|nang|mat|ton|tam|khoang|gom|moi|tong|cho|de)(?![a-z]))[a-z]/;
const PIN1 = /(?<![a-z])(?:la\s+)?(?:bat buoc|phai co|khong the thieu|nhat dinh phai co|nhat dinh|chac chan)(?![a-z])/;
const PIN0 = /(?<![a-z])(?:khong mua|khong lay|khong mang|khong chon|loai bo|loai)(?![a-z])/;
const LIMKW = /(?<![a-z])(ngan sach|budget|toi da|gioi han|khong qua|khong vuot qua|khong vuot|chi co|duoc phep|suc chua|suc cho|hanh ly xach tay|hanh ly|xach tay|tong von|von|kinh phi|quy|thoi gian ranh|thoi gian|ranh|moi tuan|trong tuan|tuan nay|hom nay|toi co|minh co|em co|tui co|tao co|bon minh co|chung toi co|nha minh co|co tong|tong cong|con lai|tong)(?![a-z])/g;
const LIMKIND = [[/ngan sach|budget|von|kinh phi|quy/, "tien"], [/hanh ly|xach tay|can nang|khoi luong/, "kg"], [/thoi gian|ranh|tuan|hom nay/, "gio"], [/suc chua|the tich/, "lit"]];
const DIMWORD = /^(?:tien|so tien|ngan sach|budget|von|kinh phi|quy|can nang|khoi luong|thoi gian|gio|the tich|suc chua|hanh ly|xach tay|tong|tong cong|co|toi co|ca|tat ca)$/;
const RELV = /^\s*(tang them|tang|them|cong them|cong|nhieu hon|giam bot|giam|bot|tru|it hon|bot di)(?![a-z])/;

/* cắt từ đệm đầu, cuối khỏi tên; làm trên bản không dấu rồi cắt cùng độ dài trên bản gốc */
function trimName(o, f) {
  const cut = (re, end) => { const m = re.exec(re.unicode ? o : f); if (!m || !m[0]) return false; if (end) { o = o.slice(0, m.index); f = f.slice(0, m.index); } else { o = o.slice(m[0].length); f = f.slice(m[0].length); } return true; };
  const t0 = () => { const a = o.length - o.trimStart().length; o = o.trim(); f = f.slice(a, a + o.length); };
  for (let k = 0; k < 6; k++) {
    t0(); let hit = false;
    hit = cut(/^(?:[-+*•·>–—:,.;)(\]]+|\d+[.)]\s+)\s*/) || hit;
    hit = cut(/^(?:và|với|còn|thêm nữa|rồi|cũng|cùng|ngoài ra|sau đó|tiếp theo|tiếp)\s+/iu) || hit;
    hit = cut(/^(?:tôi|mình|em|anh|chị|tao|tui|bạn|nhà|chúng tôi|chúng mình|bọn mình|chúng em|tụi mình)\s+/iu) || hit;
    hit = cut(/^(?:đang|vẫn|cũng|sẽ|thì|hiện|có thể|hiện đang)\s+/iu) || hit;
    hit = cut(/^(?:muon|can|dinh|tinh|du dinh|phai|nen|thich)\s+(?=(?:mua|mang|nhap|chon|them|lay|dat|sam|dem|co|xem)\s)/) || hit;
    hit = cut(/^(?:mua|mang|nhập|chọn|thêm|lấy|đặt|sắm|đem|có thêm|có)\s+(?=\S)/iu) || hit;
    hit = cut(/^(?:các|những)\s+/iu) || hit;
    hit = cut(/^(?:một|1)\s+(?:cái|chiếc|đôi|bộ)\s+/iu) || hit;
    hit = cut(/^(?:món|thứ)\s+(?=\S)/iu) || hit;
    hit = cut(/(?:\s+(?:giá|nặng|mất|tốn|hết|khoảng|tầm|có|chừng|là|x|thì|cũng|chỉ|chi phí|cân nặng|tổng|mỗi cái|mỗi món|dự kiến|ước tính|=|:|-|–))+\s*$/iu, 1) || hit;
    hit = cut(/[\s,.:;=+*/(–—-]+$/, 1) || hit;
    if (!hit) break;
  }
  t0();
  o = o.replace(/\(\s*\)/g, "").replace(/\s{2,}/g, " ").trim();
  if ((o.match(/\(/g) || []).length > (o.match(/\)/g) || []).length) o = o.replace(/\s*\($/, "");
  return o;
}

/* một đoạn câu: món, giới hạn, hay chỉ có số */
function seg(text) {
  const [O, F] = norm(text), T = scan(O, F), kill = [], S = { o: O, costs: {}, bare: [], val: null, pin: 0, lim: [], rel: 0, kw: null, notes: [] };
  const mark = (a, b) => kill.push([a, b]);
  T.forEach((t, x) => {
    const pre = F.slice(Math.max(x ? T[x - 1].e : 0, t.i - 30), t.i), after = F.slice(t.e);
    let m;
    if (!t.k) {
      if ((m = VKEY.exec(pre)) && t.v <= 100) { S.val = t.v; mark(t.i - (pre.length - m.index) + (m[0][0].match(/[a-z]/) ? 0 : 1), t.e); const a = AFTERV.exec(after) || /^\s*\)/.exec(after); if (a) mark(t.e, t.e + a[0].length); return; }
      if ((m = AFTERV.exec(after))) { S.val = t.v; mark(t.i, t.e + m[0].length); return; }
      if (/[a-z]/.test(F[t.e] || "") || NAMEWORD.test(after) || /[a-z]$/.test(pre) && !/\s$/.test(pre)) { t.name = 1; return; }
    } else if (t.k === "tien" && (m = VMONEY.exec(pre))) { S.val = t.v; mark(t.i - (pre.length - m.index) + (m[0][0].match(/[a-z]/) ? 0 : 1), t.e); return; }
    mark(t.i, t.e);
    if (t.k) { if (S.costs[t.k] === undefined) S.costs[t.k] = t.v; else S.notes.push("trung"); }
    else S.bare.push(t.v);
  });
  let m;
  if ((m = PIN1.exec(F))) { S.pin = 1; mark(m.index, m.index + m[0].length); }
  else if ((m = PIN0.exec(F))) { S.pin = -1; mark(m.index, m.index + m[0].length); }
  if ((m = RELV.exec(F))) { S.rel = /giam|bot|tru|it hon/.test(m[1]) ? -1 : 1; }
  LIMKW.lastIndex = 0; const kws = [];
  while ((m = LIMKW.exec(F))) kws.push(m);
  if (kws.length) S.kw = kws.map(z => z[1]).join(" ");
  /* tên: phần còn lại sau khi xóa lượng và từ khóa */
  const o = O.split(""), f = F.split("");
  kill.forEach(([a, b]) => { for (let i = a; i < b; i++) { o[i] = " "; f[i] = " "; } });
  let name = trimName(o.join(""), f.join(""));
  const pn = plain(name);
  /* "cần có Y", "đi kèm Y" trong một dòng món */
  const dm = /\s(?:can co|di kem voi|di kem|kem theo|phu thuoc vao|phu thuoc)\s+(.+)$/.exec(" " + pn);
  if (dm && name) { const cut = norm(name)[1].lastIndexOf(dm[0].trim().split(" ")[0]); if (cut > 0) { S.dep = trimName(...norm(name.slice(cut).replace(/^\S+\s+(\S+\s+)?/, m => /^(co|voi|vao) $/.test(plain(m.split(/\s+/)[1] || "") + " ") ? "" : m))); } }
  if (S.dep) { const k = norm(name)[1].search(/\s(?:can co|di kem|kem theo|phu thuoc)(?![a-z])/); if (k > 0) name = trimName(...norm(name.slice(0, k))); S.dep = trimName(...norm(S.dep)); }
  S.name = name;
  const hasQ = Object.keys(S.costs).length + S.bare.length > 0;
  const nameIsDim = !name || DIMWORD.test(plain(name)) || (S.kw && !plain(name).replace(new RegExp(S.kw.split(" ").join("|"), "g"), "").replace(/\b(cua|la|co|chi|toi|minh|em|tui|tao|tong|cong|duoc|trong|moi|cho|nay|khoang|tam|ca|cac|hang|chuyen|di|va|ranh|thi|de)\b/g, "").trim());
  if (hasQ && S.val === null && !S.pin && nameIsDim && (S.kw || !name || S.rel)) S.type = "lim";
  else if (!name && !hasQ && S.val === null && !S.pin) S.type = "rong";
  else if (!name) S.type = "so";
  else if (!hasQ && S.val === null) S.type = "ten";
  else S.type = "mon";
  if (S.type === "lim") {
    let kk = null; for (const [re, k] of LIMKIND) if (S.kw && re.test(S.kw)) { kk = k; break; }
    for (const k in S.costs) S.lim.push({ k, v: S.costs[k] });
    S.bare.forEach(v => S.lim.push({ k: kk, v, bare: 1 }));
  }
  return S;
}

/* tách tin nhắn thành đoạn: xuống dòng, chấm câu, chấm phẩy, dấu phẩy không nằm giữa hai chữ số, "và" khi hai bên đều có số */
function pieces(text) {
  const out = [];
  String(text).normalize("NFC").split(/\r?\n/).forEach(line => {
    line.split(/;|:(?!\d)|[!?]+(?=\s|$)|\.(?=\s+[^\d\s])|\.\s*$/).forEach(sen => {
      if (!sen.trim()) return;
      let parts = sen.split(/,(?!\d)|(?<!\d),|，/);
      const res = [];
      parts.forEach(p => {
        /* "tai nghe 450k và chuột 250k" */
        const [O, F] = norm(p), cuts = []; let m; const re = /\s(?:va|voi|cung|\+|&)\s/g;
        while ((m = re.exec(F))) { const L = F.slice(cuts.length ? cuts[cuts.length - 1] : 0, m.index), R = F.slice(m.index + m[0].length); if (scan(...norm(L)).some(t => t.k) && scan(...norm(R)).some(t => t.k) && !/^\s*(?:\d|nghin|ngan|trieu)/.test(R)) cuts.push(m.index + m[0].length); }
        let a = 0; cuts.forEach(c => { res.push(O.slice(a, c).replace(/\s(?:và|với|cùng|\+|&)\s*$/i, "")); a = c; }); res.push(O.slice(a));
      });
      /* phần chỉ có số đi theo phần trước: "Tai nghe, 450k, 8" hay "Ngân sách 3 triệu, 10 giờ" */
      const segs = [];
      res.forEach(p => { if (!p.trim()) return; const s = seg(p); if ((s.type === "so" || (s.type === "lim" && !s.kw)) && segs.length && segs[segs.length - 1].s.type !== "rong") { const last = segs[segs.length - 1]; last.t += ", " + p; last.s = seg(last.t); } else segs.push({ t: p, s }); });
      segs.forEach(x => out.push(x));
    });
  });
  return out;
}

/* tìm món đã có trong danh sách theo tên (đúng, đầu, chứa, hay đủ mọi từ) */
function findRow(St, name) {
  const p = plain(name).replace(/^(mon|cai|chiec|viec|du an)\s+/, ""); if (!p) return -1;
  const R = St.rows.map(r => plain(r.ten));
  let j = R.indexOf(p); if (j >= 0) return j;
  const hit = (f) => { const L = R.map((r, i) => [r, i]).filter(([r]) => f(r)); return L.length === 1 ? L[0][1] : L.length > 1 ? L.sort((a, b) => a[0].length - b[0].length)[0][1] : -1; };
  if ((j = hit(r => r.startsWith(p + " ") || r.startsWith(p))) >= 0 && p.length >= 3) return j;
  if ((j = hit(r => (" " + r + " ").includes(" " + p + " "))) >= 0 && p.length >= 3) return j;
  const w = p.split(" ").filter(z => z.length > 1);
  if (w.length >= 2 && (j = hit(r => w.every(z => (" " + r + " ").includes(" " + z + " ")))) >= 0) return j;
  return -1;
}
function findRows(St, text) {
  const got = [], miss = [];
  String(text).split(/,|;|\s(?:và|với|cùng|hoặc|\+|&)\s|\s(?:va|voi|hoac)\s/i).map(z => z.trim()).filter(Boolean).forEach(z => { const j = findRow(St, z.replace(/^(mua|mang|chọn|lấy|có)\s+/i, "")); if (j >= 0) { if (!got.includes(j)) got.push(j); } else miss.push(z); });
  return { got, miss };
}

const blank = () => ({ res: [], rows: [], val: "Mức cần", san: 0 });
const clone = St => JSON.parse(JSON.stringify(St));
const resOf = (St, k) => St.res.find(q => q.k === k);
function addRes(St, k, b) { let q = resOf(St, k); if (!q) { if (St.res.length >= MAXRES) return null; q = { k, n: KIND[k]?.n || k, u: KIND[k]?.u || "", b: null }; St.res.push(q); } if (b !== undefined) q.b = b; return q; }

/* đọc số trơn khi không có đơn vị: tiền dưới 10.000 hiểu là nghìn đồng, từ 10.000 là đồng */
const bareAs = (k, v) => k === "tien" ? (v >= 1e4 ? v / 1e3 : v) : v;
function guessKind(St, kk) { if (kk) return kk; const set = St.res.filter(q => q.b != null); if (set.length === 1) return set[0].k; if (St.res.length === 1) return St.res[0].k; return "tien"; }

/* lệnh nguyên câu */
const CMD = [
  ["hoantac", /^(hoan tac|undo|quay lai|tro lai|lui lai)( buoc truoc| di| nhe)?$/],
  ["lamlai", /^(lam lai|xoa het|xoa tat ca|bat dau lai|reset|lam moi|xoa danh sach)( tu dau| het| nhe| di| nao)?$/],
  ["giup", /^(giup( do| toi| minh)?|huong dan|help|tro giup|cach dung|dung (the|nhu the) nao|lam (the )?sao( de)?.*|\?+|ban (lam|giup) (duoc )?(gi|nhung gi).*|co the (lam|hoi) gi.*)$/],
  ["xem", /^(xem( lai)?( danh sach| ket qua| bang| tat ca)?|danh sach|ket qua|tong ket|bang|liet ke)( (di|nao|nhe|hien tai|cua toi|cua minh))?$/],
  ["mo", /^(mo|xem|chuyen|sua|chinh)( sang| trong| bang| o)? (cong cu|bang|ban day du|budgetsel|che do bang|bang tinh)( day du| chi tiet)?$/],
  ["chep", /^(sao chep|copy|chep)( ket qua| bao cao| lai)?$/],
  ["chao", /^(xin chao|chao|hi|hello|alo|hey|helo)( ban| budgetsel| em| nhe| nha)?$/],
  ["camon", /^(cam on|thanks|thank you|thank|ok|oke|okay|okie|tot|hay|tuyet|duoc roi|on roi|hieu roi)( ban| nhe| nha| nhieu| qua)?$/],
];
const EXAMPLE = /^(cho (xem|minh xem|toi xem) )?(vi du|thu (vi du|mau)|mau|demo|xem mau|xem vi du)( (ve|cho))?(.*)$/;
const WHY = /^(tai sao|vi sao|sao|ly do|li do|giai thich)( lai)?(.*)$/;
const IF = /^(neu|gia su|gia nhu|neu nhu|lo|thu)(?![a-z])(.*)$/;
const PINCMD = [
  [1, /^(bat buoc|phai co|phai mua|phai mang|phai lam|chac chan (mua|lay|mang|co|lam)|nhat dinh (mua|lay|mang|phai co|phai mua)|giu lai|giu|can phai co|ghim)\s+(.+)$/],
  [-1, /^(khong (mua|lay|mang|chon|lam|can|nhap|di)|loai bo|loai|bo qua|bo)\s+(.+)$/],
  [0, /^(bo ghim|go ghim|tu do|de tu do|mo khoa|thoi ghim)\s+(.+)$/],
];
const PINSUF = [[1, /^(.+?)\s+(la )?(bat buoc|khong the thieu|phai co)$/], [-1, /^(.+?)\s+(thi )?(khong (mua|lay|can|mang) nua|bo di|loai di|khong can|thoi)$/]];
const DEL = /^(xoa bo|xoa|gach|bo khoi danh sach|xoa khoi danh sach)\s+(.+)$/;
const DEP = [/^(.+?)\s+(can co|can|di kem voi|di kem|kem theo|phu thuoc vao|phu thuoc|chi dung duoc khi co|phai di cung)\s+(.+)$/, /^(?:co|mua|mang|chon|lay)\s+(.+?)\s+thi\s+(?:phai|can|cung phai)(?:\s+(?:co|mua|mang|chon|lay))?\s+(.+)$/];
const EXC = [/^(?:chi (?:chon|lay|mua|mang|duoc chon) (?:mot|1)(?: trong| thu trong)?|mot trong|chon mot trong)\s+(.+)$/, /^(.+?)\s+(?:hoac|trung voi|trung|thay the cho|thay cho|loai tru|hay)\s+(.+?)(?:\s+(?:thoi|thui))?$/];

/* phần lời nói của một lệnh lấy lại từ câu gốc theo vị trí trên bản không dấu */
const tail = (O, F, sub) => { const i = F.lastIndexOf(sub); return i >= 0 ? O.slice(i, i + sub.length) : sub; };

function hieu(text, St0) {
  const St = clone(St0 || blank()), say = [], warn = [];
  const raw = String(text || "").trim();
  if (!raw) return { St, cmd: "rong" };
  const [O, F] = norm(raw.replace(/[.!?…]+$/, "").trim()), P = F.replace(/\s+/g, " ").trim(), Ow = O.replace(/\s+/g, " ").trim();
  for (const [c, re] of CMD) if (re.test(P)) return { St, cmd: c };
  let m;
  if ((m = EXAMPLE.exec(P)) && !/\d/.test(P)) { const r = m[7] || ""; return { St, cmd: "vidu", loai: /hanh ly|vali|xach tay|kg/.test(r) ? "vali" : /tuan|viec|gio|thoi gian|lich/.test(r) ? "tuan" : /hang|nhap|cua hang|kinh doanh/.test(r) ? "hang" : "mua" }; }
  if ((m = WHY.exec(P)) && St.rows.length) {
    const rest = tail(Ow, P, m[3].trim()).replace(/^(không |ko |k |lại )?(chọn|mua|lấy|mang|bỏ|loại|có)\s+/i, "").replace(/\s+(không được chọn|không được|bị loại|bị bỏ|lại không|được chọn|vậy|thế|nhỉ|à)$/i, "").trim();
    const j = findRow(St, rest) >= 0 ? findRow(St, rest) : St.rows.findIndex(r => P.includes(plain(r.ten)));
    return { St, cmd: "taisao", j, ten: rest };
  }
  if ((m = IF.exec(P)) && m[2].trim()) {
    /* giả định: đổi một giới hạn, hoặc ghim một món, không lưu */
    const rest = m[2].trim().replace(/\s*(thi sao|the nao|ra sao|thi|duoc khong|nhi|a)$/, "").trim(), Or = tail(Ow, P, rest);
    for (const [g, re] of PINCMD) { const q = re.exec(rest); if (q) { const { got } = findRows(St, tail(Ow, P, q[q.length - 1])); if (got.length) return { St, cmd: "neu", ghim: got.map(j => [j, g]) }; } }
    const s = seg(Or.replace(/^(?:có|tôi có|mình có)\s+/i, ""));
    const q = [...Object.entries(s.costs).map(([k, v]) => ({ k, v })), ...s.bare.map(v => ({ k: null, v, bare: 1 }))][0];
    if (q) { let k = q.k; if (!k) { for (const [re, kk] of LIMKIND) if (re.test(P)) { k = kk; break; } k = guessKind(St, k); } const cur = resOf(St, k); const v = q.bare ? bareAs(k, q.v) : q.v; const rel = RELV.test(rest) || /(them|du|nhieu hon|tang|bot|giam|it hon|thieu)(?![a-z])/.test(rest); const sign = /(bot|giam|it hon|thieu|tru)(?![a-z])/.test(rest) ? -1 : 1; return { St, cmd: "neu", k, b: rel && cur?.b != null ? Math.max(0, cur.b + sign * v) : v }; }
  }
  for (const [g, re] of PINSUF) if ((m = re.exec(P)) && !/\d/.test(m[1])) { const { got } = findRows(St, tail(Ow, P, m[1])); if (got.length) { got.forEach(j => St.rows[j].ghim = g); return { St, cmd: "ghim", g, js: got }; } }
  for (const [g, re] of PINCMD) if ((m = re.exec(P))) {
    const t = tail(Ow, P, m[m.length - 1]); const { got, miss } = findRows(St, t);
    if (got.length && !/\d/.test(m[m.length - 1])) { got.forEach(j => St.rows[j].ghim = g); return { St, cmd: "ghim", g, js: got, miss }; }
  }
  if ((m = DEL.exec(P)) && !/\d/.test(m[2])) { const { got, miss } = findRows(St, tail(Ow, P, m[2])); if (got.length) { const names = got.map(j => St.rows[j].ten); St.rows = St.rows.filter((_, j) => !got.includes(j)); St.rows.forEach(r => { r.can = r.can.filter(z => !names.includes(z)); r.trung = r.trung.filter(z => !names.includes(z)); }); return { St, cmd: "xoa", names, miss }; } }
  if (!/\d/.test(P)) {
    for (const re of DEP) if ((m = re.exec(P))) { const a = findRow(St, tail(Ow, P, m[1])), b = findRow(St, tail(Ow, P, m[m.length - 1])); if (a >= 0 && b >= 0 && a !== b) { const r = St.rows[a], t = St.rows[b].ten; if (!r.can.includes(t)) r.can.push(t); return { St, cmd: "can", a, b }; } }
    for (const re of EXC) if ((m = re.exec(P))) { const L = m.length === 2 ? findRows(St, tail(Ow, P, m[1])).got : [findRow(St, tail(Ow, P, m[1])), findRow(St, tail(Ow, P, m[2]))]; if (L.length >= 2 && L.every(j => j >= 0) && new Set(L).size === L.length) { for (let x = 0; x < L.length; x++) for (let y = x + 1; y < L.length; y++) { const r = St.rows[L[x]], t = St.rows[L[y]].ten; if (!r.trung.includes(t)) r.trung.push(t); } return { St, cmd: "trung", js: L }; } }
  }
  /* còn lại: giới hạn và món */
  const segs = pieces(raw), lim = [], add = [], upd = [], guessV = [], unk = [];
  for (const { t, s } of segs) {
    if (s.type === "rong") continue;
    if (s.type === "lim") {
      for (const q of s.lim) {
        const k = q.k || guessKind(St, null), v = q.bare ? bareAs(k, q.v) : q.v, cur = resOf(St, k);
        const b = s.rel && cur?.b != null ? Math.max(0, cur.b + s.rel * v) : v;
        if (addRes(St, k, b)) lim.push(k); else warn.push(`Tối đa ${MAXRES} giới hạn.`);
      }
      continue;
    }
    /* giới hạn riêng đã có, ví dụ "Năng lượng 22" hay "Giờ máy 90" */
    const own = s.name && St.res.find(q => plain(q.n) === plain(s.name));
    if (own && (s.bare.length || s.costs[own.k] !== undefined) && s.val === null) { own.b = s.bare.length ? s.bare[0] : s.costs[own.k]; lim.push(own.k); continue; }
    if (s.type === "so" || s.type === "ten" && !findRowOk(St, s.name)) { if (s.type === "ten" && s.name.length <= 60 && segs.length > 1) { s.type = "mon"; } else { unk.push(t.trim()); continue; } }
    /* món: mới hay sửa món đã có */
    const j = findRow(St, s.name), isNew = j < 0 || plain(St.rows[j].ten) !== plain(s.name) && findRow(St, s.name) < 0;
    const r = j >= 0 ? St.rows[j] : { ten: cap(s.name.slice(0, 120)), v: 5, vg: 1, a: {}, ghim: 0, can: [], trung: [] };
    for (const k in s.costs) { if (!addRes(St, k)) { warn.push(`Tối đa ${MAXRES} giới hạn.`); continue; } r.a[k] = s.costs[k]; }
    /* số trơn: đủ chỗ cho chi phí thì gán theo thứ tự giới hạn còn thiếu, số cuối (≤ 10) là mức cần */
    const B = s.bare.slice(), lack = St.res.filter(q => r.a[q.k] === undefined && q.k in KIND || r.a[q.k] === undefined && !(q.k in KIND));
    if (s.val === null && B.length && (B.length > lack.length || (!lack.length) || (B.length === 1 && B[0] <= 10 && Object.keys(s.costs).length))) { const v = B.pop(); if (v <= 100) s.val = v; else B.push(v); }
    B.forEach((v, x) => { const q = lack[x] || (St.res.length ? null : addRes(St, "tien")); if (q) r.a[q.k] = bareAs(q.k, v); });
    if (s.val !== null) { r.v = s.val; r.vg = 0; }
    if (s.pin) r.ghim = s.pin;
    if (s.dep) r._dep = s.dep;
    if (j < 0) { if (St.rows.length >= MAXROWS) { warn.push(`Tối đa ${MAXROWS} món.`); break; } St.rows.push(r); add.push(St.rows.length - 1); if (r.vg) guessV.push(r.ten); }
    else upd.push(j);
  }
  /* "cần có Y" trong dòng món: nối sau khi đã có đủ món */
  St.rows.forEach(r => { if (r._dep) { const b = findRow(St, r._dep); if (b >= 0 && St.rows[b] !== r && !r.can.includes(St.rows[b].ten)) r.can.push(St.rows[b].ten); else if (b < 0) warn.push(`Chưa có món "${r._dep}" để ${r.ten} đi kèm.`); delete r._dep; } });
  if (!lim.length && !add.length && !upd.length) return { St: St0 ? clone(St0) : blank(), cmd: "khonghieu", unk };
  return { St, cmd: "ghi", lim: [...new Set(lim)], add, upd, guessV, unk, warn };
}
function findRowOk(St, name) { return findRow(St, name) >= 0; }

/* bảng từ Excel, CSV, PDF hay ô dán: cột tên, cột điểm, mỗi cột số còn lại là một giới hạn */
function cot(h) {
  const p = plain(h); if (!p) return "";
  if (/^(stt|#|tt|so thu tu)$/.test(p)) return "stt";
  if (/^(ket qua|ly do|chon \(1|gia tri sau)/.test(p)) return "";
  if (/^(diem|gia tri|muc (can|do)|uu tien|do uu tien|quan trong|do quan trong|loi nhuan|loi ich|lai\b|lai du kien|value|priority|score|importance)/.test(p)) return "diem";
  if (/^(can co|can mon|can du an|can viec|phu thuoc|di kem|requires?)/.test(p) || p === "can") return "can";
  if (/^(trung|loai tru|conflicts?)/.test(p)) return "trung";
  if (/^(ghim|bat buoc|pin)/.test(p)) return "ghim";
  if (/^(da (duyet|chon)|ban (chon|dinh)|chon$)/.test(p)) return "";
  if (/^(ma|id|code)\b/.test(p)) return "ma";
  if (/^(ten|mon|viec|du an|san pham|mat hang|lo hang|hang muc|noi dung|item|name|hang hoa|vat dung|do dung|thiet bi|cong viec|lua chon|danh muc)/.test(p)) return "ten";
  return "?";
}
function chieu(h, vals) {
  const m = /^(.*?)\s*\(([^)]*)\)\s*$/.exec(String(h).trim()), n = (m ? m[1] : String(h)).trim(), u = m ? m[2].trim() : "", pn = plain(n), U = plain(u).replace(/\s|\./g, "");
  let k = null, f = 1;
  if (/^(d|dong|vnd)$/.test(U)) { k = "tien"; f = 1e-3; }
  else if (/^(k|nghin|ngan|nghind|ngand|nghindong|ngandong|1000d|nghinvnd|kvnd)$/.test(U)) k = "tien";
  else if (/^(tr|trieu|trieud|trieudong|trd)$/.test(U)) { k = "tien"; f = 1e3; }
  else if (/^(kg|kilo|kilogram)$/.test(U)) k = "kg"; else if (/^(g|gam|gram)$/.test(U)) { k = "kg"; f = 1e-3; }
  else if (/^(gio|h|tieng|hours?)$/.test(U)) k = "gio"; else if (/^(phut|p|min|minutes?)$/.test(U)) { k = "gio"; f = 1 / 60; }
  else if (/^(lit|l)$/.test(U)) k = "lit"; else if (U === "ml") { k = "lit"; f = 1e-3; }
  else if (!U) {
    const s = vals.filter(Number.isFinite).sort((a, b) => a - b), med = s.length ? s[s.length >> 1] : 0;
    if (/^(gia|tien|chi phi|von|kinh phi|ngan sach|so tien|cost|price|thanh tien|don gia)/.test(pn)) { k = "tien"; f = med >= 1e4 ? 1e-3 : 1; }
    else if (/^(can nang|khoi luong|nang|trong luong|weight)/.test(pn)) { k = "kg"; f = med >= 50 ? 1e-3 : 1; }
    else if (/^(thoi gian|so gio|gio$|time|hours?)/.test(pn)) k = "gio";
    else if (/^(the tich|dung tich|lit$)/.test(pn)) k = "lit";
  }
  if (k) return { k, f, n: n && !/^(gia|so tien|thanh tien|don gia|cost|price|weight|time)$/.test(pn) ? cap(n) : KIND[k].n, u: KIND[k].u };
  return { k: "x:" + (pn || "cot"), f: 1, n: cap(n) || "Giới hạn", u };
}
function bang(R, St0) {
  const typed = c => typeof c === "number" ? String(c).replace(".", ",") : String(c ?? "").trim();
  R = R.map(r => r.map(typed)).filter(r => r.some(c => c !== ""));
  if (!R.length) return { err: "Không có dữ liệu nào." };
  const h = R.slice(0, 8).findIndex(r => { const k = r.map(cot); return k.includes("ten") && (k.includes("diem") || k.includes("?")); });
  if (h < 0) return { err: "khongtieude" };
  const H = R[h], K = H.map(cot), ix = {}; ["ten", "diem", "can", "trung", "ghim", "ma"].forEach(c => ix[c] = K.indexOf(c));
  let B = R.slice(h + 1);
  const capRow = B.find(r => r.slice(0, 3).some(c => /^(gioi han|toi da|ngan sach|tong toi da|muc toi da)$/.test(plain(c))));
  B = B.filter(r => r !== capRow && !/^(tong|cong)\b/.test(plain(r[ix.ten] ?? r[0])) && String(r[ix.ten] ?? "").trim());
  if (!B.length) return { err: "Chỉ thấy dòng tiêu đề, chưa có món nào." };
  if (B.length > MAXROWS) return { err: `Bảng có ${B.length} dòng, tối đa ${MAXROWS}.` };
  const rc = [], skip = [];
  H.forEach((t, i) => { if (K[i] !== "?") return; const q = B.map(r => r[i] ?? "").filter(z => z !== ""); q.length && q.filter(z => Number.isFinite(num(z))).length >= q.length / 2 ? rc.push(i) : t && skip.push(t); });
  if (!rc.length) return { err: "Không thấy cột số nào để làm giới hạn, ví dụ tiền, giờ hay khối lượng." };
  if (rc.length > MAXRES) return { err: `Có ${rc.length} cột giới hạn, tối đa ${MAXRES}.` };
  const St = blank(), old = St0 || blank();
  if (ix.diem >= 0) St.val = cap(String(H[ix.diem]).replace(/\s*\(.*\)$/, "")) || "Mức cần";
  const dims = rc.map(i => { const d = chieu(H[i], B.map(r => num(r[i] ?? "", null))); return { ...d, i }; });
  const seen = {}; dims.forEach(d => { if (seen[d.k]) d.k += "#" + d.i; seen[d.k] = 1; });
  dims.forEach(d => { const c = capRow ? num(capRow[d.i] ?? "", d.k) : NaN, o = old.res.find(q => q.k === d.k); St.res.push({ k: d.k, n: d.n, u: d.u, b: Number.isFinite(c) ? c * d.f : o?.b ?? null }); });
  const code = {}, guess = [];
  B.forEach((r, j) => {
    const g = c => ix[c] < 0 ? "" : String(r[ix[c]] ?? "").trim(), d = num(g("diem"), "x"), p = plain(g("ghim"));
    const row = { ten: cap(g("ten").slice(0, 120)), v: Number.isFinite(d) ? d : 5, vg: Number.isFinite(d) ? 0 : 1, a: {}, ghim: /^(1|bat|bb|co|x|yes)/.test(p) ? 1 : /^(-1|loai|khong)/.test(p) ? -1 : 0, can: [], trung: [], _c: g("can"), _t: g("trung") };
    dims.forEach(dm => { const z = num(r[dm.i] ?? "", dm.k); row.a[dm.k] = Number.isFinite(z) ? z * dm.f : 0; });
    if (row.vg) guess.push(row.ten);
    if (g("ma")) code[plain(g("ma"))] = row.ten;
    St.rows.push(row);
  });
  St.rows.forEach(r => { for (const [c, o] of [["_c", "can"], ["_t", "trung"]]) { String(r[c]).split(/[,;+]/).map(z => z.trim()).filter(Boolean).forEach(z => { const t = code[plain(z)] || (findRow(St, z) >= 0 ? St.rows[findRow(St, z)].ten : null); if (t && t !== r.ten && !r[o].includes(t)) r[o].push(t); }); delete r[c]; } });
  return { St, n: B.length, skip, guess, thieu: St.res.filter(q => q.b == null).map(q => q.n), noVal: ix.diem < 0 };
}

/* đọc CSV, TSV (dán từ Excel) */
function csv(t) {
  t = String(t).replace(/^\ufeff/, ""); const l = t.split(/\r?\n/)[0], s = l.includes("\t") ? "\t" : (l.split(";").length > l.split(",").length ? ";" : ","), R = [[""]]; let q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i], r = R[R.length - 1]; if (q) { if (c === '"') t[i + 1] === '"' ? (r[r.length - 1] += '"', i++) : q = false; else r[r.length - 1] += c; } else if (c === '"' && r[r.length - 1] === "") q = true; else if (c === s) r.push(""); else if (c === "\n") R.push([""]); else if (c !== "\r") r[r.length - 1] += c; }
  return R;
}

/* mô hình cho bộ giải của BudgetSel (du-solver.js) */
function model(St) {
  const R = St.res.filter(q => q.b != null && q.b >= 0), n = St.rows.length, id = new Map(St.rows.map((r, j) => [r.ten, j]));
  const M = { A: R.map(q => St.rows.map(r => +r.a[q.k] || 0)), b: R.map(q => q.b), v: St.rows.map(r => Math.round(((+r.v || 0) - (+St.san || 0)) * 1e6) / 1e6), dep: [], exc: [], fix: St.rows.map(r => r.ghim || 0) };
  St.rows.forEach((r, j) => { r.can.forEach(t => { const k = id.get(t); if (k !== undefined && k !== j) M.dep.push([j, k]); }); r.trung.forEach(t => { const k = id.get(t); if (k !== undefined && k !== j) M.exc.push([j, k]); }); });
  return { M, R, n };
}

/* chuyển sang bảng "Tạo từ đầu" của công cụ đầy đủ */
const vn = z => { const s = String(+(+z).toFixed(6)); return s.replace(".", ","); };
function sangBang(St) {
  const res = St.res.slice(0, MAXRES), ma = j => "M" + String(j + 1).padStart(2, "0"), id = new Map(St.rows.map((r, j) => [r.ten, ma(j)]));
  return { res: res.map(q => ({ n: q.n, u: q.u, b: q.b == null ? "" : vn(q.b) })), san: vn(+St.san || 0), adv: St.rows.some(r => r.can.length || r.trung.length), sw: 0, demo: false,
    rows: St.rows.slice(0, 300).map((r, j) => ({ ma: ma(j), ten: r.ten, diem: vn(r.v), a: res.map(q => vn(r.a[q.k] || 0)), can: r.can.map(t => id.get(t)).filter(Boolean).join(", "), trung: r.trung.map(t => id.get(t)).filter(Boolean).join(", "), duyet: "", ghim: r.ghim > 0 ? "bắt buộc" : r.ghim < 0 ? "loại" : "" })) };
}

G.BSHieu = { hieu, bang, csv, model, sangBang, blank, clone, plain, norm, scan, seg, pieces, findRow, num, KIND };
})(typeof window !== "undefined" ? window : globalThis);
