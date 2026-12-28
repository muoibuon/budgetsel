{
const IT=[{"name":"Nhà phồng","a":[270,9,13],"v":16,"s":[16,18,13]},{"name":"Máy in nhà","a":[270,6,19],"v":19,"s":[11,12,11]},{"name":"Pin mặt trời","a":[120,4,8],"v":12,"s":[5,9,11]},{"name":"Xe tự hành","a":[210,7,5],"v":16,"s":[10,11,21]},{"name":"Nhà kính","a":[160,9,12],"v":12,"s":[9,4,9]},{"name":"Máy lọc nước","a":[70,1,6],"v":10,"s":[12,10,10]},{"name":"Khoan băng","a":[190,3,9],"v":8,"s":[8,8,7]},{"name":"Trạm thời tiết","a":[50,1,2],"v":3,"s":[8,4,4]},{"name":"Drone","a":[30,2,3],"v":5,"s":[1,3,10]},{"name":"Tủ y tế","a":[50,2,1],"v":7,"s":[8,9,9]},{"name":"Ăng-ten","a":[90,2,6],"v":5,"s":[12,6,11]},{"name":"Phòng thí nghiệm","a":[130,4,6],"v":11,"s":[8,8,9]},{"name":"Lò sưởi","a":[80,1,4],"v":4,"s":[6,12,7]},{"name":"Đàn bầu","a":[10,2,1],"v":3,"s":[3,5,2]}];
const DEP=[[3,2],[4,5]],EXC=[[0,1]],CAP=[1000,28,50],UN=["kg","m³","giờ"],RN=["Khối lượng","Thể tích","Giờ lắp"];
const $=i=>document.getElementById(i),nf=z=>z.toLocaleString("vi-VN",{maximumFractionDigits:1}),cl=(z,a=0,b=1)=>Math.min(b,Math.max(a,z)),ez=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t; // Khai báo hàm $ bằng biến hằng
const P=makeProblem(IT,CAP,DEP,EXC),V=IT.map(t=>t.v),S=[0,1,2].map(k=>IT.map(t=>t.s[k]));
const G=greedy(P,V),T=[],O=solve(P,[V],{seed:G.x,trace:T}),R=solve(P,S,{seed:O.x}); // Khởi tạo mảng dữ liệu G
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,small=()=>innerWidth<=860; // Khai báo hàm calm bằng biến hằng
$("defs").innerHTML=ICON.map((s,i)=>`<symbol id="i${i}" viewBox="-6 -6 132 108" overflow="visible">${s}</symbol><g id="g${i}">${s}</g>`).join("");
const svgI=i=>`<svg viewBox="-6 -6 132 108" aria-hidden="true"><use href="#g${i}"/></svg>`;
const at=(i,x,y,k,r=0)=>`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${k.toFixed(3)}) translate(-60 -94)`; // Khai báo hàm at bằng biến hằng
const gauges=x=>P.A.map((a,i)=>{const u=total(a,x),b=P.b[i];return `<div class="ga${u>b?" over":u>=b*.97?" full":""}"><div><span>${RN[i]}</span><span>${nf(u)}/${nf(b)} ${UN[i]}</span></div><i><u style="width:${cl(u/b)*100}%"></u></i></div>`}).join("");
const hud=(el,x,lab)=>{const h=`<div class="num">${total(V,x)}</div><div class="lab">${lab}</div>${gauges(x)}`;if(el._h!==h){el._h=h;el.innerHTML=h}};

/* ---- 1. Vịnh chiều ---- */
const KF={x0:-60,x1:1660}; // Khởi tạo đối tượng (nhóm thông tin) KF
$("moBg").innerHTML=`<g data-k=".05"><circle cx="980" cy="560" r="190" fill="#ffe3a0" opacity=".25"/><circle cx="980" cy="560" r="130" fill="#ffe9b4" opacity=".45"/><circle cx="980" cy="560" r="84" fill="#fff3cf"/>${cloud(1240,210,1.9,"#8cc4b4","#4f978f",5)}${cloud(760,120,.9,"#5fa79c","#3a8580",8)}${cloud(1500,430,1.3,"#f8d294","#d98f55",4)}</g>
<g data-k=".1">${karst(11,{...KF,n:15,y:668,w:[90,170],h:[50,120],f:"#d98d6a",sh:"#c57b62"})}</g>
<g data-k=".17">${[[23,-60,640,5,[70,140]],[24,640,1660,7,[130,310]]].map(([sd,x0,x1,n,h])=>karst(sd,{x0,x1,n,h,y:680,w:[120,210],f:"#a8706a",sh:"#8a5a62",det:12,hi:"#c98c78",dk:"#744a58",g1:"#8f6f62",g2:"#6d5058",sw:2})).join("")}</g>
<path d="M0 676H1600V900H0Z" fill="#e58a55"/><path d="M0 760H1600V900H0Z" fill="#a8605a"/><path d="M760 676H1200L1330 900H640Z" fill="#ffd38a" opacity=".55"/>${waves(5,682,900,"#ffd9a0","#8b4a50")}
<g data-k=".26">${junk(560,716,.5)}${junk(1280,706,.38)}</g>
<g data-k=".36">${[[41,-120,520,3,[90,170]],[43,700,1700,4,[230,430]]].map(([sd,x0,x1,n,h])=>karst(sd,{x0,x1,n,h,y:740,w:[190,330],f:"#3d6b6c",sh:"#23474f",det:34,hi:"#7ba394",dk:"#16343d",g1:"#4c8a63",g2:"#255646",foam:"#ffd9a0",sw:3})).join("")}</g>
<g data-k=".5">${junk(300,806,1.05)}</g><g data-k=".6"><g fill="none" stroke="#1b4a50" stroke-width="4" stroke-linecap="round"><path d="M640 250q14-14 26 0q14-12 28 2M720 290q11-11 20 0q11-9 22 1M590 312q9-9 16 0q9-8 18 1M690 214q8-8 14 0q8-6 15 1"/></g></g>`;
$("padbox").innerHTML=`<svg viewBox="-480 -90 1120 870">${pad()}<g transform="translate(0 -36)">${shipSVG().replace(/<g class="flame">.*?<\/g>/,"")}</g><path d="M-480 742Q-300 722 -120 744T260 742 640 738V790H-480Z" fill="#7d4a52"/><g transform="translate(-480 742) scale(.7)">${waves(9,0,60,"#ffd9a0","#5e353f")}</g></svg>`;

/* ---- 2. Kho trong hang ---- */
$("khoBg").innerHTML=`<g data-k=".1" opacity=".55">${cave(77,250,"#17525a")}<g transform="translate(0 900) scale(1 -1)">${cave(31,150,"#17525a")}</g></g><g stroke="#123f49" stroke-width="3" fill="none" opacity=".7">${[...Array(16)].map((_,i)=>`<path d="M0 ${150+i*46}q400 ${(i%3-1)*36} 800 ${(i%2)*20}t800 ${(i%4)*-9}"/>`).join("")}</g><g data-k=".22">${cave(12,150,"#0c323b")}<g transform="translate(0 900) scale(1 -1)">${cave(5,110,"#0c323b")}</g></g><g data-k=".3">${lantern(520,96,.95)}${lantern(1000,66,.6,C.ye,C.yes)}${lantern(1440,74,.7)}${lantern(90,150,1)}</g>`; // Biến đổi từng phần tử trong mảng sang dạng mới
$("shelf").innerHTML=IT.map((t,i)=>`<div class="it" id="s${i}">${svgI(i)}<b></b><span>${t.name}</span><small>${t.v} điểm</small></div>`).join(""); // Biến đổi từng phần tử trong mảng sang dạng mới

/* ---- 3. Cuội xếp hàng ---- */
const cuoi=`<g id="cuoi" transform="translate(-196 -126)"><path d="M70 74h30v26H70z" fill="${C.std}"/><path d="M36 20h70v62H36z" fill="${C.ye}"/><path d="M84 20h22v62H84z" fill="${C.yes}"/><path d="M46 32h46v24H46z" fill="${C.ink}"/><path d="M56 47q5-9 10 0M74 47q5-9 10 0" stroke="${C.gl}" stroke-width="4" fill="none"/><path d="M58 68h28" stroke="${C.ink}" stroke-width="4"/><path d="M70 20V4" stroke="${C.std}" stroke-width="4"/><circle cx="70" cy="2" r="7" fill="${C.red}"/><path d="M106 50h24v26" stroke="${C.std}" stroke-width="7" fill="none"/><path d="M122 76h16v10h-16z" fill="${C.red}"/></g>`; // Khai báo biến hằng cuoi
$("tlBg").innerHTML=`<circle cx="1180" cy="520" r="105" fill="#ffe2a8"/>${cloud(1000,240,1.7,"#f4c894","#c98557",4)}${cloud(1420,330,1.3,"#f7d5a2","#d0915e",9)}${cloud(700,360,1.2,"#f2bd86","#c27d52",6)}<g data-k=".1">${karst(63,{...KF,n:12,y:700,w:[110,200],h:[90,270],f:"#b8705c",sh:"#985a55",det:10,hi:"#d28d70",dk:"#7f4a4c",g1:"#94705c",g2:"#77504e",sw:2})}</g><path d="M0 696H1600V900H0Z" fill="#c4694a"/>${waves(8,704,800,"#ffcf94","#8c4541")}<path d="M0 800H1600V900H0Z" fill="#6f4a3c"/><path d="M0 800H1600V814H0Z" fill="#c79a68"/>${[...Array(27)].map((_,i)=>`<path d="M${i*62} 814v90" stroke="#50332b" stroke-width="3"/>`).join("")}<g data-k=".25">${cave(14,130,"#1d3c44")}<path d="M-20 -20H190Q120 210 176 420T90 900H-20Z" fill="#1d3c44"/><path d="M-20 -20H110Q60 230 104 470T30 900H-20Z" fill="#122c34"/></g>`;
const slot=k=>[94+(k%3)*56,272+Math.floor(k/3)*60];
const seq=[];G.log.forEach(l=>l.ok?l.add.forEach(j=>seq.push({j,ok:true})):seq.push({j:l.j,ok:false}));
{let k=0;seq.forEach(q=>{if(q.ok)q.k=k++})} // Duyệt qua từng phần tử trong mảng để xử lý
const slotOf={};seq.forEach(q=>{if(q.ok)slotOf[q.j]=q.k}); // Khai báo hàm slotOf bằng biến hằng
const HOT=[2600];
$("ship1").innerHTML=`<path d="M-3000 -50H3000" stroke="#3a2018" stroke-width="5"/>${cuoi}${shipSVG()}${seq.map(q=>`<g id="q${q.j}"><path d="M60 94V-20" stroke="#3a2018" stroke-width="3" class="rp"/><use href="#g${q.j}"/></g>`).join("")}`;
function drawGreedy(s){const u=cl((s-.15)/2.55)*(seq.length+3.2),x=Array(14).fill(0),box=$("ship1").getBoundingClientRect(),un=720/box.height,L=-(box.left*un)-90,Rr=(innerWidth-box.left)*un+90;
 seq.forEach((q,i)=>{const t=cl((u-i)/3.2),g=$("q"+q.j),h=150;let X,Y,k=.95,rp=1;
  if(t<.42){X=mix(L,h,ez(t/.42));Y=62}
  else if(q.ok){const z=ez(cl((t-.42)/.5)),[a,b]=slot(q.k);X=mix(h,a,z);Y=mix(62,b,z);k=mix(.95,.42,z);rp=0;if(z>.96)x[q.j]=1} // Kiểm tra điều kiện phụ nếu nhánh trên không đúng
  else{const z=ez((t-.42)/.58);X=mix(h,Rr,z);Y=62-Math.sin(z*9)*4} // Nhánh xử lý ngược lại khi điều kiện không thỏa mãn
  g.setAttribute("transform",at(q.j,X,Y,k));g.firstChild.style.display=rp?"":"none";g.style.display=t<=0||(!q.ok&&t>=1)?"none":""});
 hud($("hud1"),x,"điểm của Cuội")}

/* ---- 4. Chòm sao ---- */
$("csBg").innerHTML=`<g data-k=".04">${stars(17,420,1600,760)}<g fill="#8e94d8" opacity=".5">${(()=>{const r=rng(51);return [...Array(420)].map(()=>{const x=r()*1700-50,w=(r()+r()+r()-1.5)*110;return `<circle cx="${f1(x)}" cy="${f1(560-x*.33+w)}" r="${f1(.6+r()*1.8)}"/>`}).join("")})()}</g></g><g data-k=".08"><circle cx="150" cy="150" r="86" fill="#fff1c9" opacity=".1"/><circle cx="150" cy="150" r="60" fill="#ffeec2"/><path d="M150 90a60 60 0 0 1 0 120a78 78 0 0 0 0-120z" fill="#ecd49a"/><circle cx="130" cy="140" r="11" fill="#ecd49a"/><circle cx="146" cy="176" r="7" fill="#ecd49a"/></g><g data-k=".14">${karst(29,{...KF,n:12,y:850,w:[120,210],h:[60,200],f:"#2c3070",sh:"#232760"})}</g><path d="M0 846H1600V900H0Z" fill="#232760"/>${waves(3,850,900,"#8087cc","#181b48")}<g data-k=".26">${karst(47,{...KF,n:7,y:884,w:[190,330],h:[60,210],f:"#15183f",sh:"#0e1030",det:14,hi:"#2c3070",dk:"#0a0c26",g1:"#1b2050",g2:"#0c0e2a",sw:2})}</g><g transform="translate(1290 716) scale(.2)">${shipSVG().replace(/<g class="flame">.*?<\/g>/,"")}</g><g>${junk(980,872,.42,"#4a2a4a","#2f1b38")}<circle cx="988" cy="862" r="16" fill="#ffcf6a" opacity=".25"/><circle cx="988" cy="862" r="4" fill="#ffe08a"/></g>`;
const kids=T.map(()=>[]);T.forEach(n=>{if(n.parent>=0)kids[n.parent].push(n.id)}); // Khai báo hàm kids bằng biến hằng
{let c=0;(function lay(i){if(!kids[i].length){T[i].x=c++;return}kids[i].forEach(lay);T[i].x=kids[i].reduce((s,k)=>s+T[k].x,0)/kids[i].length})(0);T.leaves=c}
const star=(r,q=.42,n=5)=>{let d="";for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,R=i%2?r*q:r;d+=(i?"L":"M")+f1(Math.cos(a)*R)+" "+f1(Math.sin(a)*R)}return d+"Z"};
const goldPath=new Set();{let n=T.filter(t=>t.kind==="new").pop();while(n){goldPath.add(n.id);n=T[n.parent]}} // Khai báo hàm goldPath bằng biến hằng
let TE=[];
function layTree(){const el=$("tree"),W=el.clientWidth||600,H=el.clientHeight||400,X=n=>8+n.x/(T.leaves-1)*(W-16),r=rng(9),Y=n=>8+n.depth/14*(H-16),sm=small()?.72:1; // Định nghĩa hàm layTree để tái sử dụng
 T.forEach(n=>{n.X=X(n)+(r()-.5)*7*sm;n.Y=Y(n)+(r()-.5)*9*sm}); // Duyệt qua từng phần tử trong mảng để xử lý
 el.innerHTML=(small()?"":O.order.map((j,d)=>`<text x="${W}" y="${f1(8+(d+.62)/14*(H-16))}" text-anchor="end" fill="#aab0ea" font-size="14">${IT[j].name}?</text>`).join(""))+T.map(n=>n.parent<0?"":`<path class="e" d="M${f1(T[n.parent].X)} ${f1(T[n.parent].Y)}L${f1(n.X)} ${f1(n.Y)}" stroke="#8f97e6" stroke-width="1.6"/>`).join("")+T.map(n=>`<g class="n" transform="translate(${f1(n.X)} ${f1(n.Y)}) scale(${sm})">${n.kind==="cut"?`<circle r="6" fill="#e8604c"/><path d="M-2.6-2.6L2.6 2.6M2.6-2.6L-2.6 2.6" stroke="#fff" stroke-width="1.6"/>`:n.kind==="new"?`<circle r="19" fill="#ffcf4a" opacity=".22"/><path d="${star(14)}" fill="#ffcf4a"/>`:n.kind==="leaf"?`<circle r="4" fill="#aab0ea"/>`:`<path d="${star(8,.34,4)}" fill="#fff6dc"/>`}</g>`).join("")+`<circle id="now" r="${14*sm}" fill="none" stroke="#fff" stroke-width="2"/>`; // Biến đổi từng phần tử trong mảng sang dạng mới
 const e=[...el.querySelectorAll(".e")],g=[...el.querySelectorAll(".n")];TE=T.map((n,i)=>({g:g[i],e:i?e[i-1]:null}));lastN=-2} // Khai báo hàm e bằng biến hằng
