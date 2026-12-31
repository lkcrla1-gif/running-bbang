const $=i=>document.getElementById(i),cv=$('cv'),H=400;let g=cv.getContext('2d'),W=800,K=1,Q=2;
// 화면: 휴대폰을 세워 들면 게임을 옆으로 눕혀 꽉 채운다
function fit(){const iw=innerWidth,ih=innerHeight,turn=ih>iw&&matchMedia('(pointer:coarse)').matches;let w=turn?ih:iw,h=turn?iw:ih,oy=0;if(!turn&&h>w/1.3){oy=(h-w/1.3)/2;h=w/1.3}
 const st=$('stage').style;$('stage').classList.toggle('turn',turn);st.width=w+'px';st.height=h+'px';st.setProperty('--vw',w/100+'px');st.setProperty('--vh',Math.min(h/100,w/178)+'px');st.transform=turn?`translateX(${iw}px) rotate(90deg)`:`translateY(${oy}px)`;
 const d=Math.min(devicePixelRatio||1,Q);cv.width=w*d;cv.height=h*d;K=cv.height/H;W=cv.width/K}
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
const NC=['#ff5964','#3f8efc','#22a86b','#ff9a1f','#9b5de5','#f0559f','#14a5b8','#b5762f','#6b7bd6','#7fae22','#d9483b','#5a5566'];
addEventListener('resize',fit);fit();
// 전체 화면: 누르거나 가로로 돌리면 주소창까지 없앤다. 스스로 나가면 다시 돌리거나 단추를 누를 때까지 그대로 둔다
{const D=document,fsOn=()=>D.fullscreenElement||D.webkitFullscreenElement,fsOk=D.fullscreenEnabled||D.webkitFullscreenEnabled;let fsNo=!matchMedia('(pointer:coarse)').matches;
function full(){if(!fsOk||fsOn())return;const e=D.documentElement;try{const q=e.requestFullscreen?e.requestFullscreen({navigationUI:'hide'}):e.webkitRequestFullscreen();if(q)q.catch(()=>{})}catch(x){}}
const refit=()=>{fit();setTimeout(fit,150);setTimeout(fit,500)}; // 돌린 직후엔 크기가 늦게 바뀌는 휴대폰이 있다
const turned=()=>{refit();if(matchMedia('(pointer:coarse)').matches){fsNo=false;if(innerWidth>innerHeight)full()}};
if(screen.orientation&&screen.orientation.addEventListener)screen.orientation.addEventListener('change',turned);else addEventListener('orientationchange',turned);
for(const n of['fullscreenchange','webkitfullscreenchange'])D.addEventListener(n,()=>{if(!fsOn())fsNo=true;$('full').textContent=fsOn()?'작게':'크게';refit()});
D.addEventListener('click',e=>{if(e.target.id!=='full'&&!fsNo)full()});
$('full').style.display=fsOk?'':'none';$('full').onclick=()=>{if(fsOn())(D.exitFullscreen||D.webkitExitFullscreen).call(D);else{fsNo=false;full()}};}
const josa=(w,a,b)=>w+((w.charCodeAt(w.length-1)-0xac00)%28?a:b),FONT='"SamsungOneUI","Noto Sans KR","Malgun Gothic",sans-serif';
const rnd=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
let mode='home',team=false,TN=+localStorage.tn||2,sel=new Set(),R=null,T=0,last=0,parts=[],cam=0,zoom=1,msg='',msgT=0,shake=0,conf=[],camY=0;
try{for(const i of JSON.parse(localStorage.sel||'[]'))if(A[i])sel.add(i)}catch(e){}
const T0=2.4; // 셋, 둘, 하나

/* 고르기 */
const SPD=['','느림보','느긋해요','보통','빨라요','쌩쌩'],SC=['','#7bbf6a','#5fb3c9','#e5a93a','#f08a4b','#ee5f78'];
A.forEach((a,i)=>{const b=document.createElement('button');b.className='card';b.innerHTML=`<canvas></canvas><i style="background:${SC[a.s]}">${SPD[a.s]}</i><b>${a.n}</b><s>${a.sk}</s><u></u>`;b.setAttribute('aria-label',a.n);$('grid').append(b);a.card=b;a.no=b.lastChild;a.cc=b.firstChild;
 const tg=()=>{Snd.init();note='';if(team&&!(sel.has(i)&&a.tm===cur)){if(cnt(cur)>=TMAXN){note='한 팀은 '+TMAXN+'명까지예요';Snd.unpop()}else if(!sel.has(i)&&sel.size>=MAXP)full12();else{sel.add(i);a.tm=cur;Snd.pop();a.hop=performance.now()}}else if(sel.delete(i))Snd.unpop();else if(sel.size>=MAXP)full12();else{sel.add(i);Snd.pop();a.hop=performance.now()}upd()};b.onpointerdown=tg;b.onclick=e=>{if(e.detail===0)tg();else Snd.init()}});
const TC=['#ff5964','#3f8efc','#22a86b','#ff9a1f'],TNM=['1팀','2팀','3팀','4팀'],TMAXN=6;let cur=0,note='';const MAXP=12; // 한 판에 달리는 최대 인원
const full12=()=>{note='한 판에 '+MAXP+'명까지예요';Snd.unpop()}; // cur: 지금 고르는 팀, A[i].tm: 그 친구의 팀
const need=()=>team?TN*2:2,cnt=t=>[...sel].filter(i=>A[i].tm===t).length,ready=()=>team?[...Array(TN).keys()].every(t=>cnt(t)>1):sel.size>1,mix=o=>{for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o};
const TALL=a=>({gold:150,dragon:148,rabbit:166,horse:152,chick:150,snail:146,turtle:116}[a.id]||132)*a.k;
const tabs=[0,1,2,3].map(t=>$('t'+t)),small=()=>{let m=0;for(let t=1;t<TN;t++)if(cnt(t)<cnt(m))m=t;return m}; // 사람이 가장 적은 팀
function upd(){A.forEach((a,i)=>{a.card.classList.toggle('on',sel.has(i));a.card.setAttribute('aria-pressed',sel.has(i));const k=[...sel].indexOf(i);if(k>=0){a.no.textContent=k+1;a.no.style.background=a.card.style.borderColor=team?TC[a.tm]:NC[k]}else a.card.style.borderColor='';const tg=a.card.children[1],on=team&&k>=0;tg.textContent=on?TNM[a.tm]:SPD[a.s];tg.style.background=on?TC[a.tm]:SC[a.s]});const n=sel.size;$('ttl').textContent='개인전';$('ttl').style.display=team?'none':'';$('sub').textContent=team?note||(TN>3?'':cnt(cur)<2?TNM[cur]+' 친구를 골라요':ready()?'꼴찌팀이 쏜다!':'다른 팀도 2명 이상!'):note||(n<2?'고르는 순서대로 번호가 생겨요':'꼴찌가 쏜다!');$('go').disabled=!ready();tabs.forEach((b,t)=>{b.style.display=team&&t<TN?'':'none';b.textContent=TNM[t]+' '+cnt(t)+(TN<3?'명':'');b.classList.toggle('on',t===cur);b.style.setProperty('--c',TC[t]);b.setAttribute('aria-pressed',t===cur)});$('tn').style.display=team?'':'none';$('tn').textContent=TN<4?'+팀':'2팀만';$('all').textContent=n===MAXP?'지우기':MAXP+'명';$('snd').textContent=Snd.on?'소리 켬':'소리 끔';localStorage.sel=JSON.stringify([...sel])}
$('snd').onclick=()=>{Snd.set(!Snd.on);upd()};
$('all').onclick=()=>{Snd.init();Snd.pop();note='';if(sel.size===MAXP)sel.clear();else mix(A.map((_,i)=>i)).forEach(i=>{const a=A[i];if(!sel.has(i)&&sel.size<MAXP){if(team)a.tm=small();sel.add(i)}});upd()};
$('rnd').onclick=()=>{Snd.init();Snd.pop();const n=Math.max(need(),Math.min(sel.size||4,MAXP)),o=A.map((_,i)=>i);note='';mix(o);sel=new Set(o.slice(0,n));if(team)[...sel].forEach((i,k)=>A[i].tm=k%TN);A.forEach((a,i)=>{if(sel.has(i))a.hop=performance.now()});upd()};
$('go').onclick=$('again').onclick=()=>{Snd.init();start()};$('back').onclick=()=>show('pick');
for(const[i,v]of[['solo',false],['team',true]])$(i).onclick=()=>{Snd.init();Snd.pop();team=v;note='';cur=0;if(v){for(const i of[...sel])if(!(A[i].tm<TN))sel.delete(i)}else for(const a of A)a.tm=undefined;show('pick')};$('home0').onclick=()=>show('home');
$('tn').onclick=()=>{Snd.pop();note='';TN=TN>3?2:TN+1;localStorage.tn=TN;for(const i of[...sel])if(A[i].tm>=TN)sel.delete(i);cur=TN>2?TN-1:0;upd()};
tabs.forEach((b,t)=>b.onclick=()=>{Snd.pop();note='';cur=t;upd()});
function show(m){mode=m;$('home').classList.toggle('on',m==='home');$('pick').classList.toggle('on',m==='pick');$('res').classList.toggle('on',m==='res');if(m==='pick'||m==='home'){Snd.mus(false);R=null;cam=0;zoom=1;upd()}}
window.onBack=()=>{if(mode==='home')return false;show(mode==='pick'?'home':'pick');return true};

