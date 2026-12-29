/* Chế độ dùng với dữ liệu của người dùng */
{ // Thực thi bước xử lý logic tiếp theo của hàm
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),nf=(z,d=1)=>z.toLocaleString("vi-VN",{maximumFractionDigits:d}); // Khai báo hàm $ bằng biến hằng
/* Một bảng: rows[{ma,ten,diem,a[],can,trung,duyet,ghim}], res[{n,u,b}] (b trống = không giới hạn), san = điểm sàn */
const F=["ma","ten","diem","can","trung","duyet","ghim"];
const TPL={
mua:{t:"Mua sắm",noun:"món",val:"Mức cần",ap:"Bạn định mua",hint:"Chấm mức cần từ 1 đến 10, cùng một thang cho mọi món.",res:[["Tiền","nghìn đ",3000]],rows:`Tai nghe Bluetooth|6|450||x
Tai nghe chống ồn|8|1500||x
Chuột không dây|6|250||
Bàn phím cơ|5|900||x
Ổ cứng di động|7|1200||
Đèn bàn|5|300||
Balo|6|400||
Khóa học trực tuyến|8|500||
Bình giữ nhiệt|4|200||
Giày chạy bộ|6|1100||
Sách|6|250||`},
vali:{t:"Hành lý",noun:"món",val:"Mức cần",ap:"Bạn định mang",adv:true,hint:"Chấm mức cần từ 1 đến 10. Kiểm tra lại quy định của hãng bay rồi sửa hai giới hạn.",res:[["Khối lượng","g",7000],["Thể tích","lít",35]],rows:`Laptop|9|1500,3|M02|x|bắt buộc
Sạc laptop|7|350,0.8||x
Máy ảnh|8|900,2.5||x
Quần áo ba ngày|10|1800,8||x|bắt buộc
Áo khoác dày|5|900,6|/M06|x
Áo khoác mỏng|5|350,3|/M05|
Ô gấp|5|300,0.8||
Giày thể thao|4|700,5||x
Dép|4|300,2||
Đồ vệ sinh cá nhân|7|400,1||x
Pin dự phòng|7|350,0.4||x
Sách|3|400,1||x
Máy tính bảng|5|500,0.8||
Bình nước|4|350,1||`},
tuan:{t:"Việc trong tuần",noun:"việc",val:"Quan trọng",ap:"Bạn định làm",hint:"Chấm độ quan trọng từ 1 đến 10. Năng lượng: 1 là nhẹ nhàng, 5 là rất mệt.",res:[["Thời gian","giờ",24],["Năng lượng","điểm",22]],rows:`Ôn thi|10|8,5||x|bắt buộc
Làm bài tập nhóm|8|5,4||x
Tập thể dục ba buổi|7|3,3||
Dọn phòng|4|2,2||x
Đi làm thêm|7|8,5||x
Gặp bạn bè|6|3,1||
Học ngoại ngữ|7|4,3||
Đọc sách|4|3,1||
Nấu ăn cho cả tuần|6|3,2||
Sửa xe|5|2,2||
Xem phim|3|2,1||x`},
hang:{t:"Nhập hàng",noun:"lô hàng",val:"Lãi dự kiến",ap:"Bạn định nhập",hint:"Lãi dự kiến tính bằng nghìn đồng, nên lấy từ lịch sử bán. Mỗi dòng là một lô nhập hoặc không nhập.",res:[["Vốn","nghìn đ",10000],["Chỗ kho","ngăn",20]],rows:`Mì gói (10 thùng)|260|1100,4||x
Nước suối (20 thùng)|320|1500,7||x
Sữa hộp (8 thùng)|410|2300,4||x
Bánh quy (6 thùng)|290|1300,3||
Dầu ăn (5 thùng)|330|2100,3||x
Giấy vệ sinh (15 bịch)|280|1000,6||x
Vở học sinh (100 cuốn)|240|700,2||
Bút bi (10 hộp)|150|350,1||
Cà phê gói (6 thùng)|450|2400,2||
Nước giặt (6 thùng)|360|2200,4||`},
clb:{t:"Dự án câu lạc bộ",noun:"dự án",val:"Điểm",ap:"Đã duyệt",adv:true,san:"5",hint:"Điểm trung bình của hội đồng. Điểm sàn giúp tránh gom thật nhiều dự án nhỏ; nên thống nhất trước khi xem kết quả.",res:[["Kinh phí","nghìn đ",12000],["Giờ máy","giờ",90],["Giờ công","giờ",480],["Rủi ro","điểm",""]],rows:`Robot dò line cải tiến|7,8|1200,6,60,2||x
Cánh tay robot ba bậc|8,6|3400,32,110,3|M05|x
Drone khung in 3D|8,1|2900,28,90,4|/M11|
Trạm đo chất lượng không khí|7,2|900,5,40,1||
Mạch điều khiển động cơ dùng chung|7|1100,4,45,2||x
Xe giao đồ trong khuôn viên|8,8|4200,24,140,4|M05|x
Máy in 3D tự lắp|7,5|3600,18,80,3||
Bộ kit dạy lập trình cho tân sinh viên|8,3|1500,10,50,1||x
Bàn phím cơ tự thiết kế|6,4|1300,12,35,1||
Tủ linh kiện thông minh|7,6|1800,9,55,2||
Drone quan sát ruộng lúa|8,4|3800,20,120,4|/M03|
Găng tay điều khiển robot|7,9|1700,11,70,3|M02|
Robot sumo|8|1600,14,65,2||
Đèn học tự chỉnh sáng|6,2|600,4,25,1||
Hệ tưới vườn tự động|7,1|1000,6,40,1||
Loa không dây vỏ gỗ|5,9|800,16,30,1||`},
moi:{t:"Tạo từ đầu",noun:"lựa chọn",val:"Điểm",ap:"Bạn chọn",hint:"Đặt tên cho các giới hạn của bạn, rồi thêm từng dòng hoặc nạp tệp Excel.",res:[["Ngân sách","nghìn đ",1000]],rows:""}};
const pad2=k=>"M"+String(k).padStart(2,"0"),vn=z=>String(z).replace(".",","); // Khai báo hàm pad2 bằng biến hằng
const sample=k=>{const T=TPL[k];return {res:T.res.map(([n,u,b])=>({n,u,b:vn(b)})),san:T.san||"0",adv:!!T.adv,sw:0,demo:k!=="moi",rows:T.rows?T.rows.split("\n").map((l,i)=>{const [ten,diem,a,r,d,g]=l.split("|");return {ma:pad2(i+1),ten,diem,a:a.split(",").map(vn),can:r&&r[0]!=="/"?r:"",trung:r&&r[0]==="/"?r.slice(1):"",duyet:d||"",ghim:g||""}}):[]}};
let S=null,D=null,T=null,hist=[],Z=null,job=0,wk=null,dl=null;
const at=()=>{T=TPL[S.cur];D=S.docs[S.cur]||(S.docs[S.cur]=sample(S.cur))}; // Khai báo hàm at bằng biến hằng
function plain(s){return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/gi,"d").toLowerCase().trim()} // Định nghĩa hàm plain để tái sử dụng
/* số kiểu Việt: 1.200 là một nghìn hai ở cột giới hạn; ở cột điểm, dấu chấm hay phẩy đều là thập phân */
function num(s,dec){s=String(s).replace(/[\s\u00a0]/g,"");if(!s)return NaN;if(s.includes(".")&&s.includes(","))s=s.lastIndexOf(",")>s.lastIndexOf(".")?s.replace(/\./g,"").replace(",","."):s.replace(/,/g,"");else if(!dec&&/^[1-9]\d{0,2}([.,]\d{3})+$/.test(s))s=s.replace(/[.,]/g,"");else s=s.replace(",",".");return /^-?\d*\.?\d+$/.test(s)?+s:NaN} // Định nghĩa hàm num để tái sử dụng
const typed=c=>typeof c==="number"?(z=>/,\d{3}$/.test(z)?z+"0":z)(vn(c)):String(c??"").trim(); // Khai báo hàm typed bằng biến hằng
const yes=s=>/^(x|1|co|yes|true|da duyet|duyet)$/.test(plain(s)),pin=s=>{s=plain(s);return /^(1|bat|bb)/.test(s)?1:/^(-1|loai)/.test(s)?-1:0}; // Khai báo hàm yes bằng biến hằng
const nmr=r=>r.ten||r.ma;
function compile(D){const err=[],id=new Map(),ten=new Map(); // Định nghĩa hàm compile để tái sử dụng
 D.rows.forEach((r,i)=>{const k=plain(r.ma);if(!k)err.push(`Dòng ${i+1}: thiếu mã.`);else if(id.has(k))err.push(`Dòng ${i+1}: mã ${r.ma} bị trùng.`);else id.set(k,i);if(r.ten)ten.set(plain(r.ten),i)}); // Duyệt qua từng phần tử trong mảng để xử lý
 const M={A:[],v:[],b:[],dep:[],exc:[],fix:[]},R=[],san=D.san===""?0:num(D.san,1);if(!Number.isFinite(san))err.push("Điểm sàn chưa phải là số."); // Khởi tạo mảng dữ liệu M
 D.res.forEach((q,i)=>{const nm=q.n||`Giới hạn ${i+1}`;if(String(q.b).trim()==="")return;const z=num(q.b);if(!(z>=0))err.push(`Mức tối đa của ${nm} phải là số không âm.`);R.push(i);M.b.push(z);M.A.push(D.rows.map((r,j)=>{const t=num(r.a[i]??"");if(!(t>=0))err.push(`${nmr(r)||`Dòng ${j+1}`}: ${nm.toLowerCase()} phải là số không âm.`);return t}))}); // Duyệt qua từng phần tử trong mảng để xử lý
 if(D.rows.length&&!R.length)err.push("Hãy điền mức tối đa cho ít nhất một giới hạn."); // Kiểm tra điều kiện trước khi chạy nhánh bên trong
 const find=(s)=>{const k=plain(s);return id.has(k)?id.get(k):ten.get(k)};
 D.rows.forEach((r,i)=>{const n=nmr(r)||`Dòng ${i+1}`,d=num(r.diem,1);if(!Number.isFinite(d))err.push(`${n}: ${T.val.toLowerCase()} chưa phải là số.`);M.v.push(Math.round((d-san)*1e6)/1e6); // Duyệt qua từng phần tử trong mảng để xử lý
  for(const [c,o,t] of [["can",M.dep,"cần"],["trung",M.exc,"trùng với"]])String(r[c]).split(/[,;+]/).map(z=>z.trim()).filter(Boolean).flatMap(z=>find(z)===undefined?z.split(/\s+/):[z]).forEach(k=>{const j=find(k);if(j===undefined)err.push(`${n} ${t} "${k}", nhưng không có dòng nào như vậy.`);else if(j===i)err.push(`${n} không thể ${t} chính nó.`);else o.push([i,j])});M.fix.push(pin(r.ghim))});
 return {M,err,R}}