let lastN=-2;
function drawTree(s){const u=Math.round(cl((s+.35)/2.75)*(T.length-1)),done=s>2.55,key=done?-1:u;if(key===lastN)return;lastN=key;
 T.forEach((n,i)=>{const on=i<=u,gold=done&&goldPath.has(i);TE[i].g.style.opacity=on?(done&&!gold&&n.kind!=="new"?.45:1):0;if(TE[i].e){TE[i].e.style.opacity=on?(gold?1:done?.25:.6):0;TE[i].e.setAttribute("stroke",gold?"#ffcf4a":"#8f97e6");TE[i].e.setAttribute("stroke-width",gold?4:1.6)}}); // Duyệt qua từng phần tử trong mảng để xử lý
 const n=T[u],c=$("now");c.setAttribute("cx",n.X);c.setAttribute("cy",n.Y);c.style.display=done?"none":"";
 $("say").innerHTML=`<span>Ngôi sao <span class="num" style="min-width:0">${u+1}</span></span><span>Tốt nhất <span class="num" style="min-width:0">${n.best}</span></span><span>${done?"Không còn nhánh nào có thể vượt 83":n.kind==="cut"?`Cận trên ${nf(n.ub)} không vượt ${n.best}: tắt nhánh`:n.kind==="new"?`Kỷ lục mới: ${n.val} điểm`:n.item<0?`Cận trên ${nf(n.ub)}: đáng tìm tiếp`:`${n.dec?"Mang":"Để lại"} ${IT[n.item].name.toLowerCase()}, cận trên ${nf(n.ub)}`}</span>`}