/* 경주 */
function start(){
 const nos=[...sel],ids=[...sel];for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 let tm=null;if(team){tm=Array.from({length:TN},(_,t)=>({t,mem:nos.filter(i=>A[i].tm===t).map(i=>({a:A[i],no:nos.indexOf(i)+1}))}));const m=Math.max(...tm.map(q=>q.mem.length));for(const q of tm)q.legs=Array.from({length:m},(_,k)=>q.mem[k%q.mem.length]);mix(tm)}
 R=makeRace(tm?tm.map(q=>q.legs.map(z=>z.a)):ids.map(i=>A[i]));R.team=!!tm;const n=R.rs.length;R.zone=tm?tm[0].legs.slice(1).map((_,k)=>(k+1)*LEN/tm[0].legs.length):[];R.sc=n<=3?.92:n<=5?.82:n<=8?.78:.74;
 R.rs.forEach((r,i)=>{if(tm){r.tm=tm[i];r.leg=0;r.old=[];r.a=r.tm.legs[0].a;r.no=r.tm.legs[0].no;r.col=TC[r.tm.t]}else{r.a=A[ids[i]];r.no=nos.indexOf(ids[i])+1;r.col=NC[r.no-1]}r.open={};r.y=n===1?300:lerp(n<=3?250:n<=6?228:212,n<=3?362:380,i/(n-1));r.ph=i;r.e=0;r.hit={}});
 R.throws=[];for(const r of R.rs)for(const e of r.ev)if(e.from!==undefined)R.throws.push({r,e,by:R.rs[e.from]});
 R.order=[...R.rs].sort((a,b)=>a.rank-b.rank);parts=[];conf=[];shake=0;camY=0;T=-T0;R.cd=9;msg='';cam=-W*.22;zoom=1;show('race');Snd.mus(false)}
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sk=y=>(300-y)*.45; // sk: 비스듬한 출발선
function px(r,t){if(t<=0)return 0;const f=t/DT,i=Math.min(Math.floor(f),r.xs.length-1),j=Math.min(i+1,r.xs.length-1);return lerp(r.xs[i],r.xs[j],f-i)}
function say(s){msg=s;msgT=1.7}
function P(x,y,o){if(parts.length<340)parts.push(Object.assign({x,y,vx:0,vy:0,l:.5,m:.5,s:6,c:'#fff',g:0},o))}
// 아이템 [방송 문구, 외침], 특기 외침, 꼬리에 남는 자국 [색들, 크기, 높이, 개수, 앞뒤 위치, 퍼짐, 시간]
const IT={rocket:['로켓 엔진 장착!','부아아앙!'],ramen:['불맛 라면 흡입!','매워어어!!'],milk:['왕커져라 우유!','커진다아아!'],gum:['풍선껌 비행선!','둥실~둥실~'],cola:['흔든 콜라 발사!','푸슈우우욱!'],banana:['바나나 던지기!','받아라!'],ice:['얼음컵 던지기!','시원하지?'],dud:['꽝! 폭탄이었어요','켁… 콜록…']};
const SKSAY={turtle:'휘리리릭!',snail:'미끄러어엉~!',penguin:'배로 간다!',chick:'나 난다! 삐약!',panda:'구르는 게 편해~',pig:'뿌우우우웅~!',hamster:'다다다다다!',cat:'냥냥냥 분신술!',dog:'뼈다귀다아!!',rabbit:'달까지 점프!',tiger:'어흐으으응!!',horse:'나는… 유니콘!',dragon:'크아아~ 불꽃이다!',gold:'우르릉~ 번개 택시!'};
const RB=['#ff6f7f','#ffb04d','#ffe45c','#6fd68a','#6fb7ff','#b58bff'],TRAIL={rocket:[['#ffd84d','#ff9a4d','#ff7fa8','#8fd4ff'],9,-60,2,-70,14],ramen:[['#ff5a3c','#ff9a4d','#ffd84d'],8,-20,2,-50,40],cola:[['#8a4a2a','#c98a5a','#fff3dc'],9,-34,3,-66,22],milk:[['#fff'],8,-10,1,-60,20],snail:[['#a8f0b0','#d7ffd0','#7fdc9a'],9,-4,2,-70,8,.8],penguin:[['#d5f4ff','#fff','#9fe0ff'],7,-6,2,-50,14,.6],chick:[['#ffe066','#fff5bd'],6,-90,1,-30,60,.7],pig:[['#d9e88a','#c5dc6a','#eef5b0'],15,-34,1,-64,26,.8],turtle:[['#a5db7d','#fff'],7,-10,1,-50,24],gold:[['#fff','#fff9c9','#ffe45c'],11,-6,3,-60,26,.7],dragon:[['#ff5a3c','#ff9a4d','#ffd84d','#ffe98a'],10,-40,3,-60,60,.6],horse:[RB,10,-50,3,-60,56,.6],rabbit:[['#fff6a8','#ffd0e2'],6,-120,1,-20,80,.7],cat:[['#8d86b8','#5d5784'],8,-40,1,-40,60],hamster:[['#fff3dc'],8,-4,1,-46,8],panda:[['#fff3dc','#d8c09a'],9,-6,2,-50,12]};
// 말풍선
function talk(r,s,d=1.1){if(R.rs.filter(q=>q.say&&q.sayT>T).length<(R.rs.length>6?3:2)||d>1.2){r.say=s;r.sayT=T+d;r.say0=T}}
const pick=a=>a[Math.random()*a.length|0];
function step(dt){
 shake=Math.max(0,shake-dt*2.6);
 T+=dt;const c=Math.ceil(-T/.8);if(T<.05&&c!==R.cd){R.cd=c;if(c>0)Snd.beep(false);else{Snd.beep(true);Snd.mus(true);say('편의점까지 달려!')}}
 let lead=-1e9,tail=1e9;
 for(const r of R.rs){const x=px(r,T);r.vx=(x-(r.X||0))/Math.max(dt,.001);r.X=x;r.ph+=T<0?dt*5:(4+Math.min(r.vx,640)*(r.a.s>3?.042:.058)*(r.a.s===1?1.15:1)/Math.sqrt(R.sc))*dt*(r.vx>8?1:0);
  const S=R.sc,Y=r.y;
  while(r.e<r.ev.length&&r.ev[r.e].t<=T){const e=r.ev[r.e++];r.cur=e;const nm=r.a.n;
   const who=r.no+'번 '+nm;
   if(e.k==='pass'){r.old.push({q:r.tm.legs[r.leg],x:R.zone[e.l-1],t:T});r.leg=e.l;const q=r.tm.legs[e.l];r.a=q.a;r.no=q.no;r.pt=T;r.cur=null;r.say=null;Snd.item();talk(r,pick(['바통 받았다!','나만 믿어!','간다아아!','맡겨 줘!']),1.25);say(TNM[r.tm.t]+' 바통 터치! '+q.no+'번 '+q.a.n+' 출발!');
    for(let i=0;i<10;i++)P(x+30*S,Y-50*S,{vx:Math.cos(i*.63)*170,vy:Math.sin(i*.63)*170,l:.5,m:.5,s:5*S,c:i%2?'#fff':r.col,yy:Y});continue}
   if(e.k==='skill'){R.cut={r:{a:r.a,no:r.no,col:r.col},t:T};msgT=0;({pig:'fart',tiger:'roar',horse:'magic',cat:'magic',rabbit:'jump'}[r.a.id]?Snd[{pig:'fart',tiger:'roar',horse:'magic',cat:'magic',rabbit:'jump'}[r.a.id]]():Snd.boost());if(r.a.id==='dragon'||r.a.id==='gold')Snd.roar();talk(r,SKSAY[r.a.id],1.3);shake=Math.max(shake,r.a.id==='tiger'?1:.45)}
   if(e.k==='item'){r.open[e.b]=T;const I=IT[e.i];Snd.item();if(['rocket','ramen','cola'].includes(e.i))Snd.boost();if(e.i==='dud'){Snd.trip();shake=Math.max(shake,.5)}talk(r,I[1],1.25);say(who+' '+I[0]);
    for(let i=0;i<9;i++)P(x,Y-40*S,{vx:Math.cos(i*.7)*150,vy:Math.sin(i*.7)*150,l:.45,m:.45,s:5*S,c:NC[i],yy:Y})}
   if(e.k==='trip'){Snd.trip();talk(r,pick(['으악!','어이쿠!','꽈당!','데굴데굴~']),1.25);shake=Math.max(shake,.5);if(e.from!==undefined){r.fall=2;say(who+', 바나나에 미끌!')}else{r.fall=r.obs[e.o].kind===2?2:e.o%2;r.hit[e.o]=T;say('앗! '+josa(who,'이','가')+' 넘어졌어요')}}
   if(e.k==='ice'){Snd.ice();talk(r,'꽁꽁…',1.25);say(josa(who,'이','가')+' 얼었어요!')}
   if(e.k==='scare')talk(r,pick(['히익!','엄마야!','살려줘!']),1.25);
   if(e.k==='jump'){Snd.jump();if(Math.random()<.4)talk(r,pick(['폴짝!','에헤헤!','안 걸리지롱~']),.9);if(msgT<.6)say(who+', 폴짝 피했어요!')}}
  if(r.cur&&T>r.cur.t+r.cur.d)r.cur=null;
  const ce=r.cur,kk=ce&&T>0?(ce.k==='item'?ce.i:ce.k==='skill'?r.a.id:''):'',rn=()=>Math.random()-.5,tr=TRAIL[kk];
  if(tr)for(let i=0;i<tr[3];i++)P(x+(tr[4]||-60)*S,Y+(tr[2]+rn()*tr[5])*S,{vx:-90-Math.random()*90,vy:rn()*60,l:tr[6]||.45,m:tr[6]||.45,s:tr[1]*S*(.7+Math.random()*.6),c:pick(tr[0]),yy:Y,ln:kk==='pig'})
  else if(r.vx>150){if(Math.random()<dt*15)P(x-40*S,Y-4,{vx:-60-Math.random()*60,vy:-25-Math.random()*45,l:.5,m:.5,s:(6+Math.random()*8)*S,c:'#fff3dc',yy:Y,ln:1});
   if(!r.cur&&Math.random()<dt*(T>13?6:2.5))P(x+8*S,Y-120*S,{vx:-110-Math.random()*90,vy:-90-Math.random()*60,g:420,l:.6,m:.6,s:5.5*S,c:'#7fd3ff',yy:Y,dr:1})}
  if(!r.cur&&!r.done&&T>.8&&Math.random()<dt*.12)talk(r,pick(r.a.say));
  if(r.fin&&T>=r.fin&&!r.done){r.done=1;if(r.rank===0){Snd.mus(false);Snd.win();say(R.team?TNM[r.tm.t]+' 1등이에요!':r.no+'번 '+josa(r.a.n,'이','가')+' 1등이에요!');msgT=3;for(let i=0;i<130;i++)conf.push({x:Math.random()*W,y:-Math.random()*260,v:70+Math.random()*90,r:Math.random()*6,s:4+Math.random()*5,c:['#ff6f86','#ffd84d','#6fcf97','#6fb7ff','#c79bff'][i%5]})}else Snd.pop()}
  if(!r.done&&!r.last&&x>LEN*.76){r.last=1;if(!R.fin){R.fin=1;say('마지막 힘을 내요!');msgT=2.2;shake=.4}}
  lead=Math.max(lead,x);tail=Math.min(tail,x)}
 // 카메라: 모두 보이도록 천천히 멀어진다
 if(T<=R.end){const sp=lead-tail,z=T<=0?1:cl(W*.8/Math.max(sp+130,1),.68,1),k=1-Math.exp(-dt*3);zoom=lerp(zoom,z,k);
 const vw=W/zoom;let tc=T<=0?-W*.22:Math.max(lead-vw*.74,-W*.22);tc=Math.min(tc,LEN+400-vw);cam=T<=0?tc:lerp(cam,tc,1-Math.exp(-dt*6))}
 const L=R.order[R.order.length-1];
 if(T>R.end){if(!R.foc){R.foc=1;R.fz=cl(205/(({gold:150,dragon:148,rabbit:166,horse:152,chick:150,snail:146,turtle:116}[L.a.id]||132)*L.a.k*R.sc),1.1,1.75);Snd.lose();shake=.7;say(R.team?TNM[L.tm.t]+' 꼴찌!':L.no+'번 '+L.a.n+' 꼴찌!');msgT=3;talk(L,R.team?'얘들아… 미안!':'설마… 나야?',2.2)}
  const e=1-Math.exp(-dt*6),z=R.fz;zoom=lerp(zoom,z,e);cam=lerp(cam,L.X+sk(L.y)+10-W/zoom/2,e);camY=lerp(camY,-30/zoom-(L.y-H),e)}
 msgT-=dt;if(T>R.end+1.9&&mode==='race'){show('res');result()}}