const use=(M,x)=>M.A.map(r=>r.reduce((s,z,j)=>s+(x[j]?z:0),0)),sum=(v,x)=>v.reduce((s,z,j)=>s+(x[j]?z:0),0),code=x=>D.rows.filter((_,j)=>x[j]).map(nmr),rs=i=>D.res[Z.R[i]],rn=i=>rs(i).n||`Giới hạn ${Z.R[i]+1}`;
const broke=(M,x)=>{const e=[];use(M,x).forEach((u,i)=>{if(u>M.b[i]+1e-9)e.push(`vượt ${rn(i).toLowerCase()} ${nf(u-M.b[i],2)} ${rs(i).u}`)});M.dep.forEach(([a,b])=>{if(x[a]&&!x[b])e.push(`${nmr(D.rows[a])} thiếu ${nmr(D.rows[b])}`)});M.exc.forEach(([a,b])=>{if(x[a]&&x[b])e.push(`${nmr(D.rows[a])} trùng ${nmr(D.rows[b])}`)});return [...new Set(e)]}; // Khai báo hàm broke bằng biến hằng

/* chạy bộ giải ở luồng riêng; không có Worker thì chạy ngay trong trang */
const LV=[70,80,90,100,110,120,130]; // Khởi tạo mảng dữ liệu LV
function run(){const my=++job,{M,err,R}=compile(D);if(wk){wk.terminate();wk=null}Z=null; // Định nghĩa hàm run để tái sử dụng
 $("duUndo").disabled=!hist.length;save();
 if(!D.rows.length||err.length){msg(err.length?`Chưa tính được:\n${err.slice(0,6).join("\n")}${err.length>6?`\nvà ${err.length-6} lỗi khác.`:""}`:"Chưa có dòng nào. Thêm từng dòng, dán từ Excel hoặc nạp tệp.",err.length);paint();return}
 msg("");const n=M.v.length,sw=Math.max(0,R.indexOf(+D.sw));Z={M,R,sw,why:{},lv:[]};paint(); // Thực thi bước xử lý logic tiếp theo của hàm
 const jobs=[["opt",M,n>40?3000:2000],...LV.map((p,i)=>["lv"+i,{...M,b:M.b.map((z,q)=>q===sw?z*p/100:z)},n>40?700:300])],got=(k,r)=>{if(my!==job||!Z)return;
  if(k==="opt"){Z.opt=r;if(r.x&&n<=60)M.v.forEach((_,j)=>{if(!M.fix[j])post(["w"+j,{...M,fix:M.fix.map((f,q)=>q===j?(r.x[j]?-1:1):f)},n>40?120:300])})}
  else if(k[0]==="l")Z.lv[+k.slice(2)]=r;else Z.why[+k.slice(1)]=r;paint()};
 let post;try{const src=duSolve.toString()+";onmessage=e=>{const[k,M,l]=e.data;postMessage([k,duSolve(M,l)])}";const url=URL.createObjectURL(new Blob([src],{type:"text/javascript"}));wk=new Worker(url);URL.revokeObjectURL(url);wk.onmessage=e=>got(...e.data);wk.onerror=()=>{if(my===job){wk=null;Z&&(Z.why={});slow()}};post=j=>wk.postMessage(j)}catch(e){wk=null} // Khai báo hàm post bằng biến thay đổi được
 const q=[];function slow(){post=j=>q.push(j);q.length=0;q.push(...jobs);(function nx(){if(my!==job||!q.length)return;const[k,m,l]=q.shift();got(k,duSolve(m,Math.min(l,400)));setTimeout(nx,0)})()}
 if(wk)jobs.forEach(j=>post(j));else slow()} // Kiểm tra điều kiện trước khi chạy nhánh bên trong