/* ---- 5. Cất cánh ---- */
const DK={...KF,det:0}; // Khởi tạo đối tượng (nhóm thông tin) DK
$("bay").innerHTML=`<circle cx="430" cy="600" r="80" fill="#fff0cf"/><circle cx="430" cy="600" r="130" fill="#fff0cf" opacity=".35"/>${karst(71,{...KF,n:14,y:690,w:[100,190],h:[70,220],f:"#c98a86",sh:"#b07580"})}${karst(83,{...KF,n:9,y:704,w:[150,260],h:[120,330],f:"#7c6a86",sh:"#5f5273",det:16,hi:"#a68a9c",dk:"#4a3f60",g1:"#6b7a7c",g2:"#4a5666",sw:2})}<path d="M0 700H1600V900H0Z" fill="#c97a70"/><path d="M0 790H1600V900H0Z" fill="#6d5a78"/>${waves(6,706,900,"#ffd8b8","#5a4668")}${junk(330,770,.8)}${junk(690,740,.45)}${junk(1480,752,.55)}`; // Cập nhật nội dung hiển thị lên giao diện
{const r=rng(37);let c="";for(let i=0;i<26;i++){const y=1500+i*105+r()*60,q=(y-1500)/2700;c+=cloud(Math.round(r()*1600),Math.round(y),1+r()*1.7,q<.4?"#9fd0d6":q<.75?"#d7ebdc":"#fdeccb",q<.4?"#5b9fb0":q<.75?"#93c2bd":"#e2b585",i+2)}
$("skyFar").innerHTML=`<g opacity=".9">${stars(91,360,1600,1500)}</g>${c}`;$("skyFar").setAttribute("preserveAspectRatio","xMidYMax slice")} // Cập nhật thuộc tính của thẻ giao diện hoặc SVG
$("ship2").innerHTML=`<g id="padIn" transform="translate(0 36)">${pad()}</g><g id="sh2">${shipSVG()}${[...Array(14).keys()].map(j=>`<g id="w${j}"><use href="#g${j}"/></g>`).join("")}</g>`;
const outs=[...Array(14).keys()].filter(j=>G.x[j]&&!O.x[j]),ins=[...Array(14).keys()].filter(j=>!G.x[j]&&O.x[j]); // Khai báo hàm outs bằng biến hằng
$("smoke").innerHTML=[...Array(22)].map((_,i)=>`<g class="sm">${cloud(0,0,1,i%3?"#fdebd0":"#f6d3ae",i%3?"#d9ab86":"#c98f6b",i+40)}</g>`).join("");
const SM=[...$("smoke").querySelectorAll(".sm")]; // Lấy phần tử giao diện HTML gán vào SM
function drawLaunch(s){const a=cl((s+.15)/.75),x=G.x.slice(); // Định nghĩa hàm drawLaunch để tái sử dụng
 for(let j=0;j<14;j++){const g=$("w"+j);let show=true,X,Y,k=.42;
  if(G.x[j]){[X,Y]=slot(slotOf[j]);const o=outs.indexOf(j);if(o>=0){const z=ez(cl(a*2-o*.25));X-=z*(330+o*110);Y=mix(Y,600,z);k=mix(.42,.95,z);if(z>.1)x[j]=0;if(s>1.7)show=false}} // Kiểm tra điều kiện trước khi chạy nhánh bên trong
  else if(ins.includes(j)){[X,Y]=slot(slotOf[outs[0]]);const z=ez(cl(a*2-1));X+=(1-z)*420;Y=mix(560,Y,z);k=mix(1.15,.42,z);show=z>0;if(z>.95)x[j]=1}else show=false;
  g.style.display=show?"":"none";if(show)g.setAttribute("transform",at(j,X,Y,k))} // Cập nhật thuộc tính của thẻ giao diện hoặc SVG
 hud($("hud2"),x,"điểm");
 const H=$("catcanh").firstElementChild.clientHeight,l=cl((s-1.75)/2.6),up=ez(cl(l*1.15-.05)),fire=cl((s-1.55)/.25);
 $("world").style.transform=`translate3d(0,${up*4.2*H}px,0)`; // Thực thi bước xử lý logic tiếp theo của hàm
 $("padIn").setAttribute("transform",`translate(0 ${36+up*4.2*H*(720/$("ship2").clientHeight||1)})`); // Cập nhật thuộc tính của thẻ giao diện hoặc SVG
 const sk=calm?0:Math.sin(s*160)*3*fire*(1-l*.7),lift=-Math.sin(Math.min(1,l*3)*Math.PI/2)*30;
 $("sh2").setAttribute("transform",`translate(${f1(sk)} ${f1(lift*fire)})`);
 const fl=$("sh2").querySelector(".flame");fl.style.display=fire>0?"block":"none";fl.setAttribute("transform",`translate(0 ${640*(1-fire*(1+.12*Math.sin(s*90)))}) scale(1 ${fire*(1+.12*Math.sin(s*90))})`); // Lấy phần tử giao diện HTML gán vào fl
 const sb=$("ship2").getBoundingClientRect(),sc=Math.max(innerWidth/1600,H/900),cx=800+(sb.left+sb.width/2-innerWidth/2)/sc,r=rng(5);
 SM.forEach((g,i)=>{const q=r(),dir=(i%2?1:-1),t=cl((s-1.6-q*.25)/1),y=856-q*70+up*4.2*H/sc;g.style.display=t>0&&up<.4?"":"none";g.setAttribute("transform",`translate(${f1(cx+dir*(30+t*(180+q*760)))} ${f1(y)}) scale(${(.3+t*(1.6+q*1.8)).toFixed(2)})`)}); // Duyệt qua từng phần tử trong mảng để xử lý
 $("hud2").style.opacity=s>1.8?0:1} // Thực thi bước xử lý logic tiếp theo của hàm

