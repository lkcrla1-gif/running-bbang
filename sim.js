// 경주 계산: 시작할 때 전체 경주를 미리 계산한다.
// ① 1등~꼴찌 순위 전체를 제비뽑기로 먼저 정한다(동물·번호와 아무 상관 없음 = 완전히 공정)
// ② 여러 경주를 돌려 그 순위와 가장 비슷한 것을 고르고, 시간을 살짝 늘이고 줄여 순위에 딱 맞춘다.
const TYPES={1:{v:262,trip:.2},2:{v:285,trip:.28},3:{v:305,trip:.36},4:{v:326,trip:.44},5:{v:348,trip:.54}};
const DT=1/60,LEN=6300,TMAX=26,LASTMAX=21.8,MAXS=1000,HB=.05;
// 아이템: d 시간, v 속도(없으면 던지는 아이템)
const ITEMS={rocket:{d:1.1,v:640},ramen:{d:1.2,v:600},milk:{d:1.4,v:540},gum:{d:1.4,v:520},cola:{d:1,v:660},banana:{d:.5},ice:{d:.5},dud:{d:.9,v:120}},IK=Object.keys(ITEMS);
// 특기: tiger만 주변 친구를 놀라게 한다
const SKD=1.35,SKV=630;
function runOnce(sp,R,rank){
 const n=sp.length,rs=sp.map((s,id)=>{const t=TYPES[s.s],plan=[];
  // 코스를 6칸으로 나눠 장애물 3·아이템 2·특기 1을 섞어 놓는다
  const kinds=['ob','ob','ob','it','it','sk'];for(let i=5;i>0;i--){const j=Math.floor(R()*(i+1));[kinds[i],kinds[j]]=[kinds[j],kinds[i]]}
  const obs=[],box=[];kinds.forEach((k,i)=>{const x=560+(i+.1+R()*.62)*(LEN-1150)/6;
   if(k==='ob'){const o={x,trip:R()<t.trip,kind:Math.floor(R()*5)};plan.push({k,x,o,i:obs.length});obs.push(o)}
   else if(k==='it'){const b={x,item:IK[Math.floor(R()*IK.length)]};plan.push({k,x,b,i:box.length});box.push(b)}else plan.push({k,x})});
  return{h:1+HB*(1-2*rank[id]/(n-1)),t,id,sk:s.id,obs,box,plan,x:0,v:0,st:'run',tm:0,pi:0,w:R()*6,wa:.6+R()*.8,xs:[0],ev:[],raw:0}});
 const pend=[];let done=0,spread=0;
 const set=(r,T,st,d,o)=>{r.st=st;r.tm=d;r.ev.push(Object.assign({t:T,k:st,d},o))};
 for(let f=1;f<TMAX*60;f++){const T=f*DT;let mean=0,mx=0,mn=1e9;for(const r of rs)mean+=Math.min(r.x,LEN);mean/=n;
  for(const r of rs){if(r.raw)continue;r.tm-=DT;if(r.st!=='run'&&r.tm<=0)r.st='run';
   let tv=r.t.v*(1+.1*Math.sin(T*r.wa+r.w))+Math.max(-75,Math.min(75,(mean-r.x)*.2)),acc=5;
   if(r.st==='run'){const p=r.plan[r.pi];
    if(p&&p.k==='ob'&&r.x>p.x-(p.o.trip?22:62)){r.pi++;p.o.trip?set(r,T,'trip',1.15,{o:p.i}):set(r,T,'jump',.55,{o:p.i})}
    else if(p&&p.k==='it'&&r.x>p.x-20){r.pi++;const it=p.b.item;set(r,T,'item',ITEMS[it].d,{i:it,b:p.i});
     if(!ITEMS[it].v){const c=rs.filter(q=>q!==r&&!q.raw&&q.x<LEN-500&&!pend.some(z=>z.r===q));const ahead=c.filter(q=>q.x>r.x).sort((a,b)=>a.x-b.x)[0]||c[Math.floor(R()*c.length)];if(ahead)pend.push({r:ahead,t:T+1.1,k:it,from:r.id})}}
    else if(p&&p.k==='sk'&&r.x>p.x){r.pi++;set(r,T,'skill',SKD);
     if(r.sk==='tiger')rs.filter(q=>q!==r&&q.st==='run'&&!q.raw&&Math.abs(q.x-r.x)<420).slice(0,3).forEach(q=>set(q,T+.25,'scare',.8))}
    else{const j=pend.findIndex(z=>z.r===r&&T>=z.t);if(j>=0){const z=pend.splice(j,1)[0];if(T<z.t+1.5)set(r,T,z.k==='ice'?'ice':'trip',z.k==='ice'?1:1.15,{from:z.from})}}}
   if(r.st==='trip'){tv=r.tm>.85?170:0;acc=9}else if(r.st==='ice'){tv=90;acc=6}else if(r.st==='scare'){tv=110;acc=8}
   else if(r.st==='skill'){tv=SKV;acc=8}else if(r.st==='item'){const v=ITEMS[r.ev[r.ev.length-1].i].v;if(v){tv=v;acc=9}}
   else if(r.st==='jump')tv*=1.12;
   tv*=r.h;r.v+=(tv-r.v)*Math.min(1,acc*DT);r.x+=r.v*DT;r.xs.push(r.x);mx=Math.max(mx,r.x);mn=Math.min(mn,r.x);
   if(r.x>=LEN){r.raw=T-(r.x-LEN)/r.v;done++}}
  if(!done)spread=Math.max(spread,mx-mn);if(done===n)break}
 return done<n?null:{rs,spread}}