const msg=(t,bad)=>{$("duMsg").textContent=t;$("duMsg").className=bad?"bad":""}; // Khai báo hàm msg bằng biến hằng
const diff=(x,y)=>[code(x.map((z,j)=>z&&!y[j])),code(y.map((z,j)=>z&&!x[j]))]; // Khai báo hàm diff bằng biến hằng
function reason(j){if(!Z?.opt?.x)return"";const {M,opt}=Z,on=opt.x[j],r=D.rows[j],V=T.val.toLowerCase();if(M.fix[j]>0)return"Bạn đã ghim bắt buộc.";if(M.fix[j]<0)return"Bạn đã ghim loại.";
 const w=Z.why[j];if(!w){if(M.v.length>60)return on?"Nằm trong phương án tốt nhất tìm được.":M.v[j]<=0?"Không vượt điểm sàn.":"Không vào được phương án tốt nhất tìm được.";return"Đang tính lý do"}
 const ab=w.sure&&opt.sure?"":"khoảng "; // Khai báo biến hằng ab
 if(on){if(!w.x)return"Bỏ đi thì không còn cách chọn hợp lệ.";const d=opt.val-w.val;return d>1e-6?`Bỏ đi thì tổng giảm ${ab}${nf(d,2)}.`:"Có cách khác ngang giá trị mà không cần dòng này."} // Kiểm tra điều kiện trước khi chạy nhánh bên trong
 if(!w.x)return M.A.some((a,i)=>a[j]>M.b[i])?"Một mình nó đã vượt giới hạn.":"Không thể chọn cùng các giới hạn và dòng đã ghim."; // Kiểm tra điều kiện trước khi chạy nhánh bên trong
 const d=opt.val-w.val,[bo,them]=diff(opt.x,w.x),t=them.filter(z=>z!==nmr(r));if(d<=1e-6)return`Ngang giá trị: chọn được nếu bỏ ${bo.join(", ")||"không dòng nào"}${t.length?` và thêm ${t.join(", ")}`:""}.`; // Khai báo hàm d bằng biến hằng
 return`Muốn chọn phải bỏ ${bo.join(", ")||"không dòng nào"}${t.length?` và thêm ${t.join(", ")}`:""}; tổng giảm ${ab}${nf(d,2)}.`}