/* ---- 6. Đường bay ---- */
const sweep=(i,a,b,st)=>{const q=[];for(let c=a;c<=b+1e-9;c+=st){const k=CAP.slice();k[i]=c;q.push([c,solve(makeProblem(IT,k,DEP,EXC),[V]).val])}return q};
const CV=[{i:0,q:sweep(0,500,2000,20),t:"Điểm tối ưu theo sức chở (kg)"},{i:1,q:sweep(1,14,56,1),t:"Điểm tối ưu theo thể tích khoang (m³)"}]; // Khởi tạo mảng dữ liệu CV
$("htBg").innerHTML=`<g data-k=".03">${stars(33,520,1600,900)}</g><g data-k=".12" id="earth"><circle cx="180" cy="900" r="330" fill="#7fd0e6" opacity=".12"/><circle cx="180" cy="900" r="290" fill="#2f86a8"/><path d="M180 610a290 290 0 0 1 0 580a360 360 0 0 0 0-580z" fill="#1c5274"/><g fill="#5b9a55"><path d="M40 720q60-50 110-20t40 70-60 40-40 60-60-30 10-120z"/><path d="M240 690q50 0 70 40t-20 60-60-20-10-60 20-20z"/><path d="M200 850q60-20 90 20t-30 60-70-10 10-70z"/></g><g stroke="#e9f6f4" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"><path d="M0 760q70-26 130-4M70 690q60-24 110-12M210 790q60-20 120 6M110 830q60-16 110 4M300 700q30 8 50 24"/></g></g><g data-k=".06"><circle cx="1330" cy="150" r="26" fill="#d8cfa8"/><path d="M1330 124a26 26 0 0 1 0 52a34 34 0 0 0 0-52z" fill="#a89a70"/></g><g id="mars"><circle r="100" fill="#d98b4a"/><path d="M0-100A100 100 0 0 1 0 100A130 130 0 0 0 0-100Z" fill="#b9663a"/><g fill="#b9663a" opacity=".7"><path d="M-80 10q30-22 60-8t50-8 30 16-50 14-60 4-30-18z"/><circle cx="-34" cy="-44" r="9"/><circle cx="-12" cy="-58" r="6"/><circle cx="-54" cy="-22" r="7"/><circle cx="24" cy="52" r="12"/></g><path d="M-34-92Q0-78 34-92A100 100 0 0 0-34-92Z" fill="#fdeedd"/></g>`;
let cvOn=-1;
function drawCurve(s){const k=s<.62?0:1,c=CV[k],el=$("curve"),W=el.clientWidth,H=el.clientHeight,q=c.q,x0=q[0][0],x1=q[q.length-1][0],y0=40,y1=90,X=z=>(z-x0)/(x1-x0)*W,Y=z=>H-(z-y0)/(y1-y0)*H; // Định nghĩa hàm drawCurve để tái sử dụng
 if(cvOn!==k||el._w!==W+"x"+H){cvOn=k;el._w=W+"x"+H;$("curveT").textContent=c.t;let d="";q.forEach(([a,b],i)=>d+=i?`H${f1(X(a))}V${f1(Y(b))}`:`M${f1(X(a))} ${f1(Y(b))}`); // Kiểm tra điều kiện trước khi chạy nhánh bên trong
  el.innerHTML=[40,60,80].map(z=>`<path d="M0 ${f1(Y(z))}H${W}" stroke="#3a4080"/><text x="-8" y="${f1(Y(z)+5)}" text-anchor="end">${z}</text>`).join("")+(k?[14,28,42,56]:[500,1000,1500,2000]).map((z,i)=>`<text x="${f1(X(z))}" y="${H+26}" text-anchor="${i?i<3?"middle":"end":"start"}">${nf(z)}</text>`).join("")+`<path d="M${f1(X(CAP[c.i]))} 0V${H}" stroke="#aab0ea" stroke-dasharray="3 7"/><text x="${f1(X(CAP[c.i])+8)}" y="${H-10}">tàu Sao La</text><path d="${d}" fill="none" stroke="#7a83d8" stroke-width="2"/><path id="trail" d="${d}" fill="none" stroke="#ffcf4a" stroke-width="4" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1"/><g id="mini"><g transform="rotate(90) scale(.1) translate(-150 -330)">${shipSVG()}</g></g><text id="read" style="fill:#ffcf4a;font-weight:700;font-size:20px"></text>`; // Biến đổi từng phần tử trong mảng sang dạng mới
  el.querySelector(".flame").style.display="block"} // Thực thi bước xử lý logic tiếp theo của hàm
 const t=cl(k?(s-.68)/.55:(s+.35)/.8),n=Math.round(t*(q.length-1)),[a,b]=q[n]; // Khai báo biến hằng t
 /* độ dài đường bậc thang tới điểm n */let L=0,l=0;q.forEach(([p,v],i)=>{if(!i)return;L+=X(p)-X(q[i-1][0])+Math.abs(Y(v)-Y(q[i-1][1]));if(i===n)l=L});
 $("trail").setAttribute("stroke-dashoffset",1-(n?l/L:0));$("mini").setAttribute("transform",`translate(${f1(X(a))} ${f1(Y(b))})`);
 const rd=$("read");rd.textContent=`${nf(a)} ${UN[c.i]}: ${b} điểm`;rd.setAttribute("x",cl(X(a),90,W-90));rd.setAttribute("y",Y(b)-42);rd.setAttribute("text-anchor","middle"); // Khai báo biến hằng rd
 const f=cl((s-1.35)/.3);for(const e of[el,$("curveT")])e.style.opacity=1-f;
 const m=cl((s-.9)/1.55);$("mars").setAttribute("transform",`translate(${f1(mix(1440,800,ez(m)))} ${f1(mix(700,560,ez(m)))}) scale(${(.35+Math.pow(m,3.2)*13).toFixed(3)})`);$("earth").setAttribute("transform",`translate(${f1(-120*cl(s/2))} ${f1(260*cl((s+.5)/2.5))})`)}