function result(){R.t0=performance.now();Snd.drum();const L=$('list'),m=R.order;L.innerHTML='';m.forEach((r,i)=>{const d=document.createElement('div');if(i===m.length-1)d.className='last';d.innerHTML=`<span>${i===m.length-1?'꼴찌':i+1+'등'}</span>${R.team?`<em style="color:${i===m.length-1?'#fff':r.col}">${TNM[r.tm.t]}</em>`+r.tm.mem.map(q=>`<u style="background:${r.col}">${q.no}</u>`).join(''):`<u style="background:${r.col}">${r.no}</u>${r.a.n}`}`;L.append(d)});L.style.gridTemplateColumns='1fr'}

/* 그리기 */
function bg(c,z){ // 하늘과 먼 언덕
 const s=g.createLinearGradient(0,0,0,200);s.addColorStop(0,'#7fd0ff');s.addColorStop(1,'#e2f7ff');g.fillStyle=s;g.fillRect(0,0,W,H);
 el(g,W-90,62,30,30,'#ffe680');el(g,W-90,62,40,40,'rgba(255,236,150,.4)');el(g,W-99,59,3,4,'#c98a2b');el(g,W-81,59,3,4,'#c98a2b');pth(g,`M${W-96} 67q6 6 12 0`,null,'#c98a2b',2.5);
 const loop=(sp,gap,f)=>{const o=c*sp;for(let i=Math.floor(o/gap)-1;i*gap-o<W+gap;i++)f(i*gap-o,i)};
 loop(.05,230,(x,i)=>{const y=45+rnd(i)*55;g.fillStyle='#fff';for(const[a,b,r]of[[0,0,20],[22,-9,24],[46,0,19],[23,6,22]]){g.beginPath();g.ellipse(x+a,y+b,r,r*.8,0,0,TAU);g.fill()}});
 loop(.12,260,(x,i)=>el(g,x,215,190,75+rnd(i)*40,i%2?'#b9e8a0':'#a9e0a0'));
 loop(.25,120,(x,i)=>{const h=30+rnd(i+9)*18,y=176;g.fillStyle='#a87950';g.fillRect(x-4,y-10,8,26);const cc=['#7ccf83','#ffb7cf','#8ddb8a','#69c48a'][Math.abs(i)%4];el(g,x,y-h*.7,h*.62,h*.72,cc);el(g,x-h*.2,y-h*.95,h*.2,h*.16,'rgba(255,255,255,.35)')})}
function ground(c,z){ // 월드 좌표(z 적용 뒤)
 const vw=W/z,top=H-(H-186)/1;g.fillStyle='#93dc7c';g.fillRect(c-10,172,vw+20,240);
 for(let i=Math.floor(c/44)-1;i*44<c+vw+44;i++){g.beginPath();g.roundRect(i*44+8,158,9,26,4);g.fillStyle='#fff';g.fill()}g.fillStyle='#fff';g.fillRect(c-10,165,vw+20,6);
 g.fillStyle='#ffdca3';g.fillRect(c-10,196,vw+20,230);g.fillStyle='#ffd08a';for(let i=Math.floor(c/260)-1;i*260<c+vw+260;i++){pth(g,`M${i*260+47} 196h130L${i*260+177-101} 420h-130Z`,'#ffd392')}
 g.fillStyle='#fff';g.fillRect(c-10,192,vw+20,5);
 for(let i=Math.floor(c/90)-1;i*90<c+vw+90;i++){const x=i*90+rnd(i)*50,y=180+rnd(i+3)*8;el(g,x,y,3.6,3.6,['#ff8fb0','#fff','#ffe25c'][Math.abs(i)%3]);el(g,x,y,1.5,1.5,'#ffb03a')}}