const appr=()=>D.rows.map(r=>yes(r.duyet)?1:0),floor=()=>num(D.san||"0",1)!==0;
function status(o){return o.sure?"Đã chứng nhận tối ưu: không có cách chọn hợp lệ nào cho tổng cao hơn.":`Phương án tốt nhất tìm được trong thời gian cho phép. Cận trên ${nf(o.ub,2)}, nên còn cách tối ưu nhiều nhất ${nf((o.ub-o.val)/Math.max(1e-9,Math.abs(o.val))*100,1)}%.`}
function paint(){const o=Z?.opt,x=o?.x,M=Z?.M;$("duNote").textContent=(D.demo?"Đây là dữ liệu mẫu, số liệu giả lập. Sửa thẳng trong bảng để dùng cho việc của bạn. ":"Dữ liệu chỉ lưu trong trình duyệt này, không gửi đi đâu. ")+T.hint+(S.cur==="clb"?"":" Thứ không thể thiếu thì ghim Bắt buộc, vì nhiều thứ nhỏ cộng lại có thể thắng một thứ lớn."); // Định nghĩa hàm paint để tái sử dụng
 D.rows.forEach((r,j)=>{const t=$("dr"+j);if(!t)return;t.classList.toggle("on",!!x?.[j]);t.querySelector(".kq").textContent=x?x[j]?"Chọn":"Không":"";t.querySelector(".why").textContent=reason(j)}); // Duyệt qua từng phần tử trong mảng để xử lý
 const none=(h,s)=>{$("duH").textContent=h;$("duS").textContent=s;["duG","duC","duB"].forEach(i=>$(i).innerHTML="")};
 $("duSw").innerHTML=D.res.map((q,i)=>String(q.b).trim()===""?"":`<option value="${i}"${Z&&Z.R[Z.sw]===i?" selected":""}>${esc(q.n||`Giới hạn ${i+1}`)}</option>`).join("");
 if(!o)return none(Z?"Đang tính":"Chưa có kết quả","");if(!x)return none("Không có cách chọn hợp lệ","Các dòng ghim bắt buộc vượt giới hạn hoặc mâu thuẫn nhau.");
 const k=x.filter(Boolean).length,u=use(M,x);$("duH").textContent=`Chọn ${k} trong ${x.length} ${T.noun}`;$("duS").textContent=`Tổng ${floor()?"giá trị vượt sàn":T.val.toLowerCase()} ${nf(o.val,2)}. ${status(o)}`; // Khai báo biến hằng k
 $("duG").innerHTML=u.map((z,i)=>`<div class="ga${z>=M.b[i]*.97?" full":""}"><div><span>${esc(rn(i))}</span><span>${nf(z,2)}/${nf(M.b[i],2)} ${esc(rs(i).u)}</span></div><i><u style="width:${M.b[i]?Math.min(100,z/M.b[i]*100):0}%"></u></i></div>`).join(""); // Biến đổi từng phần tử trong mảng sang dạng mới
 const a=appr();if(!a.some(Boolean))$("duC").innerHTML=`<p>Đánh dấu cột "${esc(T.ap)}" để so lựa chọn của bạn với phương án tối ưu.</p>`; // Khai báo biến hằng a
 else{const va=sum(M.v,a),mx=Math.max(va,o.val,1e-9),e=broke(M,a),[only,off]=diff(x,a),L=z=>z.length?z.map(esc).join(", "):"không có";$("duC").innerHTML=`<div class="bar b"><span>Tối ưu</span><i><u style="width:${o.val/mx*100}%"></u></i><b>${nf(o.val,2)}</b></div><div class="bar"><span>${esc(T.ap)}</span><i><u style="width:${Math.max(0,va/mx*100)}%"></u></i><b>${nf(va,2)}</b></div>${e.length?`<p><b>Lựa chọn của bạn ${esc(e.join("; "))}.</b></p>`:""}<p>Nên thêm: ${L(only)}.<br>Nên bỏ: ${L(off)}.</p><p class="nt">Đây là gợi ý theo số bạn nhập. Những điều không có trong bảng thì bạn vẫn là người cân nhắc.</p>`}
 const lv=Z.lv,s0=Z.sw;if(lv.filter(Boolean).length<LV.length)$("duB").innerHTML="<p>Đang tính</p>";else{const mx=Math.max(...lv.map(r=>r.val||0),1e-9),ok=lv.filter(r=>r.x),al=D.rows.filter((_,j)=>ok.length&&ok.every(r=>r.x[j])).map(nmr),nv=D.rows.filter((_,j)=>ok.every(r=>!r.x[j])).map(nmr); // Khai báo hàm lv bằng biến hằng
  $("duB").innerHTML=lv.map((r,i)=>`<div class="bar${LV[i]===100?" b now":""}"><span>${nf(M.b[s0]*LV[i]/100,1)} ${esc(rs(s0).u)}</span><i><u style="width:${Math.max(0,(r.val||0)/mx*100)}%"></u></i><b>${r.x?nf(r.val,2):"—"}</b></div>`).join("")+`<p>Luôn được chọn: ${al.map(esc).join(", ")||"không có"}.<br>Không lần nào được chọn: ${nv.map(esc).join(", ")||"không có"}.</p>${lv.every(r=>r.sure)?"":`<p class="nt">Danh sách dài nên một số mức chưa chứng nhận tối ưu.</p>`}`}} // Biến đổi từng phần tử trong mảng sang dạng mới
function limits(){$("lim").innerHTML=D.res.map((q,i)=>`<div class="rs"><input id="du-n${i}" data-r="n" data-i="${i}" value="${esc(q.n)}" aria-label="Tên giới hạn ${i+1}" placeholder="Tên giới hạn"><label for="du-b${i}">Tối đa</label><span><input id="du-b${i}" data-r="b" data-i="${i}" inputmode="decimal" value="${esc(q.b)}" placeholder="không giới hạn"><input id="du-u${i}" data-r="u" data-i="${i}" value="${esc(q.u)}" aria-label="Đơn vị giới hạn ${i+1}" placeholder="đơn vị"></span>${D.res.length>1?`<button type="button" class="lk" data-del="${i}">Xóa giới hạn này</button>`:""}</div>`).join("")+(S.cur==="clb"||floor()?`<div class="rs"><label for="du-san"><b>Điểm sàn</b></label><label for="du-san">Trừ vào mỗi dòng</label><span><input id="du-san" inputmode="decimal" value="${esc(D.san)}"></span></div>`:"")}
function table(){const A=D.adv;$("duT").style.minWidth=(A?830:580)+D.res.length*78+"px";$("duT").tHead.innerHTML=`<tr><th>Kết quả</th>${A?"<th>Mã</th>":""}<th>Tên ${esc(T.noun)} và lý do</th><th>${esc(T.val)}</th>${D.res.map((q,i)=>`<th data-h="${i}"></th>`).join("")}${A?"<th>Cần có</th><th>Trùng với</th>":""}<th>${esc(T.ap)}</th><th>Ghim</th><th></th></tr>`;
 $("duT").tBodies[0].innerHTML=D.rows.map((r,j)=>{const n=esc(nmr(r)),f=(c,v,l,w,k)=>`<td data-l="${esc(l)}"${/^a\d/.test(c)?` data-h="${c.slice(1)}"`:""}><input data-c="${c}" value="${esc(v??"")}" aria-label="${esc(l)}, ${n}" ${k?'class="n" inputmode="decimal"':""} style="width:${w}px"></td>`,g=pin(r.ghim); // Biến đổi từng phần tử trong mảng sang dạng mới
 return `<tr id="dr${j}" data-j="${j}"><td class="kq"></td>${A?f("ma",r.ma,"Mã",62):""}<td class="nm"><input data-c="ten" value="${esc(r.ten)}" aria-label="Tên dòng ${j+1}"><div class="why"></div></td>${f("diem",r.diem,T.val,58,1)}${D.res.map((q,i)=>f("a"+i,r.a[i],q.n,70,1)).join("")}${A?f("can",r.can,"Cần có",78)+f("trung",r.trung,"Trùng với",78):""}<td data-l="${esc(T.ap)}"><input type="checkbox" class="c" data-c="duyet" ${yes(r.duyet)?"checked":""} aria-label="${esc(T.ap)}: ${n}"></td><td data-l="Ghim"><select data-c="ghim" style="width:98px" aria-label="Ghim ${n}"><option value=""${g?"":" selected"}>Tự do</option><option value="bắt buộc"${g>0?" selected":""}>Bắt buộc</option><option value="loại"${g<0?" selected":""}>Loại</option></select></td><td class="xx"><button class="x" type="button" aria-label="Xóa ${n}">×</button></td></tr>`}).join("");heads()}