$("curve").addEventListener("pointermove",e=>{const b=$("curve").getBoundingClientRect(),q=CV[cvOn].q,n=Math.round(cl((e.clientX-b.left)/b.width)*(q.length-1)),t=$("tip"),p=$("hanhtrinh").firstElementChild.getBoundingClientRect();t.style.display="block";t.textContent=`${nf(q[n][0])} ${UN[CV[cvOn].i]}: ${q[n][1]} điểm`;t.style.left=cl(e.clientX-p.left+14,0,p.width-190)+"px";t.style.top=e.clientY-p.top-44+"px"});
$("curve").addEventListener("pointerleave",()=>$("tip").style.display="none"); // Gắn bộ lắng nghe sự kiện thao tác của người dùng
$("senTab").innerHTML=`<table><tr><th>m³</th><th>điểm</th><th>kg</th><th>điểm</th></tr>${[20,24,28,32,40,56].map((z,i)=>{const w=[600,800,900,1000,1500,2000][i],p=CV[0].q.find(t=>t[0]===w);return `<tr><td>${z}</td><td>${CV[1].q.find(t=>t[0]===z)[1]}</td><td>${nf(w)}</td><td>${p[1]}</td></tr>`}).join("")}</table>`; // Biến đổi từng phần tử trong mảng sang dạng mới