function makeRace(sp,R=Math.random){
 const n=sp.length,rank=sp.map((_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(R()*(i+1));[rank[i],rank[j]]=[rank[j],rank[i]]}
 let best=null,bc=1e9;
 for(let i=0;i<60||!best;i++){const s=runOnce(sp,R,rank);if(!s)continue;const ts=s.rs.map(r=>r.raw).sort((a,b)=>a-b);
  for(let k=1;k<n;k++)ts[k]=Math.max(ts[k],ts[k-1]+.07); // 눈으로 봐도 순위가 보이게
  const w=Math.max(...s.rs.map((r,j)=>Math.abs(r.raw/ts[rank[j]]-1)));
  const c=w+(ts[n-1]>LASTMAX?10+ts[n-1]:0)+(s.spread>MAXS?1+s.spread/1e4:0);
  if(c<bc){bc=c;best=s;s.ts=ts;s.warp=w}if(c<.018)break}
 // 그래도 길면 전체를 조금 빠르게 돌린다(달리는 시간은 언제나 LASTMAX초 이하)
 const q=Math.min(1,LASTMAX/best.ts[n-1]);
 best.rs.forEach((r,j)=>{r.rank=rank[j];r.fin=best.ts[r.rank]*q;const s=r.raw/r.fin,xs=[0];let x=0,v=0;
  for(let f=1;f<=(best.ts[n-1]*q+2.4)*60;f++){const t=f*DT;
   if(t<r.fin){const p=t*s/DT,i=Math.min(Math.floor(p),r.xs.length-2),nx=r.xs[i]+(r.xs[i+1]-r.xs[i])*(p-i);v=(nx-x)/DT;x=nx}
   else{if(x<LEN)x=LEN;else{v=Math.max(0,Math.min(v,(LEN+330-r.rank*24-x)*3));x+=v*DT}}xs.push(x)}
  r.xs=xs;for(const e of r.ev){e.t/=s;e.d/=s}r.ev.sort((a,b)=>a.t-b.t)});
 best.end=best.ts[n-1]*q;return best}
if(typeof module!=='undefined')module.exports={makeRace,runOnce,TYPES,ITEMS};