const heads=()=>$("duT").querySelectorAll("[data-h]").forEach(h=>{const q=D.res[h.dataset.h];const t=(q.n||"Giới hạn "+(+h.dataset.h+1))+(q.u?` (${q.u})`:"");if(h.tagName==="TH")h.textContent=t;else h.dataset.l=t}); // Khai báo hàm heads bằng biến hằng
const KEY="tau-sao-la-chon-2",CHAT="budgetsel-tu-chat",OLD="tau-sao-la-duan-1",save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},str=z=>String(z??"").slice(0,300); // Khai báo hàm KEY bằng biến hằng
const tidyD=z=>{if(!z||!Array.isArray(z.rows)||!Array.isArray(z.res)||!z.res.length||z.rows.length>300)return null;const res=z.res.slice(0,8).map(q=>({n:str(q?.n),u:str(q?.u),b:str(q?.b)}));return {res,san:str(z.san),adv:!!z.adv,sw:+z.sw||0,demo:!!z.demo,rows:z.rows.map(r=>({...Object.fromEntries(F.map(c=>[c,str(r?.[c])])),a:res.map((_,i)=>str(r?.a?.[i]))}))}};
const tidy=z=>{if(z&&Array.isArray(z.rows)&&z.lim)return z.demo?null:{cur:"clb",docs:{clb:tidyD({...sample("clb"),demo:false,san:z.lim.san,res:TPL.clb.res.map(([n,u],i)=>({n,u,b:z.lim[["kp","may","cong","rr"][i]]})),rows:z.rows.map(r=>({...r,a:[r.kp,r.may,r.cong,r.rr]}))})}};
 if(!z||!TPL[z.cur]||!z.docs)return null;const docs={};for(const k in TPL){const d=tidyD(z.docs[k]);if(d)docs[k]=d}return {cur:z.cur,docs}}; // Kiểm tra điều kiện trước khi chạy nhánh bên trong
const snap=()=>{hist.push(JSON.stringify(S));if(hist.length>40)hist.shift()}; // Khai báo hàm snap bằng biến hằng
function full(){at();$("duTabs").innerHTML=Object.keys(TPL).map(k=>`<button type="button" data-k="${k}" aria-pressed="${k===S.cur}">${TPL[k].t}</button>`).join("");$("duAdv").checked=D.adv;$("duAdd").textContent="Thêm "+T.noun;$("duSam").hidden=S.cur==="moi";limits();table();run()} // Định nghĩa hàm full để tái sử dụng
let tm=0,pre=null;const later=()=>{clearTimeout(tm);tm=setTimeout(run,350)}; // Khai báo hàm tm bằng biến thay đổi được
$("duan").addEventListener("focusin",()=>pre=JSON.stringify(S));
$("duan").addEventListener("input",e=>{const t=e.target,c=t.dataset.c,tr=t.closest("tr"),v=t.value;let hit=true;if(c&&tr){const r=D.rows[+tr.dataset.j];if(/^a\d/.test(c))r.a[+c.slice(1)]=v;else r[c]=t.type==="checkbox"?t.checked?"x":"":v;D.demo=false}else if(t.dataset.r){D.res[+t.dataset.i][t.dataset.r]=v;if(t.dataset.r!=="b")heads()}else if(t.id==="du-san")D.san=v.trim();else hit=false;
 if(hit){if(pre){hist.push(pre);pre=null}later()}}); // Kiểm tra điều kiện trước khi chạy nhánh bên trong
$("duan").addEventListener("change",()=>pre=JSON.stringify(S));
$("duTabs").onclick=e=>{const k=e.target.dataset.k;if(k&&k!==S.cur){snap();S.cur=k;full()}}; // Gắn bộ lắng nghe sự kiện thao tác của người dùng
$("duAdv").onchange=e=>{snap();D.adv=e.target.checked;limits();table();run()};
$("duSw").onchange=e=>{D.sw=+e.target.value;run()};
$("lim").onclick=e=>{const i=e.target.dataset.del;if(i!==undefined){snap();D.res.splice(+i,1);D.rows.forEach(r=>r.a.splice(+i,1));D.sw=0;D.demo=false;full()}}; // Gắn bộ lắng nghe sự kiện thao tác của người dùng
$("duRes1").onclick=()=>{if(D.res.length>=8){msg("Tối đa 8 giới hạn.",1);return}snap();D.res.push({n:"",u:"",b:""});D.rows.forEach(r=>r.a[D.res.length-1]="0");full();$("du-n"+(D.res.length-1)).focus()}; // Gắn bộ lắng nghe sự kiện thao tác của người dùng
$("duT").addEventListener("click",e=>{const b=e.target.closest(".x");if(b){snap();D.rows.splice(+b.closest("tr").dataset.j,1);D.demo=false;full()}}); // Gắn bộ lắng nghe sự kiện thao tác của người dùng
$("duAdd").onclick=()=>{if(D.rows.length>=300){msg("Tối đa 300 dòng.",1);return}snap();let k=D.rows.length+1;const h=new Set(D.rows.map(r=>plain(r.ma)));while(h.has(plain(pad2(k))))k++;D.rows.push({ma:pad2(k),ten:"",diem:"5",a:D.res.map(()=>"0"),can:"",trung:"",duyet:"",ghim:""});D.demo=false;full();$("dr"+(D.rows.length-1)).querySelector("[data-c=ten]").focus()}; // Gắn bộ lắng nghe sự kiện thao tác của người dùng
$("duUndo").onclick=()=>{if(hist.length){S=JSON.parse(hist.pop());full()}};$("duSam").onclick=()=>{snap();S.docs[S.cur]=sample(S.cur);full()};
$("duPasteB").onclick=()=>{$("duBox").hidden=!$("duBox").hidden;if(!$("duBox").hidden)$("duTxt").focus()};