/* ---- 7. Sao Hỏa ---- */
const RC=["#c06a3c","#8a4227","#e39a5e","#8a4227"]; // Khởi tạo mảng dữ liệu RC
const spot=[[0,700,735,1.5],[1,700,735,1.6],[2,880,700,1.15],[3,1030,800,1.35],[4,860,830,1.3],[5,560,790,1.1],[6,1240,720,1.45],[7,1130,690,.95],[8,1180,600,.85],[9,900,810,.75],[10,1390,730,1.2],[11,1190,830,1.1],[12,770,820,.8],[13,650,850,.85]]; // Khởi tạo mảng dữ liệu spot
const dust=(sd,c,n)=>{const r=rng(sd);let s="";for(let i=0;i<n;i++)s+=cloud(Math.round(r()*2600-300),Math.round(180+r()*720),1.6+r()*3,c[i%2],c[2],i+sd);return s}; // Khai báo hàm dust bằng biến hằng
$("shBg").innerHTML=`<g id="day"><circle cx="1050" cy="300" r="46" fill="#fff2d4"/><circle cx="1050" cy="300" r="90" fill="#fff2d4" opacity=".25"/>${cloud(1330,190,1.5,"#eab27c","#c98352",3)}${cloud(620,250,1.8,"#e5a86f","#c27a4a",7)}</g>
<g id="nite" opacity="0"><path d="M0 0H1600V900H0Z" fill="#171a42"/>${stars(65,360,1600,620)}<path transform="translate(980 210)" d="M-30-6Q-24-28 2-26T34-4 14 24-24 20-30-6Z" fill="#d9c7ad"/><path transform="translate(980 210)" d="M8-25Q34-22 34-4T14 24Q20 0 8-25Z" fill="#a08c78"/><circle cx="1290" cy="140" r="11" fill="#d9c7ad"/></g>
<g data-p=".06"><path d="M200 640Q520 600 700 452L760 440 830 452Q1010 600 1420 640Z" fill="#cf8450"/><path d="M790 444L830 452Q1010 600 1420 640H980Q880 560 790 444Z" fill="#bb7044"/><path d="M700 452q60 20 130 0" stroke="#a65c36" stroke-width="5" fill="none"/></g>
<g data-p=".12">${mesa(19,{n:6,y:652,w:[210,380],h:[90,230],f:"#c2683c",sh:"#a1512f",ln:"#8f452a"})}</g>
<g data-p=".22">${dune(7,640,30,"#cf7a45","#b4622f",9,-700)}${crater(420,712,120,["#b4622f","#96482a","#e0935c"])}${crater(1420,690,90,["#b4622f","#96482a","#e0935c"])}${rocks(13,60,670,760,RC,-600,1900)}</g>
<g data-p=".5" id="base">${dune(21,712,26,"#c0683a","#9f4f2b",11,-1700)}<g id="gone"><path d="M-120 838Q300 780 1030 806" stroke="#8a4227" stroke-width="7" stroke-dasharray="20 15" fill="none"/><ellipse cx="-90" cy="800" rx="130" ry="14" fill="#7d3a22" opacity=".55"/><g transform="translate(-180 470) scale(.5)">${shipSVG().replace(/<g class="flame">.*?<\/g>/,"")}</g></g>${spot.slice().sort((a,b)=>a[2]-b[2]).map(([j,x,y,k])=>`<g class="eq" id="e${j}"><ellipse cx="${x+k*16}" cy="${y+3}" rx="${k*56}" ry="${k*8}" fill="#7d3a22" opacity=".55"/><g transform="${at(j,x,y,k)}"><use href="#g${j}"/></g></g>`).join("")}</g>
<path id="shade" d="M-10 0H1610V900H-10Z" fill="#171a42" opacity="0"/>
<g data-p=".7">${dune(35,862,20,"#8a4227","#6d3220",5,-1700)}${rocks(29,44,858,896,["#a6552f","#6d3220","#c97a48","#5d2a1a"],-1500,1900)}</g>
<g id="storm" opacity="0"><path d="M-10 0H1610V900H-10Z" fill="#c9763f" opacity=".5"/><g id="st1">${dust(3,["#d98d52","#c97a42","#a85a2e"],12)}</g><g id="st2">${dust(8,["#e8a869","#d6904f","#b4672f"],6)}</g></g>`;
const SC=["Ngày đẹp trời","Bão bụi","Đêm lạnh sâu","Hạ cánh lệch 40 km"];
let cmpK=-1; // Khai báo biến thay đổi được cmpK
function drawMars(s){const k=cl(Math.round(s),0,4),rob=s>3.55,sm=small(); // Định nghĩa hàm drawMars để tái sử dụng
 const storm=cl(1-Math.abs(s-1)*1.9),nite=cl(1.45-Math.abs(s-2)*2.1),off=ez(cl(1.25-Math.abs(s-3)*1.7)),shift=sm?-160+off*330:90;
 $("storm").setAttribute("opacity",storm.toFixed(3));$("storm").style.display=storm?"":"none";$("st1").setAttribute("transform",`translate(${f1(-900*(s-1))} 0)`);$("st2").setAttribute("transform",`translate(${f1(-1900*(s-1))} 0)`); // Cập nhật thuộc tính của thẻ giao diện hoặc SVG
 $("nite").setAttribute("opacity",nite.toFixed(3));$("shade").setAttribute("opacity",(nite*.5).toFixed(3)); // Cập nhật thuộc tính của thẻ giao diện hoặc SVG
 $("shBg").querySelectorAll("[data-p]").forEach(g=>{const q=+g.dataset.p;g.setAttribute("transform",`translate(${f1(q*(-s*70+off*1500)+(q===.5?shift:0))} 0)`)});$("gone").style.display=off?"":"none";$("e3").setAttribute("transform",`translate(${f1(-off*(small()?1010:760))} ${f1(-8*off)})`); // Duyệt qua từng phần tử trong mảng để xử lý
 for(let j=0;j<14;j++)$("e"+j).style.display=(rob?R.x:O.x)[j]?"":"none"; // Vòng lặp duyệt lần lượt qua từng phần tử
 if(k!==cmpK){const c=$("cmp"),v=k===4?null:k?S[k-1]:V,a=v?total(v,O.x):58,b=v?total(v,R.x):80; // Kiểm tra điều kiện trước khi chạy nhánh bên trong
  if(cmpK<0)c.innerHTML=`<h3></h3><div class="r"><span>Tối ưu ngày đẹp</span><i><u style="background:#c98500"></u></i><b></b></div><div class="r"><span>Vững ngày xấu</span><i><u style="background:#1f7a7d"></u></i><b></b></div>`; // Kiểm tra điều kiện trước khi chạy nhánh bên trong
  cmpK=k;c.querySelector("h3").textContent=k===4?"Ngày tệ nhất của mỗi phương án":SC[k];[a,b].forEach((z,i)=>{c.querySelectorAll("u")[i].style.width=z+"%";c.querySelectorAll("b")[i].textContent=z})}} // Duyệt qua từng phần tử trong mảng để xử lý

