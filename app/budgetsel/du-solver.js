/* Bộ giải cho dữ liệu người dùng: cái túi nhiều chiều, phụ thuộc, loại trừ, ghim; dừng theo thời gian và báo cận trên.
   M = {A:[m][n], b:[m], v:[n], dep:[[a,b]], exc:[[a,b]], fix:[n] (0 tự do, 1 bắt buộc, -1 loại)} */
function duSolve(M,limit){
  const {A,b,v,dep,exc,fix}=M,n=v.length,m=b.length,E=1e-9,t0=Date.now();
  const need=v.map(()=>[]),by=v.map(()=>[]),cl=v.map(()=>[]);
  // need/by là hai chiều của quan hệ phụ thuộc; cl lưu các cặp không thể chọn cùng nhau. (da ra soat)
  dep.forEach(([p,q])=>{need[p].push(q);by[q].push(p)});exc.forEach(([p,q])=>{cl[p].push(q);cl[q].push(p)});
  /* hệ số gộp μ: hạ dần cận Lagrange bằng dưới gradient, tính trên tài nguyên đã chia cho b */
  const N=A.map((r,i)=>r.map(z=>b[i]>0?z/b[i]:z>0?1e9:0)),pos=v.reduce((s,z)=>s+Math.max(0,z),0);
  let mu=Array(m).fill(pos/m/2),bm=mu,bd=Infinity;
  for(let k=1;k<=300;k++){let L=mu.reduce((s,z)=>s+z,0);const g=Array(m).fill(1);for(let j=0;j<n;j++){if(fix[j]<0)continue;let q=v[j];for(let i=0;i<m;i++)q-=mu[i]*N[i][j];if(q>0){L+=q;for(let i=0;i<m;i++)g[i]-=N[i][j]}}
    if(L<bd-E){bd=L;bm=mu}const l=Math.sqrt(g.reduce((s,z)=>s+z*z,0))||1;mu=mu.map((z,i)=>Math.max(0,z-g[i]/l*pos/m/Math.pow(k,.9)/2))}
  if(!bm.some(z=>z>0))bm=Array(m).fill(1);
  const capW=bm.reduce((s,z)=>s+z,0),w=v.map((_,j)=>bm.reduce((s,z,i)=>s+(N[i][j]>=1e9?1e9:z*N[i][j]),0));
  const rat=(j,r)=>v[j]<=0?-1:r[j]>0?v[j]/r[j]:1e15,all=v.map((_,j)=>j),srt=r=>all.slice().sort((p,q)=>rat(q,r)-rat(p,r)||p-q);
  const rows=[...A,w],R=rows.map(srt),sum=x=>v.reduce((s,z,j)=>s+(x[j]?z:0),0);
  const okx=x=>{for(let i=0;i<m;i++){let s=0;for(let j=0;j<n;j++)if(x[j])s+=A[i][j];if(s>b[i]+E)return false}
    for(let j=0;j<n;j++){if(x[j]?fix[j]<0:fix[j]>0)return false;if(x[j]&&(need[j].some(k=>!x[k])||cl[j].some(k=>x[k])))return false}return true};
  const closure=(x,j)=>{const y=x.slice(),st=[j];while(st.length){const k=st.pop();if(y[k])continue;y[k]=1;st.push(...need[k])}return y};
  // Mỗi lần thêm món, closure cũng thêm toàn bộ món mà nó yêu cầu. (da ra soat)
  let best=-Infinity,bx=null;const keep=x=>{const s=sum(x);if(s>best+E&&okx(x)){best=s;bx=x.slice();return true}return false};
  /* nghiệm khởi đầu: tham lam theo nhiều cách xếp, rồi đổi chỗ từng cặp */
  let base=Array(n).fill(0);all.forEach(j=>{if(fix[j]>0)base=closure(base,j)});
  if(okx(base)){for(const o of [...R,all.slice().sort((p,q)=>v[q]-v[p])]){let x=base;for(const j of o)if(!x[j]&&v[j]>0){const y=closure(x,j);if(sum(y)>sum(x)&&okx(y))x=y}keep(x)}
    for(let go=true,g=0;go&&g<30&&Date.now()-t0<limit*.2;g++){go=false;const x=bx.slice();for(let p=0;p<n&&!go;p++)if(x[p])for(let q=0;q<n;q++)if(!x[q]){const y=x.slice();y[p]=0;if(keep(closure(y,q))){go=true;break}}}}
  /* phá–sửa: bỏ ngẫu nhiên vài món rồi lấp lại theo tỷ lệ có nhiễu (hạt giống cố định) */
  if(bx&&n>24){let sd=20261227;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;let x=bx.slice(),xv=best;
    while(Date.now()-t0<limit*(n>40?.45:.1)){let y=x.slice();const k=1+Math.floor(rnd()*Math.max(3,n*.08));
      for(let q=0;q<k;q++){const on=all.filter(j=>y[j]&&fix[j]<=0);if(!on.length)break;const st=[on[Math.floor(rnd()*on.length)]];while(st.length){const j=st.pop();if(!y[j])continue;y[j]=0;st.push(...by[j])}}
      if(all.some(j=>fix[j]>0&&!y[j]))continue;
      const u=A.map(r=>r.reduce((s,z,j)=>s+(y[j]?z:0),0)),key=all.map(j=>{const c=need[j].filter(q=>!y[q]);let V=v[j],W=w[j];c.forEach(q=>{V+=v[q];W+=w[q]});return V/(W+1e-9)*(.75+.5*rnd())});
      for(const j of all.slice().sort((p,q)=>key[q]-key[p])){if(y[j]||key[j]<=0)continue;const z=closure(y,j),add=all.filter(q=>z[q]&&!y[q]);
        if(add.some(q=>fix[q]<0||cl[q].some(t=>z[t]))||A.some((r,i)=>u[i]+add.reduce((s,q)=>s+r[q],0)>b[i]+E))continue;
        if(add.reduce((s,q)=>s+v[q],0)<=0)continue;add.forEach(q=>A.forEach((r,i)=>u[i]+=r[q]));y=z}
      const s=sum(y);if(s>=xv-Math.max(.02*xv,0)*rnd()*rnd()){x=y;xv=s}keep(y)}}
  const d=Array(n).fill(-1),used=Array(m).fill(0),ord=R[m];let cur=0,nodes=0,stop=false,root=null,open=-Infinity;
  const bound=()=>{let ub=Infinity;for(let i=0;i<=m;i++){const r=rows[i],o=R[i];let left=0,s=cur;if(i<m)left=b[i]-used[i];else{left=capW;for(let q=0;q<m;q++)if(b[q]>0)left-=bm[q]*used[q]/b[q]}
      // Cận phân số tính trên từng tài nguyên và hàng gộp; cận nhỏ hơn cho phép cắt nhánh an toàn. (da ra soat)
      for(let t=0;t<n;t++){const j=o[t];if(v[j]<=0)break;if(d[j]!==-1||fix[j]<0)continue;let bad=false;for(const k of cl[j])if(d[k]===1)bad=true;for(const k of need[j])if(d[k]===0)bad=true;if(bad)continue;
        if(r[j]<=left+E){s+=v[j];left-=r[j]}else{s+=v[j]*Math.max(0,left)/r[j];break}}
      if(s<ub)ub=s}return ub};
  (function go(pos){
    // Kiểm tra thời gian theo lô để giảm chi phí gọi đồng hồ ở mỗi nút. (da ra soat)
    if(stop){open=Math.max(open,bound());return}
    if((++nodes&127)===0&&Date.now()-t0>limit){stop=true;open=Math.max(open,bound());return}
    if(pos===n){if(cur>best+E){best=cur;bx=d.map(z=>z===1?1:0)}return}
    const ub=bound();if(root===null)root=ub;if(ub<=best+E)return;
    const j=ord[pos];
    if(fix[j]>=0&&!cl[j].some(k=>d[k]===1)&&!need[j].some(k=>d[k]===0)&&used.every((u,i)=>u+A[i][j]<=b[i]+E)){d[j]=1;cur+=v[j];for(let i=0;i<m;i++)used[i]+=A[i][j];go(pos+1);for(let i=0;i<m;i++)used[i]-=A[i][j];cur-=v[j];d[j]=-1}
    if(fix[j]<=0&&!by[j].some(k=>d[k]===1)){d[j]=0;go(pos+1);d[j]=-1}
  })(0);
  // Khi hết giờ, open là cận trên tốt nhất còn biết; chỉ chứng nhận tối ưu nếu nó không vượt nghiệm. (da ra soat)
  if(!bx)return {x:null,val:null,ub:null,nodes,sure:!stop,ms:Date.now()-t0};
  return {x:bx,val:best,ub:stop?Math.max(best,open):best,nodes,sure:!stop||open<=best+E,ms:Date.now()-t0};
}