/* đọc bảng: cột tên và điểm được nhận theo tiêu đề; mỗi cột số còn lại thành một giới hạn */
function csv(t){t=t.replace(/^\ufeff/,"");const l=t.split(/\r?\n/)[0],s=l.includes("\t")?"\t":(l.split(";").length>l.split(",").length?";":","),R=[[""]];let q=false;for(let i=0;i<t.length;i++){const c=t[i],r=R[R.length-1];if(q){if(c==='"')t[i+1]==='"'?(r[r.length-1]+='"',i++):q=false;else r[r.length-1]+=c}else if(c==='"'&&r[r.length-1]==="")q=true;else if(c===s)r.push("");else if(c==="\n")R.push([""]);else if(c!=="\r")r[r.length-1]+=c}return R}
function kind(h){const p=plain(h),l=String(h).normalize("NFC").toLowerCase().trim();if(!p||/^(ket qua|ly do|gia tri sau|chon( \(1|$))/.test(p))return"";if(/^(diem|gia tri|muc (can|do)|uu tien|quan trong|loi nhuan|loi ich|lai\b)/.test(p)||p===plain(T.val))return"diem";if(l.startsWith("cần")||/^(can (co|mon|du an|viec)|phu thuoc)/.test(p))return"can";if(/^(trung|loai tru)/.test(p))return"trung";if(/^ghim/.test(p))return"ghim";if(/^(da (duyet|chon)|ban (chon|dinh))/.test(p)||p===plain(T.ap))return"duyet";if(/^(ma|id|stt)\b/.test(p))return"ma";if(/^(ten|mon|viec|du an|san pham|mat hang|lo hang|hang muc|noi dung)/.test(p))return"ten";return"?"} // Định nghĩa hàm kind để tái sử dụng
function load(R,from){const no=t=>{msg(t+" Dữ liệu cũ được giữ nguyên.",1);return false};R=R.map(r=>r.map(typed)).filter(r=>r.some(c=>c!==""));if(!R.length)return no("Không có dữ liệu nào để nạp."); // Định nghĩa hàm load để tái sử dụng
 const h=R.slice(0,8).findIndex(r=>{const k=r.map(kind);return k.includes("ten")&&k.includes("diem")});if(h<0)return no(`Không thấy dòng tiêu đề. Bảng cần một cột "Tên", một cột "${T.val}" và ít nhất một cột số cho giới hạn, ví dụ "Tiền (nghìn đ)".`);
 const H=R[h],K=H.map(kind),ix={};F.forEach(c=>ix[c]=K.indexOf(c));let B=R.slice(h+1);const cap=B.find(r=>r.slice(0,3).some(c=>/^(gioi han|toi da)$/.test(plain(c))));B=B.filter(r=>r!==cap&&!/^tong/.test(plain(r[0]))); // Khai báo hàm H bằng biến hằng
 if(!B.length)return no("Chỉ thấy tiêu đề, chưa có dòng nào.");if(B.length>300)return no(`Bảng có ${B.length} dòng, tối đa là 300.`); // Kiểm tra điều kiện trước khi chạy nhánh bên trong
 const rc=[],skip=[];H.forEach((t,i)=>{if(K[i]!=="?")return;const q=B.map(r=>r[i]??"").filter(z=>z!=="");q.length&&q.filter(z=>Number.isFinite(num(z))).length>=q.length/2?rc.push(i):skip.push(t)}); // Khai báo hàm rc bằng biến hằng
 if(!rc.length)return no("Không thấy cột số nào để làm giới hạn, ví dụ tiền, giờ hoặc khối lượng.");if(rc.length>8)return no(`Có ${rc.length} cột giới hạn, tối đa là 8.`);
 const res=rc.map(i=>{const m=/^(.*?)\s*\(([^)]*)\)\s*$/.exec(H[i]),n=m?m[1]:H[i],old=D.res.find(q=>plain(q.n)===plain(n));return {n,u:m?m[2]:old?.u||"",b:(cap&&cap[i])||old?.b||""}});
 const g=(r,c)=>ix[c]<0?"":r[ix[c]]??"",N={res,san:D.san,sw:0,demo:false,adv:D.adv||["can","trung"].some(c=>B.some(r=>g(r,c)!=="")),rows:B.map((r,j)=>({...Object.fromEntries(F.map(c=>[c,g(r,c)])),ma:g(r,"ma")||pad2(j+1),a:rc.map(i=>r[i]===""||r[i]==null?"0":r[i])}))}; // Khai báo hàm g bằng biến hằng
 const {err}=compile({...N,res:N.res.some(q=>q.b!=="")?N.res:N.res.map((q,i)=>i?q:{...q,b:"0"})});if(err.length){msg(`Chưa nạp ${from}, dữ liệu cũ được giữ nguyên. Cần sửa:\n${err.slice(0,6).join("\n")}${err.length>6?`\nvà ${err.length-6} lỗi khác.`:""}`,1);return false} // Khai báo hàm xử lý
 snap();S.docs[S.cur]=N;full();const thieu=res.filter(q=>q.b==="").map(q=>q.n);msg(`Đã nạp ${B.length} ${T.noun} từ ${from}.${thieu.length?` Hãy điền mức tối đa cho: ${thieu.join(", ")}.`:""}${skip.length?` Bỏ qua cột chữ: ${skip.join(", ")}.`:""}`);return true} // Biến đổi từng phần tử trong mảng sang dạng mới
$("duLoad").onclick=()=>{if(load(csv($("duTxt").value),"ô dán")){$("duTxt").value="";$("duBox").hidden=true}}; // Gắn bộ lắng nghe sự kiện thao tác của người dùng
const lib={},js=u=>lib[u]||(lib[u]=new Promise((k,x)=>{const tr=(v,cuoi)=>{const s=document.createElement("script");s.src=v;s.onload=k;s.onerror=()=>{s.remove();if(!cuoi)tr(u,1);else{delete lib[u];x(new Error("mạng"))}};document.head.append(s)};tr("vendor/"+u.split("/").pop(),0)}));
const XL="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",PM="https://cdn.jsdelivr.net/npm/pdfmake@0.2.12/build/";
$("duFileB").onclick=()=>$("duFile").click();
$("duFile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;if(f.size>5e6){msg("Tệp lớn hơn 5 MB. Dữ liệu cũ được giữ nguyên.",1);return}
 try{if(/\.xlsx?$/i.test(f.name)){msg("Đang đọc tệp Excel");await js(XL);const w=XLSX.read(await f.arrayBuffer()),s=w.Sheets[w.SheetNames[0]];load(XLSX.utils.sheet_to_json(s,{header:1,raw:true,defval:""}),"tệp "+f.name)}else load(csv(await f.text()),"tệp "+f.name)}catch(x){msg("Không đọc được tệp này. Hãy thử lưu lại dạng .xlsx hoặc .csv. Dữ liệu cũ được giữ nguyên.",1)}}; // Thử chạy đoạn lệnh có thể phát sinh lỗi