/* ---- 8. Hoàng hôn xanh ---- */
$("duskBg").innerHTML=`<g opacity=".9"><circle cx="1130" cy="560" r="330" fill="#a9d8e8" opacity=".25"/><circle cx="1130" cy="560" r="210" fill="#c3e8f2" opacity=".4"/><circle cx="1130" cy="560" r="110" fill="#def5fa" opacity=".7"/><circle cx="1130" cy="560" r="38" fill="#fff"/></g>${cloud(700,470,1.8,"#93b6bf","#6d93a0",4)}${cloud(1450,430,1.4,"#9cc0c9","#7399a6",6)}${cloud(1010,650,1.3,"#b9dfe8","#83b0be",9)}${mesa(27,{n:6,y:760,w:[230,400],h:[70,190],f:"#6d4a48",sh:"#553636",ln:"#4a2e30"})}${dune(17,740,24,"#5b3327","#472519",9)}${rocks(41,34,770,860,["#6d3f30","#3f2018","#8a96a0","#3a1c14"])}<g>${[[6,720,830,1.4],[2,900,810,1],[3,1010,866,1.2],[10,1330,820,1.2],[12,820,862,.7]].map(([j,x,y,k])=>`<g transform="${at(j,x,y,k)}"><use href="#g${j}"/></g>`).join("")}<g transform="translate(1180 862)"><circle cy="-66" r="15" fill="${C.iv}"/><circle cx="3" cy="-66" r="9" fill="#17324a"/><path d="M-15-52H15L22-8H-20Z" fill="${C.red}"/><path d="M4-52H15L22-8H8Z" fill="${C.reds}"/><path d="M-20-8H34V0H-20Z" fill="${C.iv}"/><path d="M12-42L44-24" stroke="${C.iv}" stroke-width="8" stroke-linecap="round"/><g transform="translate(28 -52) scale(.62)"><use href="#g13"/></g></g></g>`; // Biến đổi từng phần tử trong mảng sang dạng mới

/* ---- Cuộn ---- */
const SCN=[["mo",(s,p)=>{document.querySelectorAll("#moBg [data-k]").forEach(g=>{const k=+g.dataset.k;g.setAttribute("transform",`translate(${f1((800-1100)*k*p*1.3)} ${f1(k*p*150)}) scale(${(1+k*p*.55).toFixed(4)})`)});if(!small())$("padbox").style.transform=`translate3d(${-p*7}vw,${p*4}svh,0) scale(${1+p*.35})`}],
["kho",s=>{par("khoBg",s);drawKho(s)}],["thamlam",s=>{par("tlBg",s*.5);drawGreedy(s)}],["chomsao",s=>{par("csBg",s);drawTree(s)}],["catcanh",drawLaunch],["hanhtrinh",s=>{par("htBg",s,1);drawCurve(s)}],["saohoa",drawMars]].map(([id,f])=>({id,f,el:$(id),cur:null})); // Biến đổi từng phần tử trong mảng sang dạng mới
function par(id,s,skip){$(id).querySelectorAll("[data-k]").forEach(g=>{if(skip&&g.id==="earth")return;g.setAttribute("transform",`translate(${f1(-g.dataset.k*s*170)} 0)`)})}
let khoK=""; // Khai báo biến thay đổi được khoK
function drawKho(s){const b=s>.55&&s<1.55,c=b?Math.floor(ez(cl((s-.55)/1))*16383):-1,key=b?c:s<1.55?"a":s<2.55?"d":"e"; // Định nghĩa hàm drawKho để tái sử dụng
 if(key!==khoK){khoK=key;for(let i=0;i<14;i++){const e=$("s"+i),on=b?c>>(13-i)&1:key==="d"?[2,3,4,5].includes(i):key==="e"?i<2:1;e.classList.toggle("off",!on);e.querySelector("b").textContent=b?on:""} // Kiểm tra điều kiện trước khi chạy nhánh bên trong
  $("count").textContent=b?`Cách thứ ${nf(c+1)} trong 16.384`:""}
 const st=$("ropes"),o=st.getBoundingClientRect(),pt=i=>{const r=$("s"+i).querySelector("svg").getBoundingClientRect();return[r.left-o.left+r.width/2,r.top-o.top+r.height*.62]},rope=(i,j,t,c)=>{if(t<=0)return"";const[a,b]=pt(i),[x,y]=pt(j),d=`M${a} ${b}Q${(a+x)/2} ${Math.max(b,y)+70} ${x} ${y}`;return `<path d="${d}" fill="none" stroke="#3a1c10" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-t}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1-t}"/>${t>.98?`<circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="#3a1c10" stroke-width="3"/>`:""}`}; // Khai báo hàm st bằng biến hằng
 let h="";if(s>1.55&&s<2.55){const t=cl((s-1.6)/.4);h=rope(3,2,t,"#ffcf4a")+rope(4,5,t,"#ffcf4a")}
 else if(s>=2.55){const t=cl((s-2.6)/.4),[a,y]=pt(0),[b]=pt(1),m=(a+b)/2;h=`<path d="M${m} ${y-70*t}L${m-9} ${y-20*t} ${m+9} ${y+10*t} ${m} ${y+60*t}" fill="none" stroke="#ff7a5c" stroke-width="8" stroke-linejoin="round"/>`}
 if(st._h!==h){st._h=h;st.innerHTML=h}}
function measure(q){const vh=innerHeight,r=q.el.getBoundingClientRect(),y=vh*(small()?.35:.5)-r.top,st=[...q.el.querySelectorAll(".step")];
 q.on=r.top<vh&&r.bottom>0;q.p=cl(-r.top/Math.max(vh*.5,r.height-vh));if(!st.length){q.s=q.p;return}
 const c=st.map(e=>{const b=(e.id==="x"?e:e).getBoundingClientRect(),t=e.firstElementChild.getBoundingClientRect();return e===st[st.length-1]&&q.id==="catcanh"?t.top+t.height/2-r.top:b.top+b.height/2-r.top});
 if(y<=c[0])q.s=(y-c[0])/(vh*1.3);else{let k=0;while(k<c.length-1&&y>c[k+1])k++;q.s=k===c.length-1?k+(y-c[k])/vh:k+(y-c[k])/(c[k+1]-c[k])}} // Kiểm tra điều kiện trước khi chạy nhánh bên trong
let raf=0; // Khai báo biến thay đổi được raf
function tick(){raf=0;let more=false;for(const q of SCN){measure(q);if(!q.on){q.cur=null;continue} // Định nghĩa hàm tick để tái sử dụng
  let s=q.s;if(calm&&q.id!=="mo")s=Math.round(s);if(q.cur===null||calm)q.cur=s;else{const d=s-q.cur;if(Math.abs(d)>.0015){q.cur+=d*.16;more=true}else q.cur=s} // Khai báo biến thay đổi được s
  q.f(q.cur,q.cur)} // Thực thi bước xử lý logic tiếp theo của hàm
 if(more)kick()}
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const relay=()=>{if($("truyen").hidden)return kick();layTree();$("cuoi").setAttribute("transform",`translate(${small()?-118:-196} -126)`);cvOn=-1;SCN.forEach(q=>q.cur=null);kick()};
addEventListener("scroll",kick,{passive:true});addEventListener("resize",relay);document.fonts?.ready.then(relay);
relay(); // Thực thi bước xử lý logic tiếp theo của hàm
/* truyện là phần phụ: chỉ mở khi người đọc muốn xem */
function mo(id,go){const w=$("truyen"),e=id&&$(id);if(!e||!w.contains(e))return false;if(w.hidden){w.hidden=false;relay()}if(go){e.scrollIntoView();history.replaceState?.(null,"","#"+id)}return true} // Định nghĩa hàm mo để tái sử dụng
document.addEventListener("click",e=>{const a=e.target.closest?.('a[href^="#"]');if(a&&mo(a.getAttribute("href").slice(1),1))e.preventDefault()}); // Gắn bộ lắng nghe sự kiện thao tác của người dùng
mo(location.hash.slice(1),1);addEventListener("hashchange",()=>mo(location.hash.slice(1),1));

