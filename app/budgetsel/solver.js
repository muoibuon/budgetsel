/* Lõi toán: cái túi 0/1 nhiều chiều, phụ thuộc (a cần b), loại trừ (a hoặc b) */
function makeProblem(items,caps,dep,exc){
  const n=items.length,m=caps.length;
  const A=caps.map((_,i)=>items.map(t=>t.a[i]));
  const w=items.map((_,j)=>caps.reduce((s,b,i)=>s+A[i][j]/b,0));
  const need=items.map(()=>[]),neededBy=items.map(()=>[]),clash=items.map(()=>[]);
  dep.forEach(([a,b])=>{need[a].push(b);neededBy[b].push(a)});
  exc.forEach(([a,b])=>{clash[a].push(b);clash[b].push(a)});
  return {n,m,A,b:caps,w,need,neededBy,clash};
}
// Một biến x[j] biểu diễn việc lấy món j; các mảng ràng buộc lưu chỉ số món để kiểm tra nhanh. (da ra soat)
const total=(v,x)=>v.reduce((s,z,j)=>s+(x[j]?z:0),0);
function feasible(P,x){
  for(let i=0;i<P.m;i++)if(total(P.A[i],x)>P.b[i]+1e-9)return false;
  for(let j=0;j<P.n;j++)if(x[j]&&(P.need[j].some(k=>!x[k])||P.clash[j].some(k=>x[k])))return false;
  return true;
}
/* Tham lam: xét theo giá trị trên phần tài nguyên chiếm, kéo theo món phụ thuộc */
function greedy(P,v){
  // Chia điểm cho tổng tỷ lệ tài nguyên chiếm dụng để ưu tiên món có hiệu quả cao. (da ra soat)
  const order=[...Array(P.n).keys()].sort((a,b)=>v[b]/P.w[b]-v[a]/P.w[a]||a-b);
  const x=Array(P.n).fill(0),log=[];
  for(const j of order){
    if(x[j])continue;
    const add=[j,...P.need[j].filter(k=>!x[k])],y=x.slice();add.forEach(k=>y[k]=1);
    const ok=feasible(P,y);
    if(ok)add.forEach(k=>x[k]=1);
    log.push({j,add:ok?add:[],ok});
  }
  return {x,val:total(v,x),order,log};
}
/* Nhánh cận. vecs: một véc-tơ (tổng) hoặc nhiều (max–min). Cận: Dantzig trên từng tài nguyên và trên ràng buộc gộp */
function solve(P,vecs,{seed=null,trace=null}={}){
  // d: -1 chưa quyết định, 0 loại, 1 chọn; used và cur được cập nhật khi đi xuống cây. (da ra soat)
  const {n,m,A,b,w}=P,K=vecs.length,d=Array(n).fill(-1),used=Array(m).fill(0),cur=Array(K).fill(0);
  // w là một hàng tài nguyên gộp, giúp cận xét đồng thời sức chứa nhiều chiều. (da ra soat)
  const rows=[...A,w],lead=vecs[0].map((_,j)=>vecs.reduce((s,v)=>s+v[j],0));
  const ord=[...Array(n).keys()].sort((p,q)=>lead[q]/w[q]-lead[p]/w[p]||p-q);
  const ratio=vecs.map(v=>rows.map(r=>[...Array(n).keys()].sort((p,q)=>v[q]/r[q]-v[p]/r[p])));
  let best=-Infinity,bx=null,nodes=0;
  if(seed){best=Math.min(...vecs.map(v=>total(v,seed)));bx=seed.slice()}
  const bound=()=>{let ub=Infinity;
    // Nới bài toán 0/1 thành phân số cho từng hàng tạo cận trên; lấy cận chặt nhất. (da ra soat)
    for(let k=0;k<K;k++)rows.forEach((r,i)=>{
      let R=i<m?b[i]-used[i]:b.reduce((s,z,q)=>s+(z-used[q])/z,0),s=cur[k];
      for(const j of ratio[k][i]){if(d[j]!==-1||P.clash[j].some(q=>d[q]===1)||P.need[j].some(q=>d[q]===0))continue;
        if(r[j]<=R){s+=vecs[k][j];R-=r[j]}else{s+=vecs[k][j]*R/r[j];break}}
      ub=Math.min(ub,s)});
    return ub};
  const canIn=j=>!P.clash[j].some(k=>d[k]===1)&&!P.need[j].some(k=>d[k]===0)&&used.every((u,i)=>u+A[i][j]<=b[i]+1e-9);
  const canOut=j=>!P.neededBy[j].some(k=>d[k]===1);
  (function go(pos,parent,item,dec){
    const id=nodes++,ub=bound(),rec=trace&&{id,parent,depth:pos,item,dec,ub,val:Math.min(...cur)};
    if(rec)trace.push(rec);
    if(pos===n){const o=Math.min(...cur),win=o>best+1e-9;if(win){best=o;bx=d.map(z=>z===1?1:0)}if(rec){rec.kind=win?"new":"leaf";rec.best=best}return}
    if(ub<=best+1e-9){if(rec){rec.kind="cut";rec.best=best}return}
    if(rec){rec.kind="open";rec.best=best}
    const j=ord[pos];
    // Thử nhánh lấy trước để sớm tìm được nghiệm tốt, rồi dùng nó cắt các nhánh kém hơn. (da ra soat)
    if(canIn(j)){d[j]=1;for(let i=0;i<m;i++)used[i]+=A[i][j];for(let k=0;k<K;k++)cur[k]+=vecs[k][j];go(pos+1,id,j,1);for(let i=0;i<m;i++)used[i]-=A[i][j];for(let k=0;k<K;k++)cur[k]-=vecs[k][j];d[j]=-1}
    if(canOut(j)){d[j]=0;go(pos+1,id,j,0);d[j]=-1}
  })(0,-1,-1,-1);
  return {x:bx,val:best,nodes,order:ord};
}