/* báo cáo */
const m2=t=>$("duMsg2").textContent=t,today=()=>new Date().toLocaleDateString("vi-VN"),rh=q=>(q.n||"Giới hạn")+(q.u?` (${q.u})`:""); // Khai báo hàm m2 bằng biến hằng
const HD=()=>["Mã","Tên",T.val,...D.res.map(rh),"Cần có","Trùng với",T.ap,"Ghim"],cell=(z,d)=>{const k=num(z,d);return Number.isFinite(k)?k:z},RW=r=>[r.ma,r.ten,cell(r.diem,1),...D.res.map((_,i)=>cell(r.a[i]??"")),r.can,r.trung,r.duyet,r.ghim];
function lines(){const {M,opt:o}=Z,x=o.x,a=appr(),L=[`${T.t}, ngày ${today()}`];if(D.demo)L.push("Dữ liệu mẫu, giả lập.");L.push($("duH").textContent+". "+$("duS").textContent,...use(M,x).map((u,i)=>`${rn(i)}: ${nf(u,2)}/${nf(M.b[i],2)} ${rs(i).u}`));if(floor())L.push(`Điểm sàn: ${D.san}`);L.push("");D.rows.forEach((r,j)=>L.push(`${x[j]?"Chọn":"Không"}: ${nmr(r)}. ${reason(j)}`));if(a.some(Boolean)){const[p,q]=diff(x,a),e=broke(M,a);L.push("",`${T.ap}: tổng ${nf(sum(M.v,a),2)}${e.length?" ("+e.join("; ")+")":""}`,`Nên thêm: ${p.join(", ")||"không có"}`,`Nên bỏ: ${q.join(", ")||"không có"}`)}return L} // Định nghĩa hàm lines để tái sử dụng
const ready=()=>{if(Z?.opt?.x)return true;m2("Chưa có kết quả để báo cáo. Hãy sửa dữ liệu ở phía trên trước.");return false}; // Khai báo hàm ready bằng biến hằng
const copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t);m2(ok)}catch(e){$("duBox").hidden=false;$("duTxt").value=t;m2("Trình duyệt không cho sao chép tự động. Nội dung đã đặt vào ô dán ở phía trên.")}}; // Khai báo hàm copy bằng biến hằng
$("duCp").onclick=()=>ready()&&copy(lines().join("\n"),"Đã sao chép báo cáo.");
$("duCt").onclick=()=>ready()&&copy([["Kết quả",...HD(),"Lý do"],...D.rows.map((r,j)=>[Z.opt.x[j]?"Chọn":"Không",...RW(r).map(z=>typeof z==="number"?vn(z):z),reason(j)])].map(r=>r.map(z=>String(z).replace(/[\t\n]/g," ").replace(/^[=+@]/,"'$&")).join("\t")).join("\n"),"Đã sao chép bảng. Mở Excel hoặc Google Sheets rồi dán.");
async function give(name,make){m2("Đang tạo tệp");try{const data=await make();await dl.save({filename:name,data});m2("Đã tạo "+name+".")}catch(e){m2(e?.code==="declined"?"Bạn đã hủy tải tệp.":e?.message==="mạng"?"Không tải được thư viện tạo tệp. Kiểm tra mạng rồi thử lại.":"Không lưu được tệp ở đây. Hãy dùng hai nút sao chép.")}} // Định nghĩa hàm give để tái sử dụng
const book=w=>new Blob([XLSX.write(w,{type:"array",bookType:"xlsx"})]),fit=(s,w)=>{s["!cols"]=w.map(z=>({wch:z}));return s},cn=i=>String.fromCharCode(65+i); // Khai báo hàm book bằng biến hằng
$("duTpl").onclick=()=>give("mau-nhap-lieu.xlsx",async()=>{await js(XL);const w=XLSX.utils.book_new(),q=D.rows.length?D.rows:sample("mua").rows.map(r=>({...r,a:D.res.map((_,i)=>i?"0":r.a[0])}));XLSX.utils.book_append_sheet(w,fit(XLSX.utils.aoa_to_sheet([HD(),...q.slice(0,3).map(r=>RW({...r,can:"",trung:"",duyet:"",ghim:""})),["","Giới hạn","",...D.res.map(q=>cell(q.b))]]),[8,34,12,...D.res.map(()=>18),14,14,14,18]),"Dữ liệu");return book(w)}); // Gắn bộ lắng nghe sự kiện thao tác của người dùng
$("duX").onclick=()=>ready()&&give("bao-cao-lua-chon.xlsx",async()=>{await js(XL);const {M,opt:o}=Z,x=o.x,w=XLSX.utils.book_new(),n=D.rows.length,k=D.res.length;
 const s=XLSX.utils.aoa_to_sheet([["Chọn (1/0)",...HD(),"Giá trị sau điểm sàn","Lý do"],...D.rows.map((r,j)=>[x[j],...RW(r),M.v[j],reason(j)]),[]]),row=n+3,put=(c,v)=>s[cn(c)+row]={t:"n",v,f:`SUMPRODUCT($A$2:$A$${n+1},${cn(c)}2:${cn(c)}${n+1})`};s["A"+row]={t:"s",v:"Tổng đã chọn"};s["A"+(row+1)]={t:"s",v:"Tối đa"};put(8+k,o.val);D.res.forEach((q,i)=>{const col=D.rows.map(r=>num(r.a[i]??""));if(col.every(Number.isFinite))put(4+i,sum(col,x));const c=num(q.b);if(Number.isFinite(c))s[cn(4+i)+(row+1)]={t:"n",v:c}});s["!ref"]=`A1:${cn(9+k)}${row+1}`;XLSX.utils.book_append_sheet(w,fit(s,[14,8,36,12,...D.res.map(()=>16),12,12,14,12,20,80]),"Kết quả"); // Khai báo hàm s bằng biến hằng
 XLSX.utils.book_append_sheet(w,fit(XLSX.utils.aoa_to_sheet(lines().map(l=>[l])),[110]),"Giải trình");XLSX.utils.book_append_sheet(w,fit(XLSX.utils.aoa_to_sheet([[rh(rs(Z.sw)),"Tổng tối ưu","Đã chứng nhận","Được chọn"],...LV.map((p,i)=>[M.b[Z.sw]*p/100,Z.lv[i]?.val??"",Z.lv[i]?.sure?"có":"chưa",Z.lv[i]?.x?code(Z.lv[i].x).join(", "):""])]),[22,16,16,90]),"Độ nhạy");return book(w)});