/* ---- Tự xếp ---- */
const KEY="tau-sao-la-1",A0={x:Array(14).fill(0),cap:CAP.slice(),plans:[]};let st=null,hist=[]; // Khởi tạo mảng dữ liệu KEY
const okS=z=>z&&Array.isArray(z.x)&&z.x.length===14&&Array.isArray(z.cap)&&z.cap.length===3&&z.cap.every(Number.isFinite)&&Array.isArray(z.plans); // Khai báo hàm okS bằng biến hằng
const clean=z=>({x:z.x.map(t=>t?1:0),cap:z.cap.slice(),plans:z.plans.filter(p=>Array.isArray(p)&&p.length===14).slice(0,3).map(p=>p.map(t=>t?1:0))}); // Khai báo hàm clean bằng biến hằng
const names=x=>IT.filter((_,j)=>x[j]).map(t=>t.name.toLowerCase()).join(", ")||"trống"; // Khai báo hàm names bằng biến hằng
$("pick").innerHTML=IT.map((t,i)=>`<button type="button" id="b${i}" aria-pressed="false">${svgI(i)}<b>${t.name}</b>${t.v} điểm<br>${t.a[0]} kg, ${t.a[1]} m³, ${t.a[2]} giờ</button>`).join(""); // Biến đổi từng phần tử trong mảng sang dạng mới
let best=null,bk="";
function lab(){const Q=makeProblem(IT,st.cap,DEP,EXC);if(bk!==st.cap.join()){bk=st.cap.join();best=solve(Q,[V])}
 IT.forEach((_,i)=>$("b"+i).setAttribute("aria-pressed",!!st.x[i]));st.cap.forEach((c,i)=>{$("c"+i).value=c;$("l"+i).textContent=`${RN[i]}: ${nf(c)} ${UN[i]}`});
 const v=total(V,st.x),bad=[];Q.A.forEach((a,i)=>{const o=total(a,st.x)-Q.b[i];if(o>0)bad.push(`Quá ${nf(o)} ${UN[i]}.`)});DEP.forEach(([a,b])=>{if(st.x[a]&&!st.x[b])bad.push(`${IT[a].name} cần ${IT[b].name.toLowerCase()}.`)});EXC.forEach(([a,b])=>{if(st.x[a]&&st.x[b])bad.push(`Chỉ chọn được ${IT[a].name.toLowerCase()} hoặc ${IT[b].name.toLowerCase()}.`)}); // Khai báo hàm v bằng biến hằng
 $("sc").textContent=v;$("op").textContent=best.val;$("gs").innerHTML=Q.A.map((a,i)=>{const u=total(a,st.x),b=Q.b[i];return `<div class="ga${u>b?" over":""}"><div><span>${RN[i]}</span><span>${nf(u)}/${nf(b)} ${UN[i]}</span></div><i><u style="width:${cl(u/b)*100}%"></u></i></div>`}).join(""); // Biến đổi từng phần tử trong mảng sang dạng mới
 $("why").textContent=bad.length?bad.join(" "):!v?"Bấm vào thiết bị để xếp lên tàu.":v===best.val?"Tối ưu. Không có cách xếp nào hơn.":`Xếp được. Còn cách tối ưu ${best.val-v} điểm.`;
 $("keep").textContent=st.plans.length<3?"Lưu phương án":"Đã đủ ba phương án";$("keep").disabled=st.plans.length>=3;$("undo").disabled=!hist.length;
 const worst=x=>Math.min(...S.map(z=>total(z,x))),row=(n,x,c,i)=>{const f=feasible(Q,x),z=total(V,x);return `<div class="pl ${c}"><b>${n}</b><div class="tr"><u style="width:${z/Math.max(best.val,z,1)*100}%"></u></div><span><b>${z}</b> điểm${f?"":", không hợp lệ"}; ngày tệ nhất ${worst(x)}${i>=0?` <button class="x" type="button" data-i="${i}">Xóa</button>`:""}</span><em>${names(x)}</em></div>`}; // Khai báo hàm worst bằng biến hằng
 $("plans").innerHTML=`<h3>So với tối ưu</h3>${row("Tối ưu",best.x,"op",-1)}${st.plans.map((p,i)=>row("Phương án "+"ABC"[i],p,"",i)).join("")}${st.plans.length?"":`<p style="padding-top:8px">Lưu tối đa ba phương án của bạn để so với nghiệm tối ưu.</p>`}`; // Biến đổi từng phần tử trong mảng sang dạng mới
 try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
const act=f=>{hist.push(JSON.stringify(st));if(hist.length>50)hist.shift();f();lab()}; // Khai báo hàm act bằng biến hằng
$("pick").onclick=e=>{const b=e.target.closest("button");if(b)act(()=>{const i=+b.id.slice(1);st.x[i]=1-st.x[i]})};
[0,1,2].forEach(i=>{$("c"+i).oninput=e=>{st.cap[i]=+e.target.value;lab()}}); // Gắn bộ lắng nghe sự kiện thao tác của người dùng
$("keep").onclick=()=>{if(st.plans.length<3)act(()=>st.plans.push(st.x.slice()))};$("show").onclick=()=>act(()=>st.x=best.x.slice());$("clr").onclick=()=>act(()=>st.x=Array(14).fill(0));
$("undo").onclick=()=>{if(hist.length){st=JSON.parse(hist.pop());lab()}};$("plans").onclick=e=>{const i=e.target.dataset.i;if(i!=null)act(()=>st.plans.splice(+i,1))};
function start(d){if(okS(d))st=clean(d);if(!st)try{const z=JSON.parse(localStorage.getItem(KEY));if(okS(z))st=clean(z)}catch(e){}
 if(!st)st={...A0,x:G.x.slice(),plans:[]};lab();window.DU?.start(d?.du)} // Kiểm tra điều kiện trước khi chạy nhánh bên trong
const hot=window.claude?.hot;hot?.snapshot?.(()=>({...st,du:window.DU?.get()}));hot?.ready?hot.ready(start):start(hot?.data); // Khai báo hàm hot bằng biến hằng
} // Đóng khối lệnh / cấu trúc dữ liệu