function line(x0,fin){const y1=197,y2=400,n=14;for(let i=0;i<n;i++)for(let j=0;j<(fin?3:1);j++){const a=lerp(y1,y2,i/n),b=lerp(y1,y2,(i+1)/n);g.fillStyle=fin?((i+j)%2?'#4a4152':'#fff'):'#fff';g.beginPath();const o=j*13;g.moveTo(x0+sk(a)+o,a);g.lineTo(x0+sk(a)+o+13,a);g.lineTo(x0+sk(b)+o+13,b);g.lineTo(x0+sk(b)+o,b);g.fill()}}
function gate(x0,txt,col,front){const a=x0+sk(197)+18,b=x0+sk(396)+18;if(!front){g.fillStyle=col;g.beginPath();g.roundRect(a-6,70,12,130,5);g.fill();
  pth(g,`M${a+12} 52L${b+6} 92V136L${a+12} 92Z`,col,'#fff',5);return}
 g.fillStyle=col;g.beginPath();g.roundRect(b-7,120,14,282,6);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();const mx=(a+b)/2+6;g.save();g.translate(mx,92);g.rotate(Math.atan2(-42,a-b));g.textAlign='center';g.textBaseline='middle';g.font=`900 26px ${FONT}`;g.fillStyle='#fff';g.fillText(txt,0,1);g.restore()}
// 결승점 편의점
function store(x){const q=(a,b,w,h,f,s,r=4)=>{g.beginPath();g.roundRect(x+a,b,w,h,r);g.fillStyle=f;g.fill();if(s){g.strokeStyle=s;g.lineWidth=3;g.stroke()}};
 q(-115,62,230,124,'#fffaf0','#8a7a70');q(-104,100,92,64,'#c9f0ff','#7ab6cc');q(8,100,96,64,'#c9f0ff','#7ab6cc');
 for(let i=0;i<8;i++){const c=['#ff7f98','#ffd64d','#6fc3ff','#8fdc7a'][i%4];q((i<4?-98:14)+i%4*22,i%2?140:136,16,i%2?22:26,c,null,5);q((i<4?-98:14)+i%4*22,i%2?110:114,16,i%2?18:14,['#fff2c4','#ffc0cf'][i%2],null,5)}q(-98,131,80,3,'#7ab6cc');q(14,131,84,3,'#7ab6cc');
 for(let i=0;i<10;i++)q(-120+i*24,84,24,15,i%2?'#fff':'#22a86b',null,5);q(-120,44,240,42,'#22a86b','#fff',8);text('24시 편의점',x,66,26,'#fff')}
// 울타리에 매단 깃발
function flags(c,vw){for(let i=Math.floor(c/30)-1;i*30<c+vw+30;i++)pth(g,`M${i*30} 143h22l-11 17Z`,['#ff7f98','#ffd64d','#6fc3ff','#8fdc7a'][((i%4)+4)%4]);g.fillStyle='#fff';g.fillRect(c-10,141,vw+20,3)}
function bubble(r,x,y){const q=T-r.say0,k=q<.12?q/.12*1.15:1,s=r.say;g.font=`900 15px ${FONT}`;const w=g.measureText(s).width+18;at(g,x,y,Math.sin(q*14)*.03,()=>{g.beginPath();g.roundRect(-w/2,-25,w,25,12);g.fillStyle='#fff';g.fill();g.strokeStyle='#5a3b36';g.lineWidth=2.5;g.stroke();pth(g,'M-8-2L-13 9L4-2Z','#fff');pth(g,'M-8 0L-13 9L4 0',null,'#5a3b36',2.5);text(s,0,-12,15,'#5a3b36')},k,k)}
const OB=[(h)=>{el(g,0,-11,20,14,'#b9b4c4','#7f7a90');el(g,-6,-16,7,4,'#dcd8e6')}, // 돌
 h=>{g.beginPath();g.roundRect(-22,-20,44,18,9);g.fillStyle='#b98352';g.fill();g.strokeStyle='#7d5230';g.lineWidth=3;g.stroke();el(g,17,-11,6,9,'#f3d3a4','#7d5230',2.5)}, // 통나무
 h=>pth(g,'M-4-20Q-2-26 3-20Q18-14 22-2Q10-6 4-10Q2-4-2 0Q-6-6-6-10Q-14-4-22-2Q-18-14-4-20Z','#ffe04d','#c99a1e'), // 바나나 껍질
 h=>{for(const x of[-12,0,12])el(g,x,-12-(x?0:6),13,12,'#69c46c','#3f8a4c');el(g,-8,-14,3,3,'#ff7f9a');el(g,8,-18,3,3,'#ff7f9a')}, // 덤불
 h=>{g.beginPath();g.roundRect(-20,-28,40,16,5);g.fillStyle='#ff8fa0';g.fill();g.strokeStyle='#c9566c';g.lineWidth=3;g.stroke();g.fillStyle='#fff';g.fillRect(-7,-26,13,12);pth(g,'M-14-11V0M14-11V0',null,'#c9566c',5)}]; // 허들