$("duP").onclick=()=>ready()&&give("bao-cao-lua-chon.pdf",async()=>{await js(PM+"pdfmake.min.js");await js(PM+"vfs_fonts.js");const {M,R,opt:o}=Z,x=o.x,L=lines(),e0=L.indexOf(""),cut=L.indexOf("",e0+1),hd=t=>({text:t,bold:true,fillColor:"#1b2140",color:"#ffffff"}),wide=R.length>4; // Gắn bộ lắng nghe sự kiện thao tác của người dùng
 const doc={pageSize:"A4",pageOrientation:wide?"landscape":"portrait",pageMargins:[42,46,42,46],defaultStyle:{fontSize:10.5,lineHeight:1.2},footer:(p,c)=>({text:`${p}/${c}`,alignment:"center",fontSize:9}),content:[{text:"Báo cáo lựa chọn",fontSize:22,bold:true,margin:[0,0,0,6]},...L.slice(0,e0).map(t=>({text:t,margin:[0,0,0,3]})),{margin:[0,12,0,12],table:{headerRows:1,dontBreakRows:true,widths:[42,"*",44,...R.map(()=>52)],body:[["Kết quả","Tên và lý do",T.val,...R.map((_,i)=>rn(i))].map(hd),...D.rows.map((r,j)=>[x[j]?"Chọn":"Không",{stack:[{text:nmr(r),bold:true},{text:reason(j),fontSize:9}]},r.diem,...R.map((_,i)=>nf(M.A[i][j],2))].map(c=>({...(typeof c==="object"?c:{text:String(c)}),fillColor:x[j]?"#fff3c9":null})))]},layout:"lightHorizontalLines"},...(cut>0?L.slice(cut+1):[]).map(t=>({text:t,margin:[0,0,0,3]})),{text:`Nếu ${rn(Z.sw).toLowerCase()} thay đổi`,fontSize:14,bold:true,margin:[0,10,0,4]},{table:{widths:[90,60,"*"],body:[[rn(Z.sw),"Tổng","Được chọn"].map(hd),...LV.map((p,i)=>[nf(M.b[Z.sw]*p/100,1),Z.lv[i]?.x?nf(Z.lv[i].val,2):"",Z.lv[i]?.x?code(Z.lv[i].x).join(", "):""])]},layout:"lightHorizontalLines"}]}; // Khai báo hàm doc bằng biến hằng
 return new Promise((k,x)=>{try{pdfMake.createPdf(doc).getBlob(k)}catch(e){x(e)}})}); // Trả về đối tượng chứa các kết quả
Promise.resolve(window.claude?.use?.("downloads")).then(d=>{dl=d||null;if(dl)["duTpl","duX","duP"].forEach(i=>$(i).hidden=false)}).catch(()=>{}); // Duyệt qua từng phần tử trong mảng để xử lý

/* tranh: chợ, sân bay, bàn học và xưởng trên cùng một kệ */
const ic=(i,x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k}) translate(-60 -94)">${ICON[i]}</g>`; // Khai báo hàm ic bằng biến hằng
const vali=`<g transform="translate(40 116)"><path d="M26 0V-34H60V0" fill="none" stroke="${C.st}" stroke-width="6"/><path d="M0 0H86V100H0Z" fill="${C.te}"/><path d="M58 0H86V100H58Z" fill="${C.ted}"/><path d="M14 10V90M30 10V90M46 10V90M62 10V90M76 10V90" stroke="#46a2a0" stroke-width="3" opacity=".7"/><path d="M0 46H86V54H0Z" fill="${C.ye}"/><path d="M12 24h26v18H12z" fill="${C.iv}"/><path d="M16 38l8-10 6 6 4-4v8z" fill="${C.red}"/><circle cx="14" cy="105" r="7" fill="${C.ink}"/><circle cx="72" cy="105" r="7" fill="${C.ink}"/></g>`;
const lan=`<g transform="translate(168 150)"><path d="M12 14l10-40 16-6 6 40M52 10l8-46 14 2-4 46M34 6l-6-34h18l-2 34" fill="#f3e2b8"/><path d="M12 6q8-28 22-18t6 22z" fill="${C.gr}"/><circle cx="64" cy="-2" r="13" fill="${C.red}"/><path d="M6 10Q45-62 84 10" fill="none" stroke="#5d2a16" stroke-width="6"/><path d="M-4 10H94L82 76H8Z" fill="#c98b4b"/><path d="M62 10H94L82 76H58Z" fill="#a0662f"/><path d="M-2 24H92M1 40H89M4 56H86M20 10l6 66M45 10v66M70 10l-6 66" stroke="#5d2a16" stroke-width="2.4" opacity=".6"/></g>`;
const lich=`<g transform="translate(294 132)"><path d="M0 8H92V94H0Z" fill="${C.iv}"/><path d="M62 8H92V94H62Z" fill="${C.ivs}"/><path d="M0 8H92V30H0Z" fill="${C.red}"/><path d="M62 8H92V30H62Z" fill="${C.reds}"/><path d="M20 0V16M72 0V16" stroke="${C.ink}" stroke-width="6"/>${[0,1,2,3].map(i=>[0,1,2].map(j=>`<rect x="${9+i*20}" y="${38+j*18}" width="14" height="12" fill="${(i+j*3)%4===1?C.te:(i*2+j)%5===3?C.ye:"#c9b48a"}"/>`).join("")).join("")}</g>`;
$("duArt").innerHTML=`<path d="M0 30H640" stroke="#0c323b" stroke-width="4"/>${[83,213,340,466,590].map((x,i)=>`<path d="M${x} 30v${18+i%2*14}" stroke="#0c323b" stroke-width="3"/><path d="M${x-22} ${66+i%2*14}a22 22 0 0 1 44 0z" fill="${["#ffcf4a","#d8412f"][i%2]}"/><circle cx="${x}" cy="${68+i%2*14}" r="7" fill="#fff3c4"/><path d="M${x-16} ${70+i%2*14}L${x-60} 226H${x+60}L${x+16} ${70+i%2*14}Z" fill="#ffcf6a" opacity=".1"/>`).join("")}${vali}${lan}${lich}${ic(3,470,226,1.05)}${ic(1,588,226,.86)}<path d="M-10 226H650V250H-10Z" fill="#a4582c"/><path d="M-10 226H650V233H-10Z" fill="#cf8447"/>`;
window.DU={get:()=>S,start(d){S=tidy(d);if(!S)try{S=tidy(JSON.parse(localStorage.getItem(KEY)))||tidy(JSON.parse(localStorage.getItem(OLD)))}catch(e){}if(!S)S={cur:"mua",docs:{}};
 /* bảng chuyển từ khung chat ở trang chủ: đặt vào "Tạo từ đầu", bảng cũ vẫn Hoàn tác được */
 let tu=null;try{const z=JSON.parse(localStorage.getItem(CHAT));localStorage.removeItem(CHAT);if(z&&Date.now()-z.t<12e4)tu=tidyD(z.d)}catch(e){}
 if(tu){hist.push(JSON.stringify(S));S.cur="moi";S.docs.moi=tu}
 full();if(tu){save();msg("Đã chuyển bảng từ khung chat sang mục Tạo từ đầu. Bấm Hoàn tác để về bảng cũ.");$("duan").scrollIntoView()}}}; // Lưu hoặc đọc dữ liệu cục bộ; nhận bảng chuyển từ khung chat
} // Đóng khối lệnh / cấu trúc dữ liệu