function text(s,x,y,sz,f,st,w,al='center'){g.font=`900 ${sz}px ${FONT}`;g.textAlign=al;g.textBaseline='middle';if(st){g.strokeStyle=st;g.lineWidth=w;g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=f;g.fillText(s,x,y)}
function badge(x,y,r,k=1){at(g,x,y,0,()=>{pth(g,'M-6 11L0 19L6 11Z',r.col);el(g,0,0,14,14,r.col,'#fff',3);text(String(r.no),0,1,r.no>9?15:18,'#fff')},k,k)}
function runner(r,lead){const S=R.sc,a=r.a,id=a.id,x=r.X+sk(r.y)+(r.pt?64*R.sc*Math.pow(1-cl((T-r.pt)/.9),2):0),y=r.y,e=r.cur,o={t:T+9,ex:'run',run:1};let up=0,rot=0,sx=1,sy=1,ph=r.ph,dx=0,py=-50,body=()=>animal(g,a,ph,o),pre=null,post=null,big=1;
 const flash=Math.sin(T*46),speed=()=>{g.strokeStyle='rgba(255,255,255,.85)';g.lineCap='round';for(let i=0;i<5;i++){const q=(T*5+i*.37)%1;g.lineWidth=(4-i*.4)*S;g.beginPath();g.moveTo(x-(80+q*150)*S,y-(12+i*27)*S);g.lineTo(x-(150+q*170)*S,y-(12+i*27)*S);g.stroke()}};
 if(T<0){o.run=.35;if((T*1.3+r.y)%2>1.85)o.ex='blink'}
 if(T>0&&!e&&!r.done){ // 온몸으로 달리기: 늘어났다 줄어들었다, 앞으로 숙이고, 표정도 바뀐다
  const z=Math.sin(ph*2+.8),k=(id==='rabbit'?.15:a.s>3?.09:.075)*cl(r.vx/250);sx=1+z*k;sy=1-z*k;rot=.05+Math.sin(ph)*.045;up=Math.max(0,Math.sin(ph*2))*a.jp*cl(r.vx/250);
  const f=Math.floor(T*.8+r.y*1.37)%4;o.ex=r.last&&f%2?'try':a.mood[f]}
 if(r.last&&!r.done||r.done&&r.vx>30)o.band=r.col;
 if(r.done){if(r.vx<30){up=Math.abs(Math.sin(T*7+r.rank))*(r.rank===0?26:12);o.ex='happy';o.run=.5;ph=T*7}else o.ex='happy';if(r.rank===R.rs.length-1){o.ex=T-r.fin<.7?'shock':'dizzy';up=0}}
 else if(e){const q=cl((T-e.t)/e.d),io=cl(Math.min(q*7,(1-q)*7)),k=e.k==='item'?e.i:e.k;
  if(k==='jump'){const m=Math.sin(Math.PI*q);up=m*78;rot=id==='turtle'||id==='pig'?TAU*q:-.38*Math.cos(Math.PI*q);sx=1-m*.1;sy=1+m*.14;o.ex='happy';o.run=1.2;ph=.9}
  if(k==='rocket'){pre=speed;o.boost=1;o.wheel=1;o.ex=q<.18?'shock':'boost';up=5+flash*3;rot=-.13+Math.sin(T*38)*.03;sx=1.13;sy=.93}
  if(k==='ramen'){pre=speed;o.wheel=1;o.ex='try';sx=1.08+flash*.04;rot=.1;dx=flash*2;post=()=>{ // 입에서 불
    const X=x+(a.hx+38)*S*a.k,Y=y+(a.hy+26)*S*a.k,f=(60+flash*14)*S*io;pth(g,`M${X} ${Y-6*S}Q${X+f*.6} ${Y-26*S} ${X+f*1.5} ${Y+4*S}Q${X+f*.6} ${Y+26*S} ${X} ${Y+8*S}Z`,'#ff7a3c','#e0452a',2);pth(g,`M${X} ${Y-3*S}Q${X+f*.5} ${Y-12*S} ${X+f} ${Y+3*S}Q${X+f*.5} ${Y+14*S} ${X} ${Y+5*S}Z`,'#ffe45c')}}
  if(k==='milk'){big=1+.85*io+Math.sin(q*40)*.04*io;o.ex='try';up=Math.abs(Math.sin(T*13))*10;if(Math.abs(Math.sin(T*13))<.2)shake=Math.max(shake,.28)}
  if(k==='gum'){up=(34+Math.sin(T*8)*9)*io;o.ex='happy';o.run=.3;rot=Math.sin(T*6)*.18;post=()=>{const Y=y-(up+62*a.k)*S,R1=82*S*io;el(g,x+8*S,Y,R1,R1*.96,'rgba(255,150,200,.38)','#ff7fb5',3);el(g,x-24*S,Y-R1*.5,R1*.2,R1*.12,'rgba(255,255,255,.9)',null,0,-.6)}}
  if(k==='cola'){pre=()=>{speed();at(g,x-6*S,y-(up+16)*S,-.12,()=>{g.beginPath();g.roundRect(-52,-17,78,32,12);g.fillStyle='#7a3b22';g.fill();g.strokeStyle='#4d2212';g.lineWidth=3;g.stroke();g.fillStyle='#ff5964';g.fillRect(-34,-17,34,32);g.fillStyle='#fff';g.fillRect(-28,-4,22,6);el(g,34,-1,12,8,'#7a3b22','#4d2212')},S,S)};up=26+flash*4;rot=-.16;o.run=.2;o.ex=q<.3?'shock':'happy'}
  if(k==='banana'||k==='ice'&&e.k==='item'){o.ex='try';rot=q<.5?-.3*q*2:.35*(1-q)*2;up=Math.sin(q*Math.PI)*24}
  if(k==='dud'){o.ex=q<.35?'shock':'dizzy';sy=q<.2?.75:1;sx=q<.2?1.25:1;o.run=.5;post=()=>{const X=x+a.hx*S*a.k,Y=y+(a.hy-34)*S*a.k;for(const[i,j,w]of[[-34,8,19],[36,8,19],[-24,-14,22],[26,-14,22],[0,-26,26]])el(g,X+i*S*a.k,Y+j*S*a.k,w*S*a.k,w*S*a.k,'#3d3540','#231e26',2);if(q<.3)el(g,x,y-60*S,q*300*S,q*260*S,`rgba(90,80,90,${.7-q*2.2})`)}} // 폭탄 머리
  if(k==='scare'){o.ex='shock';dx=Math.sin(T*70)*4;sy=1.08;o.wheel=1;up=6}
  if(k==='ice'&&e.k==='ice'){o.ex='shock';o.run=0;ph=1;post=()=>{const w=66*S*a.k,h=140*S*a.k;g.beginPath();g.roundRect(x-w*.85,y-h,w*1.95,h+4,10);g.fillStyle='rgba(160,225,255,.55)';g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();pth(g,`M${x-w*.6} ${y-h*.85}l${w*.35} ${h*.25}M${x+w*.6} ${y-h*.4}l${w*.25} ${h*.2}`,null,'rgba(255,255,255,.9)',4)};if(q>.75)dx=Math.sin(T*80)*3}
  if(k==='trip'){o.ex='dizzy';o.t=T;
   if(q<.45){const p=q/.45;o.ex=p<.55?'shock':'dizzy';o.run=1.3;ph=T*30;
    if(r.fall===2){sx=Math.cos(p*TAU*2)||.05;up=Math.sin(Math.PI*p)*14;rot=.12} // 바나나: 빙글빙글
    else if(r.fall){rot=TAU*2*p*(2-p);up=Math.abs(Math.sin(Math.PI*2*p))*(46-26*p)} // 데굴데굴
    else{rot=1.25*Math.min(1,p*1.6);up=Math.sin(Math.PI*Math.min(1,p*1.25))*52}} // 앞으로 철퍼덕
   else if(q<.85){if(r.fall===0){const m=cl((q-.68)*8);rot=1.25*(1-m);up=-14*(1-m);o.run=.5;ph=T*16;sy=.94}else{sy=.66+Math.sin(cl((q-.45)*9)*Math.PI)*.16;sx=1.2;o.run=.15}dx=Math.sin(T*24)*1.5}else{up=Math.sin((q-.85)/.15*Math.PI)*12;o.run=.3}}
  if(k==='skill'){pre=speed;o.ex='boost';switch(id){
   case'turtle':body=()=>shell(g,T);up=Math.abs(Math.sin(q*9))*12;rot=Math.sin(T*18)*.09;break;
   case'snail':sx=1+.55*io;sy=1-.22*io;o.ex='happy';o.sw=-.7*io;break;
   case'penguin':rot=1.32*io;up=-16*io;py=-50;o.ex='happy';o.run=.4;break;
   case'chick':{up=(86+Math.sin(T*9)*12)*io;rot=-.15;o.ex='try';const w=Math.sin(T*44);pre=()=>{speed();wing(x-18*S,y-(up+44)*S,w,'#fff5bd','#d9a01f',S*.9)};post=()=>wing(x-10*S,y-(up+40)*S,-w,'#ffe066','#d9a01f',S);break}
   case'panda':rot=TAU*3*q;py=-48;sx=.92;sy=.92;o.ex='happy';up=Math.abs(Math.sin(q*12))*14;break;
   case'pig':o.wheel=1;o.ex=q<.25?'pant':'try';up=8+flash*4;rot=-.12;sx=1.1;break;
   case'hamster':{o.wheel=1;o.ex='try';const X=x+8*S,Y=y-58*S,R1=74*S;pre=()=>{speed();el(g,X,Y,R1,R1,'rgba(255,255,255,.3)','#e58f3c',6*S);for(let i=0;i<8;i++){const t=T*13+i*TAU/8;pth(g,`M${X} ${Y}L${X+Math.cos(t)*R1} ${Y+Math.sin(t)*R1}`,null,'rgba(229,143,60,.55)',3)}};post=()=>el(g,X,Y,R1,R1,null,'#ffb45c',3*S);up=8;break}
   case'cat':dx=Math.sin(T*30)*14;pre=()=>{speed();for(let i=3;i>0;i--){g.save();g.globalAlpha=.16+.12*(3-i);g.translate(x-i*52*S*io,y-Math.abs(Math.sin(T*12+i))*26*S);g.scale(S,S);animal(g,a,ph+i,{ex:'boost',run:1,t:T});g.restore()}};break;
   case'dog':o.wheel=1;o.ex='pant';post=()=>{const X=x+104*S+Math.sin(T*9)*7*S,Y=y-104*S+Math.cos(T*11)*8*S;pth(g,`M${x-20*S} ${y-60*S}Q${x+10*S} ${y-190*S} ${X} ${Y-34*S}L${X} ${Y-8*S}`,null,'#a87950',3);at(g,X,Y,Math.sin(T*9)*.4,()=>bone(g),S*1.3,S*1.3)};break;
   case'rabbit':{const m=Math.sin(Math.PI*q);up=m*170;sy=1+m*.12;sx=1-m*.06;rot=TAU*q*(q>.2&&q<.8?1:q<.2?0:1)*0-.3*Math.cos(Math.PI*q);o.ex=q<.5?'happy':'try';o.run=1.2;ph=.9;break}
   case'gold':{o.ex=q<.5?'happy':'try';o.run=.25;up=(50+Math.sin(T*8)*8)*io;const bolt=(X,Y,h,s)=>pth(g,`M${X} ${Y}l${-13*s} ${h*.45}h${9*s}l${-11*s} ${h*.55}l${27*s} ${-h*.62}h${-10*s}l${10*s} ${-h*.38}Z`,'#fff27a','#e0a012',2.5);
    pre=()=>{speed();for(let i=0;i<3;i++)if((T*7+i*1.3)%2<1.1)bolt(x+(-46+i*48)*S,y-(up-12)*S,(up-6)*S,S*.9);for(const[i,j,w]of[[-46,2,24],[46,2,24],[-20,-8,28],[22,-8,28],[0,8,34]])el(g,x+i*S,y-(up-8-j)*S,w*S,w*.72*S,'#fff','#9fb8dd',3);el(g,x,y-(up-10)*S,56*S,13*S,'#fff')};post=()=>{if((T*5)%1<.45){bolt(x+92*S,y-(up+150)*S,74*S,S);bolt(x-72*S,y-(up+140)*S,62*S,S*.85)}};break}
   case'dragon':{o.ex='try';o.fly=io;o.run=.5;up=(38+Math.sin(T*10)*9)*io;rot=-.08;post=()=>{ // 불을 길게 내뿜는다
    const X=x+(a.hx+30)*S*a.k,Y=y-up*S+(a.hy+28)*S*a.k,f=(120+flash*22)*S*io,F=(l,h,c,s)=>pth(g,`M${X} ${Y-7*S}Q${X+l*.5} ${Y-h} ${X+l*.8} ${Y-h*.8}Q${X+l*.86} ${Y-h*.2} ${X+l*1.12} ${Y-h*.25+flash*6}Q${X+l*.92} ${Y+h*.25} ${X+l*.95} ${Y+h*.8}Q${X+l*.5} ${Y+h} ${X} ${Y+8*S}Z`,c,s,2.5);F(f*1.35,46*S,'#ff6a35','#d13a22');F(f*1.05,31*S,'#ffa53d');F(f*.72,17*S,'#fff0a0')};break}
   case'tiger':o.ex='try';big=1+.3*io;post=()=>{for(let i=0;i<4;i++){const p=(q*2.2+i*.25)%1;g.beginPath();g.arc(x+56*S,y-78*S,(30+p*190)*S,-.75,.75);g.strokeStyle=`rgba(255,150,40,${1-p})`;g.lineWidth=9*S*(1-p)+1;g.stroke()}};break;
   case'horse':{o.ex='happy';up=(30+Math.sin(T*9)*9)*io;const w=Math.sin(T*16);pre=()=>wing(x-14*S,y-(up+66)*S,w,'#f3e8ff','#a78bda',S*1.25);post=()=>{wing(x-4*S,y-(up+60)*S,w*.8,'#fff','#a78bda',S*1.4);const X=x+(a.hx+9)*S*a.k,Y=y-up*S+(a.hy-44)*S*a.k;at(g,X,Y,.35,()=>{pth(g,'M-9 0L0-52L9 0Z','#ffe27a','#d99a17',2.5);pth(g,'M-7-10L5-15M-5-22L4-27M-3-34L2-38',null,'#d99a17',2.5)},S,S);for(let i=0;i<3;i++)star(x+Math.cos(T*4+i*2.1)*86*S,y-(86+Math.sin(T*5+i*2)*50)*S,8*S,RB[i*2])};break}}}
  }
 el(g,x,y+1,46*S*big*Math.max(.35,1-Math.max(0,up)/190),8*S,'rgba(110,70,40,.22)');
 if(pre)pre();
 if(r.last&&!r.done)for(let i=0;i<4;i++){const f=Math.sin(T*20+i*2)*7,X=x+(-46+i*25)*S,h=(34+i%2*18+f)*S;pth(g,`M${X-13*S} ${y-2}Q${X-17*S} ${y-h*.6} ${X-8*S} ${y-h}Q${X+14*S} ${y-h*.5} ${X+13*S} ${y-2}Z`,i%2?'rgba(255,196,60,.75)':'rgba(255,120,70,.7)')}
 g.save();g.translate(x+dx,y-up*S);g.scale(S*sx*big,S*sy*big);if(rot){g.translate(0,py);g.rotate(rot);g.translate(0,-py)}body();g.restore();
 if(post)post();if(R.team&&!r.done)at(g,x+58*S,y-(up+17)*S,.2+Math.sin(ph)*.3,onigiri,S*1.05,S*1.05);
 const hh=(id==='rabbit'?166:id==='horse'?e&&e.k==='skill'?178:152:id==='turtle'?116:id==='chick'?150:id==='gold'?150:id==='dragon'?148:id==='snail'?146:132)*S*a.k*big;
 if(e&&e.k==='trip'&&T-e.t>.45)for(let i=0;i<3;i++){const q=T*6+i*2.1;star(x+18*S+Math.cos(q)*34*S,y-hh*.72+Math.sin(q)*9*S,10*S,'#ffd93b')}
 r.top=y-up*S-hh;r.bx=x+14*S;
 if((r===lead&&T>1&&!R.order[0].done)||(r.done&&r.rank===0)){crown(r.bx,r.top-3,S*1.1);r.top-=20*S}}
function wing(x,y,w,f,s,k){at(g,x,y,-.5+w*.75,()=>pth(g,'M6 4Q-12-42-56-42Q-68-32-54-26Q-66-16-49-12Q-56 0-38-1Q-22 12 6 4Z',f,s,3),k,k)}
// 바통 대신 삼각김밥
const onigiri=()=>{pth(g,'M0-17Q5-17 8-11L17 7Q19 14 11 14H-11Q-19 14-17 7L-8-11Q-5-17 0-17Z','#fff','#4a4152',2.5);g.fillStyle='#2f3a35';g.fillRect(-6,2,12,11.5)};
// 바통을 기다리는 친구와 다 뛰고 응원하는 친구
function mates(r){const S=R.sc,vis=x=>x>cam-90&&x<cam+W/zoom+90,one=(q,x,up,o,ph)=>{el(g,x,r.y+1,44*S,8*S,'rgba(110,70,40,.2)');at(g,x,r.y-up*S,0,()=>animal(g,q.a,ph,o),S,S);badge(x+12*S,r.y-up*S-TALL(q.a)*S-15,{no:q.no,col:r.col},.72)};
 for(const o of r.old){const x=o.x+sk(r.y)-8,t=T-o.t;if(vis(x)&&o.q!==r.tm.legs[r.leg])one(o.q,x,t<.35?0:Math.abs(Math.sin(t*6))*13,{run:.35,ex:t<.8?'pant':'happy',t:T},t*5)}
 for(let k=r.leg+1;k<r.tm.legs.length;k++){const q=r.tm.legs[k],x=R.zone[k-1]+sk(r.y)+64*S,near=R.zone[k-1]-r.X<700;if(vis(x)&&q!==r.tm.legs[r.leg])one(q,x,near?Math.abs(Math.sin(T*10+k))*16:0,{run:near?.8:.3,ex:near?'try':'run',t:T},near?T*13:Math.sin(T*3)*.3)}}
function tag(r){const S=R.sc;if(r.done)text(`${r.rank+1}등`,r.X+sk(r.y)-46*S,r.y+5,17,'#ee4f70','#fff',4.5)}
// 던진 바나나·얼음컵이 날아가는 모습
function throws(){for(const h of R.throws){const q=1-(h.e.t-T)/.8;if(q<0||q>1)continue;const x0=h.by.X+sk(h.by.y),x1=h.r.X+sk(h.r.y),y0=h.by.y-80*R.sc,y1=h.r.y-70*R.sc;at(g,lerp(x0,x1,q),lerp(y0,y1,q)-Math.sin(q*Math.PI)*90,T*15,()=>{if(h.e.k==='ice'){pth(g,'M-12-14H12L8 16H-8Z','#bfeaff','#4aa3d6',2.5);g.fillStyle='#fff';g.fillRect(-7,-9,7,7);g.fillRect(1,-3,6,6)}else pth(g,'M-18-8Q-6 14 18 4Q20-2 14-3Q-2 0-12-13Z','#ffe04d','#c99a1e',2.5)},1.1,1.1)}}
// 특기 컷인: 쓸데없이 웅장하게
function cutin(){const c=R.cut;if(!c)return;const q=(T-c.t)/1.15;if(q>1||q<0){R.cut=null;return}const r=c.r,i=1-Math.pow(1-cl(q*5),3),o=cl((q-.84)*6.2),X=lerp(-W,0,i)+o*W,y=46,h=74;g.save();g.translate(X,0);
 const P=new Path2D(`M${W*.14} ${y}H${W*.88}L${W*.84} ${y+h}H${W*.1}Z`);g.fillStyle=r.col;g.fill(P);g.save();g.clip(P);
 for(let k=0;k<16;k++){const z=rnd(k+3),X2=W-((T*900*(.6+z)+k*97)%(W*1.2));g.fillStyle='rgba(255,255,255,.28)';g.fillRect(X2,y+z*h,120+z*130,2+rnd(k)*5)}
 g.save();g.translate(W*.25+Math.sin(T*50)*1.5,y+h*.56);g.scale(1.02,1.02);head(g,r.a,r.a.id==='pig'||r.a.id==='horse'?'happy':'try',Math.sin(T*20)*.1);g.restore();g.restore();g.strokeStyle='#fff';g.lineWidth=5;g.stroke(P);
 const s=1+Math.max(0,.2-q)*1.6;g.save();g.translate(W*.58,y+h*.6);g.scale(s,s);text(r.a.sk+'!',0,4,34,'#fff','rgba(60,20,50,.85)',9);g.restore();text(`${r.no}번 ${r.a.n}의 특기`,W*.58,y+15,14,'#fff','rgba(60,20,50,.7)',4);g.restore()}
function star(x,y,r,c){g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#d99a17';g.lineWidth=1.5;g.stroke()}
function crown(x,y,s){at(g,x,y+Math.sin(T*6)*2,-.06,()=>{pth(g,'M-18 8L-21-12L-9-2L0-17L9-2L21-12L18 8Z','#ffd640','#cf9210',2.5);el(g,0,1,3,3,'#ff6f86')},s,s)}
function hud(){if(R.foc){text(msg,W/2,40,34,'#fff','#4a7fd0',10);return}const x0=W*.2,x1=W*.8,y=24;g.beginPath();g.roundRect(x0-16,y-7,x1-x0+32,14,7);g.fillStyle='rgba(255,255,255,.75)';g.fill();for(const z of R.zone)el(g,lerp(x0,x1,z/LEN),y,3.5,3.5,'#e8637f');text('편의점',x1+44,y,13,'#fff','#e8637f',4);
 for(const r of [...R.rs].sort((a,b)=>a.X-b.X)){const x=lerp(x0,x1,cl(r.X/LEN));g.save();g.translate(x-1,y+1);g.scale(.23,.23);head(g,r.a,'run',0);g.restore();el(g,x,y+17,6.5,6.5,r.col,'#fff',1.5);text(String(r.no),x,y+17.5,8.5,'#fff')}
 cutin();
 if(msgT>0&&T>0&&!R.cut){const k=cl(msgT*4);g.globalAlpha=k;const z=1+cl((msgT-(msg.includes('1등')||msg.includes('꼴찌')?2.85:1.55))*2,0,.35);g.save();g.translate(W/2,64);g.scale(z,z);text(msg,0,0,24,'#fff','#e8637f',8);g.restore();g.globalAlpha=1}
 if(T<0){const c=Math.ceil(-T/.8),f=1-(-T/.8-(c-1)),s=1+Math.max(0,.35-f)*2;g.save();g.translate(W/2,H*.4);g.scale(s,s);text(String(c),0,0,130,'#fff','#e8637f',22);g.restore()}
 else if(T<.7){text('출발!',W/2,H*.4,96,'#fff','#ff9f3d',20)}}
function draw(dt){g.setTransform(K,0,0,K,0,0);const pc=R?cam:last*.02;bg(pc,1);
 if(!R){ground(pc,1);return}
 // 발밑을 기준으로 확대·축소
 g.save();g.translate(0,H);g.scale(zoom,zoom);g.translate(-cam+Math.sin(T*70)*shake*7,-H+camY+Math.cos(T*57)*shake*5);
 if(zoom<1){g.fillStyle='#93dc7c';g.fillRect(cam-10,150,W/zoom+20,60)}
 flags(cam,W/zoom);ground(cam,zoom);line(40,false);line(LEN+40,true);gate(40,'출발','#6fb7ff',0);store(LEN+250);for(const z of R.zone){line(z+40,false);gate(z+40,'바통존','#ff9a1f',0)}gate(LEN+40,'편의점','#22a86b',0);
 let lead=R.rs[0];for(const r of R.rs)if(r.X>lead.X)lead=r;
 for(const r of R.rs){const vw=W/zoom;
  r.obs.forEach((o,i)=>{const x=o.x+sk(r.y)+40*R.sc;if(x<cam-80||x>cam+vw+80)return;const h=r.hit[i];g.save();
   if(h){const q=T-h;if(q>.9){g.restore();return}g.translate(x+q*190,r.y-Math.sin(cl(q/.9)*Math.PI)*90);g.rotate(q*9);g.globalAlpha=cl((.9-q)*4)}else{el(g,x,r.y,22*R.sc,5*R.sc,'rgba(110,70,40,.2)');g.translate(x,r.y)}
   g.scale(R.sc*.95,R.sc*.95);OB[o.kind]();g.restore()});
  r.box.forEach((b,i)=>{const X=b.x+sk(r.y)+26*R.sc;if(X<cam-60||X>cam+vw+60||r.open[i]!==undefined)return;const Y=r.y-(20+Math.sin(T*5+i)*5)*R.sc;el(g,X,r.y,16*R.sc,4*R.sc,'rgba(110,70,40,.2)');at(g,X,Y,Math.sin(T*3+i)*.12,()=>{g.beginPath();g.roundRect(-17,-17,34,34,8);g.fillStyle=RB[(i*3+r.no)%6];g.fill();g.strokeStyle='#fff';g.lineWidth=3.5;g.stroke();text('?',0,1,25,'#fff','rgba(80,40,60,.45)',4)},R.sc,R.sc)});
  for(const p of parts)if(p.yy===r.y){const k=p.l/p.m;g.globalAlpha=k;if(p.dr)el(g,p.x+sk(r.y),p.y,p.s*.75,p.s*1.25,p.c,'#3f9fd6',1.5,Math.atan2(p.vy,p.vx)+Math.PI/2);else el(g,p.x+sk(r.y),p.y,p.s*(1.7-k*.8),p.s*(1.7-k*.8),p.c,p.ln?'rgba(190,140,90,.45)':null,1.5);g.globalAlpha=1}
  if(R.team)mates(r);runner(r,lead)}
 const only=R.foc&&mode==='race';if(!only)for(const r of R.rs)if(r.done)tag(r);
 const bub=()=>{for(const r of only?R.order.slice(-1):R.rs)if(r.say&&r.sayT>T)bubble(r,r.X+sk(r.y)-14*R.sc,Math.max(r.top-36,H-(H-104)/zoom-camY));};
 if(mode==='race'&&!only)bub();
 const bad=()=>{for(const r of only?R.order.slice(-1):R.rs)if(r.bx!==undefined)badge(r.bx,Math.max(r.top-16,H-(H-34)/zoom-camY),r,R.rs.length>8?.85:1)};if(mode==='race'&&!only){throws();bad()}
 for(const z of R.zone)gate(z+40,'바통존','#ff9a1f',1);gate(40,'출발','#6fb7ff',1);gate(LEN+40,'편의점','#22a86b',1);
 if(only){const l=R.order[R.order.length-1],X=l.X+sk(l.y);g.fillStyle=`rgba(35,30,75,${cl((T-R.end)*3)*.66})`;g.fillRect(cam-300,-400,W/zoom+600,1200);el(g,X+6,l.y+1,84*R.sc,17*R.sc,'rgba(255,240,170,.75)');runner(l,null);bad();bub()}
 g.restore();
 if(mode==='res'){podium()}else hud();
 for(const c of conf){c.y+=c.v*dt;c.r+=dt*4;if(c.y>H&&mode==='res')c.y=-10;g.save();g.translate(c.x+Math.sin(c.r)*8,c.y);g.rotate(c.r);g.fillStyle=c.c;g.fillRect(-c.s/2,-c.s/3,c.s,c.s*.66);g.restore()}}
// 결과: 꼴찌가 가운데 주인공, 1등은 옆에, 나머지는 작게(순위표)
function podium(){const t=performance.now()/1000,q=(performance.now()-R.t0)/1000,L=R.order[R.order.length-1],F=R.order[0],cx=W*.5,tall=r=>(r.a.id==='gold'?150:r.a.id==='dragon'?148:r.a.id==='rabbit'?166:r.a.id==='horse'?152:r.a.id==='turtle'?116:r.a.id==='chick'?150:r.a.id==='snail'?146:132)*r.a.k;T=t;
 const s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,'#33366b');s.addColorStop(1,'#6a5a9c');g.fillStyle=s;g.fillRect(0,0,W,H);
 g.save();g.translate(cx,210);g.rotate(t*.12);for(let i=0;i<14;i++){g.rotate(TAU/14);g.beginPath();g.moveTo(0,0);g.lineTo(-46,-560);g.lineTo(46,-560);g.fillStyle='rgba(255,226,130,.13)';g.fill()}g.restore();
 g.fillStyle='#ffdca3';g.fillRect(0,338,W,70);g.fillStyle='#fff';g.fillRect(0,334,W,5);
 at(g,cx,336,0,()=>{g.translate(0,-186);store(0)},1.2,1.2); // 뒤에 편의점
 pth(g,`M${cx-34} 0H${cx+34}L${cx+158} 372H${cx-158}Z`,'rgba(255,246,190,.3)');el(g,cx,370,158,22,'rgba(255,246,190,.55)'); // 조명
 // 1등
 const fx=W*(W<620?.13:.17),fs=Math.min(.95,128/tall(F)),up=Math.abs(Math.sin(t*3))*4;g.save();g.translate(fx,H);g.scale(.68,.68);g.translate(-fx,-H);g.beginPath();g.roundRect(fx-54,316,108,110,14);g.fillStyle='#ffd95c';g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.stroke();text('1등',fx,350,30,'#fff','rgba(150,95,20,.6)',6);
 g.save();g.translate(fx-10,316-up);g.scale(fs,fs);animal(g,F.a,t*5,{run:.4,ex:'happy',t});g.restore();const ft=316-up-tall(F)*fs;crown(fx+4,ft-2,1.1);badge(fx+4,ft-38,F,1.05);
 text(R.team?TNM[F.tm.t]:F.no+'번 '+F.a.n,fx,386,17,'#fff','rgba(60,40,90,.8)',5);g.restore();
 // 꼴찌
 const boom=q<.3?0:q<.5?2.2-1.2*(q-.3)/.2:1+Math.sin(t*5)*.025;
 if(R.team){const M=L.tm.mem,n=M.length,zig=n>3,wd=W*(W<700?.6:.56),st=Math.min(zig?84:150,wd/n),S0=Math.min(zig?1.12:1.35,st*(zig?2:1)/112),k=q<.35?2-Math.pow(q/.35,2):1;
  const put=i=>{const m=M[i],back=zig&&i%2,S=S0*k*(back?.92:1),x=cx+(i-(n-1)/2)*st+(q<.7?Math.sin(q*80+i)*(.7-q)*9:0),y=(back?318:376),cry=Math.floor(t*.7+i*.5)%2;el(g,x,y+1,46*S,8*S,'rgba(80,50,60,.28)');
   at(g,x-8*S,y,0,()=>animal(g,m.a,Math.sin(t*3+i)*.3,{run:.3,ex:cry?'dizzy':'try',t:t+i,band:L.col}),S*(1+Math.sin(t*9+i)*.012),S);
   const hx=x-8*S+(m.a.hx+9)*S*m.a.k,hy=y+(m.a.hy+4)*S*m.a.k;for(const d of[-1,1])for(let j=0;j<2;j++){const p=(t*1.3+j/2+i*.2)%1;el(g,hx+d*(30+p*36)*S,hy-8+p*p*80-p*30,4,6.5,`rgba(120,205,255,${1-p*.8})`,'rgba(60,140,210,.6)',1.1,-d*.5)}
   badge(x,y-TALL(m.a)*S-10,{no:m.no,col:L.col},.95)};
  for(let i=1;i<n&&zig;i+=2)put(i);for(let i=0;i<n;i+=zig?2:1)put(i);
  if(boom)at(g,cx,58,-.025,()=>text('편의점 우리가 쏜다!',0,0,Math.min(54,W*.066),'#fff','#ff4f6d',15),boom,boom);text('꼴찌 '+TNM[L.tm.t],cx,17,18,'#ffe27a','rgba(50,30,80,.85)',6);return}
 const k=q<.35?2.4-1.4*Math.pow(q/.35,2):1+Math.max(0,.55-q)*.35,S=Math.min(1.75,212/tall(L),W*.0027)*k,X=cx-14*S/k,sh=q<.7?Math.sin(q*80)*(.7-q)*9:0,cry=Math.floor(t*.7)%2,Y=374;
 el(g,cx,Y+1,70*S*.8,11,'rgba(80,50,60,.3)');g.save();g.translate(X+sh,Y);g.scale(S*(1+Math.sin(t*9)*.012),S*(1-Math.sin(t*9)*.012));animal(g,L.a,Math.sin(t*3)*.3,{run:.3,ex:cry?'dizzy':'try',t,band:L.col});g.restore();
 const hx=X+(L.a.hx+9)*S*L.a.k,hy=Y+(L.a.hy+4)*S*L.a.k;for(const m of[-1,1])for(let i=0;i<3;i++){const p=(t*1.3+i/3)%1;el(g,hx+m*(30+p*40)*S*.8,hy-10+p*p*95-p*34,4.5,7.5,`rgba(120,205,255,${1-p*.8})`,'rgba(60,140,210,.6)',1.2,-m*.5)}
 // 번쩍 든 카드와 간식 봉투
 at(g,cx+112,236+Math.sin(t*6)*7,.18+Math.sin(t*6)*.12,()=>{g.beginPath();g.roundRect(-34,-22,68,44,7);g.fillStyle='#2f2b3d';g.fill();g.strokeStyle='#ffd95c';g.lineWidth=3;g.stroke();g.fillStyle='#ffd95c';g.fillRect(-25,-10,14,11);text('꼴찌카드',4,11,11.5,'#ffd95c');star(22,-10,7,'#fff6c9')});
 [[-124,'삼각김밥','#22a86b'],[118,'과자','#ff7f98']].forEach(([dx,w,c],i)=>at(g,cx+dx*Math.min(1,W/620),368,Math.sin(t*4+i)*.05,()=>{pth(g,'M-14-46Q0-74 14-46',null,c,4);g.beginPath();g.roundRect(-30,-48,60,50,7);g.fillStyle='#fff';g.fill();g.strokeStyle=c;g.lineWidth=3.5;g.stroke();text(w,0,-22,13,c)}));
 badge(cx,Y-tall(L)*S/k-13,L,1.35);
 // 문구가 쾅!
 const z=q<.3?0:q<.5?2.2-1.2*(q-.3)/.2:1+Math.sin(t*5)*.025;if(z)at(g,cx,58,-.025,()=>text('편의점 내가 쏜다!',0,0,Math.min(58,W*.073),'#fff','#ff4f6d',15),z,z);
 text(`꼴찌 ${L.no}번 ${L.a.n}`,cx,17,18,'#ffe27a','rgba(50,30,80,.85)',6)}
// 시작 화면: 개인전은 한 명씩, 팀전은 삼각김밥을 이어 주는 모습
function home(now){const t=now/1000;for(const[id,ks]of[['solo',[13,12]],['team',[8,7,6]]]){const c=$(id).firstChild,w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2);if(!w)continue;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 const q=c.getContext('2d'),s=Math.min(h/205,w/400)*d;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,c.width,c.height);q.translate(c.width/2-14*s,c.height*.93);q.scale(s,s);
 ks.forEach((k,i)=>{const a=A[k],x=ks.length>2?(i-1)*108:(i-.5)*165+14,up=Math.abs(Math.sin(t*6+i*1.1))*9;el(q,x,1,42,7,'rgba(110,70,40,.16)');at(q,x,-up,.04,()=>animal(q,a,t*(8+i),{run:1,ex:['happy','try','run'][(i+Math.floor(t*.6))%3],t:t+i}),.95,.95)});
 if(id==='team'){const p=(t*.8)%2,k=Math.min(1,p%1*1.6),x=(Math.floor(p)-1+k)*108+34,G=g;g=q;at(q,x+8,-18-Math.sin(k*Math.PI)*125,k*TAU,onigiri,1.3,1.3);g=G}}}
function cards(now){for(const a of A){const c=a.cc,w=c.clientWidth,h=c.clientHeight;if(!w)continue;const d=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(w*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 const q=c.getContext('2d'),on=a.card.classList.contains('on'),t=now/1000,hq=(now-(a.hop||-1e9))/450,up=hq<1?Math.sin(hq*Math.PI)*26:0;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,c.width,c.height);
 const s=Math.min(h/232,w/165)*d*(a.ear==='horn'||a.ear==='antler'?.86:a.id==='rabbit'?.9:a.id==='horse'?.76:a.k>1.05?.98:1.06);q.translate(c.width/2-15*s,c.height*.7);q.scale(s,s);el(q,0,1,42,7,'rgba(110,70,40,.15)');q.translate(0,-up);const bl=(t+a.n.charCodeAt(0)*.37)%3>2.86;
 if(on){const z=Math.sin(t*(12+a.s*3));q.scale(1+z*.05,1-z*.05)}
 animal(q,a,on?t*(6+a.s*1.5):Math.sin(t*2+a.s)*.25,{run:on?1:.4,ex:on?(hq<1?'happy':a.mood[Math.floor(t*.7+a.n.charCodeAt(0))%4]):bl?'blink':'run',t})}}
// 휴대폰이 버거워하면 선명도를 낮춰 부드럽게, 시간은 실제 시계대로 흐른다(항상 30초 안)
let cf=0,slow=0;function frame(now){const dt=cl((now-last)/1000,0,1);last=now;if(dt<.3){slow=slow*.97+dt*.03;if(slow>.026&&Q>1){Q=Q>1.5?1.5:1;slow=.012;fit()}}if(mode==='race'){for(const p of parts){p.l-=dt;p.x+=p.vx*dt;p.vy+=p.g*dt;p.y+=p.vy*dt}parts=parts.filter(p=>p.l>0);step(dt);Snd.tick()}draw(dt);if(mode==='pick'&&++cf%2)cards(now);if(mode==='home'&&++cf%2)home(now);requestAnimationFrame(frame)}
upd();requestAnimationFrame(frame);
