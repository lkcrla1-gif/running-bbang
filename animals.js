// 동물 12마리: 전부 코드로 직접 그린다. 발밑이 (0,0), 오른쪽을 보고 달린다.
const A=[
 {id:'turtle',n:'거북이',nick:'엉금이',s:1,c:'#9ddb7f',d:'#5a9a4b',l:'#e3f7c4',ear:'none'},
 {id:'snail',n:'달팽이',nick:'느릿이',s:1,c:'#ffe0b0',d:'#c08a56',l:'#fff3da',ear:'stalk'},
 {id:'penguin',n:'펭귄',nick:'뒤뚱이',s:2,c:'#5f7fc0',d:'#36508a',l:'#ffffff',ear:'none',two:1},
 {id:'chick',n:'병아리',nick:'삐약이',s:2,c:'#ffe066',d:'#d9a01f',l:'#fff5bd',ear:'none',two:1},
 {id:'panda',n:'판다',nick:'동글이',s:3,c:'#ffffff',d:'#6b6474',l:'#ffffff',ear:'round',ec:'#4c4657',leg:'#4c4657'},
 {id:'pig',n:'돼지',nick:'꿀꿀이',s:3,c:'#ffc0cf',d:'#d97b95',l:'#ffe0e8',ear:'tri',ec:'#ff9fb6'},
 {id:'hamster',n:'햄스터',nick:'볼빵이',s:3,c:'#f5c48a',d:'#b57a42',l:'#fffaf0',ear:'round',ec:'#ffb3b3'},
 {id:'cat',n:'고양이',nick:'나비',s:4,c:'#c9cfe0',d:'#7c849e',l:'#ffffff',ear:'cat',ec:'#ffc2d0'},
 {id:'dog',n:'강아지',nick:'뭉치',s:4,c:'#fff0d6',d:'#b98a58',l:'#ffffff',ear:'flop',ec:'#c98f58'},
 {id:'rabbit',n:'토끼',nick:'깡총이',s:5,c:'#fff7fa',d:'#cf94a8',l:'#ffffff',ear:'long',ec:'#ffbfd0'},
 {id:'tiger',n:'호랑이',nick:'어흥이',s:5,c:'#ffbe55',d:'#a8661c',l:'#fff6e2',ear:'round',ec:'#fff0d0'},
 {id:'horse',n:'말',nick:'달그닥',s:5,c:'#d99a6c',d:'#87512f',l:'#ffe9d2',ear:'horse',ec:'#ffcfb0'},
 {id:'dragon',n:'붉은용',nick:'화르르',s:5,c:'#f4513f',d:'#8f1f22',l:'#ffe0a0',ear:'horn',ec:'#ffb347'},
 {id:'gold',n:'노란용',nick:'우르르',s:4,c:'#ffd43b',d:'#9c6a12',l:'#fff6cf',ear:'antler',ec:'#35c0b2'}];
const TAU=Math.PI*2;
const PER={
 turtle:{sk:'등껍질 회오리',hx:30,hy:-53,w:45,h:38,k:.98,jp:4,mood:['run','run','pant','run'],say:['허허, 서두르면 넘어져','나도… 간다…!','천천히… 빨리!'],win:'허허, 꾸준함이 최고지'},
 snail:{sk:'미끌미끌 대질주',hx:22,hy:-62,w:44,h:38,k:.9,jp:2,mood:['run','happy','run','try'],say:['미끌미끌~','집 들고 뛰는 중!','느려도 간다~'],win:'집까지 들고 1등!'},
 penguin:{sk:'배치기 썰매',hx:9,hy:-78,w:47,h:43,k:.95,jp:7,mood:['run','run','shock','try'],say:['뒤뚱뒤뚱!','어, 어, 미끄러져!','얼음이 그리워…'],win:'뒤뚱뒤뚱 우승!'},
 chick:{sk:'파닥파닥 비행',hx:9,hy:-78,w:46,h:44,k:.8,jp:13,mood:['try','run','happy','try'],say:['삐약! 삐약!','나 아기 아니야!','파닥파닥!'],win:'삐약! 봤지?'},
 panda:{sk:'데굴데굴 구르기',hx:22,hy:-74,w:55,h:45,k:1.08,jp:6,mood:['run','pant','run','blink'],say:['배고파아…','졸린데 뛰어야 해?','대나무 있는 데까지!'],win:'이제 자도 돼?'},
 pig:{sk:'방귀 부스터',hx:22,hy:-74,w:55,h:42,k:1.04,jp:8,mood:['happy','pant','run','happy'],say:['꿀꿀! 간식이다!','살 빠진다아~','헥헥… 꿀!'],win:'간식 주세요, 꿀!'},
 hamster:{sk:'무한 쳇바퀴',hx:22,hy:-74,w:57,h:43,k:.84,jp:9,mood:['run','try','run','pant'],say:['볼에 간식 있어!','쳇바퀴 실력이다!','찍찍찍찍!'],win:'쳇바퀴의 승리!'},
 cat:{sk:'그림자 분신술',hx:22,hy:-74,w:52,h:39,k:.98,jp:8,mood:['run','run','run','try'],say:['흥, 별거 아니네','비켜 줄래옹?','난 원래 빨라옹'],win:'당연한 결과다옹'},
 dog:{sk:'뼈다귀 추격전',hx:22,hy:-74,w:48,h:44,k:1,jp:12,mood:['pant','happy','pant','run'],say:['신난다! 멍!','공 어디 있어?!','같이 가! 멍멍!'],win:'멍! 칭찬해 줘!'},
 rabbit:{sk:'달나라 점프',hx:22,hy:-74,w:44,h:43,k:.95,jp:30,mood:['run','happy','run','try'],say:['깡총! 깡총!','낮잠은 안 잘 거야!','당근 내놔~!'],win:'이번엔 안 잤지!'},
 tiger:{sk:'천둥 포효',hx:22,hy:-74,w:56,h:46,k:1.08,jp:12,mood:['try','run','try','run'],say:['어흥! 비켜라!','내가 왕이다!','크아아앙!'],win:'어흥! 내가 왕!'},
 horse:{sk:'유니콘 변신',hx:22,hy:-102,w:39,h:50,k:1.14,jp:15,mood:['run','run','try','happy'],say:['내 갈기 봤어?','다그닥 다그닥!','이히히힝!'],win:'이히힝! 멋지지?'},
 dragon:{sk:'불꽃 브레스',hx:22,hy:-76,w:50,h:43,k:1.06,jp:16,mood:['run','try','happy','run'],say:['화르르르~!','라면 물 끓여 줄까?','나 전설의 용이야!'],win:'크앙! 전설의 승리!'},
 gold:{sk:'번개 구름타기',hx:22,hy:-76,w:47,h:42,k:1.04,jp:14,mood:['happy','run','pant','try'],say:['여의주 본 사람?','오늘 날씨는 번개!','구름 택시 불렀어!'],win:'우르릉 쾅! 이겼다!'}};
for(const a of A)Object.assign(a,PER[a.id]);
function el(g,x,y,rx,ry,f,s,w=3,rot=0){g.beginPath();g.ellipse(x,y,rx,ry,rot,0,TAU);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}}
function pth(g,d,f,s,w=3){const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.stroke(p)}}
function at(g,x,y,r,fn,sx=1,sy=1){g.save();g.translate(x,y);g.rotate(r);g.scale(sx,sy);fn();g.restore()}
// 귀 (sw: 흔들림)
function stalkEye(g,a,m,ex){el(g,0,0,14,14.5,'#fff',a.d,3);
 if(ex==='happy'||ex==='pant')pth(g,'M-7 3Q0-8 7 3',null,'#40302f',4);else if(ex==='blink')pth(g,'M-8 0Q0 5 8 0',null,'#40302f',4);
 else if(ex==='dizzy')pth(g,'M0 0Q3-4 5 0Q5 6-1 6Q-8 4-6-3Q-3-9 4-8',null,'#40302f',2.5);
 else if(ex==='shock')el(g,1,0,3.4,3.8,'#40302f');else{el(g,3,1,8,9,'#4b8f8a');el(g,3.5,1,5,6,'#2c2a35');el(g,6,-3,3,3.2,'#fff');if(ex!=='run'){g.save();g.beginPath();g.arc(0,0,12.6,0,TAU);g.clip();g.fillStyle=a.c;g.translate(0,-6);g.rotate(.45*m*-1);g.fillRect(-20,-14,40,13);g.restore();pth(g,m<0?'M-11-10L10-2':'M11-10L-10-2',null,a.d,3)}}}
function ears(g,a,sw,front,ex){
 const e=(x,y,r,fn,sx=1)=>at(g,x,y,r,fn,sx);
 if(a.ear==='flop'){if(!front)return;const f=()=>pth(g,'M0-6C-20-10-30 14-24 36C-20 48-4 46 2 30C6 18 8 2 0-6Z',a.ec,a.d);e(-30,-26,.12+sw,f);e(44,-26,-.12+sw,f,-1);return}
 if(a.ear==='antler'&&front){for(const m of[1,-1])e(m>0?-6:24,17,sw*.5*m,()=>pth(g,'M0 0Q-18-6-28 6Q-36 16-48 8',null,'#d98a1f',3.6),m);return} // 긴 수염
 if(front)return;
 if(a.ear==='antler')for(const m of[1,-1]){e(m>0?-20:27,-34,(-.12+sw*.2)*m,()=>{for(const[c,w]of[['#7a4a22',11],['#c98a4a',5.5]])pth(g,'M2 6Q-8-12-10-34M-6-12Q-20-14-25-25M-8-22Q2-26 4-36',null,c,w)},m)}
 if(a.ear==='round'){for(const x of[-32,42]){el(g,x,-34,17,17,a.id==='panda'?a.ec:a.c,a.id==='panda'?'#37323f':a.d);if(a.id!=='panda')el(g,x,-33,9,9,a.ec)}}
 if(a.ear==='horn')for(const m of[1,-1]){e(m>0?-46:52,2,(.1+sw*.6)*m,()=>{pth(g,'M8-12L-24-20L-14-6L-26 2L-12 6L-16 16L8 12Z',a.ec,a.d,2.8)},m);
  e(m>0?-20:27,-32,(-.2+sw*.2)*m,()=>{pth(g,'M-10 8C-16-10-24-20-34-26C-14-32 8-20 11 5Z','#ffd451','#a8691a',3);pth(g,'M-13-6l13-8M-20-16l9-7',null,'#d99a2b',2.5)},m)}
 if(a.ear==='cat')for(const m of[1,-1])e(m>0?-26:33,-28,(-.18+sw*.4)*m,()=>{pth(g,'M-18 8C-17-14-10-30-4-32C4-30 16-12 20 6Z',a.c,a.d);pth(g,'M-9 4C-8-8-5-18-3-20C2-17 8-6 10 3Z',a.ec)},m);
 if(a.ear==='tri')for(const m of[1,-1])e(m>0?-28:38,-28,(-.3+sw*.6)*m,()=>pth(g,'M-15 8C-18-10-12-24-6-24C6-22 14-8 16 6Z',a.ec,a.d),m);
 if(a.ear==='long')for(const m of[1,-1])e(m>0?-14:24,-34,(m>0?-.32:.05)+sw*1.5,()=>{pth(g,'M-13 8C-20-26-14-62 0-64C14-62 18-26 13 8Z',a.c,a.d);pth(g,'M-6 2C-10-24-7-50 0-52C7-50 9-24 6 2Z',a.ec)});
 if(a.ear==='horse')for(const m of[1,-1])e(m>0?-18:32,-34,(m>0?-.25:.15)+sw*.5,()=>{pth(g,'M-11 8C-14-12-6-28 0-32C8-26 14-10 11 8Z',a.c,a.d);pth(g,'M-5 4C-6-8-2-16 0-19C4-14 6-6 5 4Z',a.ec)});
 if(a.ear==='stalk')for(const x of[-13,31])e(x,-32,sw*1.4+(x<0?-.25:.15),()=>{pth(g,'M0 6L0-24',null,a.d,11);pth(g,'M0 6L0-24',null,a.c,6);at(g,0,-33,0,()=>stalkEye(g,a,x<0?-1:1,ex))});
}
// 얼굴. ex: run happy dizzy boost blink
const D='#33262b';
// 뜬 눈: 동물마다 모양·색·눈꺼풀이 다르다
function eye(g,a,m){const lash=(x,y,k=1)=>pth(g,`M${m*x} ${y}l${m*7*k} ${-5*k}M${m*(x-3)} ${y-5}l${m*5*k} ${-7*k}`,null,D,2.8);
 const lid=(rx,ry,y,c,ang)=>{g.save();g.beginPath();g.ellipse(0,0,rx+.6,ry+.6,0,0,TAU);g.clip();g.rotate(ang*m);g.fillStyle=c;g.fillRect(-30,-40,60,40+y);g.restore();g.save();g.beginPath();g.ellipse(0,0,rx+1,ry+1,0,0,TAU);g.clip();g.rotate(ang*m);pth(g,`M-20 ${y}H20`,null,a.d,3.4);g.restore()};
 switch(a.id){
 case'turtle':el(g,0,0,10,10.5,'#fff',a.d,2);el(g,2,2.5,5.2,6,'#4a3a2c');el(g,4,1,1.9,1.9,'#fff');lid(10,10.5,-1.5,'#b9e69c',.12);break; // 반쯤 감긴 느긋한 눈
 case'penguin':el(g,0,1,5.6,6.4,'#1f2540');el(g,1.8,-1.4,2.1,2.3,'#fff');break; // 까만 콩 눈
 case'chick':el(g,0,2,4.6,5,'#2f2320');el(g,1.4,.4,1.7,1.8,'#fff');break; // 점 눈
 case'panda':el(g,1,1,7.6,8,'#fff');el(g,2,2,5.4,6.2,'#5b3b2c');el(g,2.5,2.4,3,3.8,'#1d1518');el(g,4,-.6,2,2,'#fff');lid(7.6,8,-2.5,'#4c4657',.35);break; // 졸린 처진 눈
 case'pig':el(g,0,0,6.6,7.2,D);el(g,2,-2.6,2.7,2.9,'#fff');el(g,-2,3,1.4,1.4,'#fff');lash(6,-3,.8);break; // 속눈썹 있는 동그란 눈
 case'hamster':el(g,0,0,12,13.5,'#1f171b');el(g,3.8,-5,4.6,5,'#fff');el(g,-4,4.5,2.8,3,'#fff');el(g,4,6,1.5,1.5,'#fff');break; // 왕방울 까만 눈
 case'cat':at(g,0,0,-.22*m,()=>{pth(g,`M${-14*m} 4Q${-4*m}-13 ${15*m}-5Q${9*m} 12 ${-14*m} 4Z`,'#a7e06a','#3f3a4a',3.2);el(g,m,-.6,2.7,7.6,'#25202c');el(g,3,-4,2.2,2.2,'#fff')});break; // 치켜 올라간 초록 눈
 case'dog':el(g,0,0,9.6,10.4,'#7a4a2a');el(g,.5,.6,6.4,7.4,'#2e1c14');el(g,3,-3.6,3.5,3.7,'#fff');el(g,-3,4,1.8,1.8,'#fff');break; // 순한 밤색 눈
 case'rabbit':el(g,0,0,8.6,13.4,'#d6446f');el(g,0,-1.5,6.2,9.5,'#7d1f42');el(g,0,7,5,4,'#ff9dbb');el(g,2.8,-5.4,3.9,4.8,'#fff');el(g,-2.6,3,1.7,1.9,'#fff');lash(7,-8);break; // 길쭉한 분홍 눈
 case'tiger':el(g,0,1,11.5,11.5,'#ffe95e','#5c3410',3);el(g,1,1.5,7,8.4,'#2c1a10');el(g,4,-2,3.2,3.4,'#fff');el(g,-1.5,5.5,1.7,1.7,'#fff');break; // 부리부리한 노란 눈
 case'horse':el(g,0,0,9.6,12.5,'#4f86d8','#2a3557',2);el(g,.4,0,6.4,9,'#18243f');el(g,3,-4.4,3.5,4,'#fff');el(g,-2.6,5,1.8,2,'#fff');lash(7,-6,1.15);break;
 case'dragon':el(g,0,0,10.5,12,'#46dcd2','#0f5a66',2.6);el(g,0,4.5,7,5,'#b6fff0');el(g,.6,0,3,9.6,'#14232e');el(g,3.6,-4.6,3.2,3.6,'#fff');lid(10.5,12,-6,'#f4513f',-.34);break;
 case'gold':el(g,0,0,11,12.5,'#8d55e0','#4a2585',2.6);el(g,0,5.5,7.5,5,'#d3a8ff');el(g,.5,-.5,5.6,7,'#2a1450');pth(g,'M4-10l1.6 3.6l3.6 1.6l-3.6 1.6l-1.6 3.6l-1.6-3.6l-3.6-1.6l3.6-1.6Z','#fff');el(g,-3.6,4.4,2,2,'#fff');break}} // 속눈썹 긴 파란 눈
const EP={turtle:[19,-1],snail:[0,0],penguin:[20,-2],chick:[24,0],panda:[21,2],pig:[23,-3],hamster:[21,-3],cat:[22,-1],dog:[19,-3],rabbit:[19,1],tiger:[23,-3],horse:[18,-13],dragon:[21,-5],gold:[21,-4]};
function face(g,a,ex){
 const X=9,[E,ey]=EP[a.id],big=a.id==='chick'?1.4:1;
 if(a.id!=='tiger'&&a.id!=='cat'){el(g,X-a.w*.68,15,9*big,6.5*big,'rgba(255,110,135,.5)');el(g,X+a.w*.6,15,8*big,6.5*big,'rgba(255,110,135,.5)')}
 if(a.id==='snail'){}else for(const m of[-1,1])at(g,X+m*E,ey,0,()=>{const c=a.id==='panda'?'#fff':D;
  if(ex==='shock'){el(g,0,-3,14,16,'#fff',D,3);el(g,2,-2,3.6,4.2,D)}
  else if(ex==='happy'||ex==='pant'){if(a.id==='cat'||a.id==='turtle')pth(g,'M-9-2Q0 7 9-2',null,c,4.2);else if(a.id==='chick')pth(g,'M-6 4Q0-6 6 4',null,c,4);else pth(g,'M-9 4Q0-11 9 4',null,c,4.5);if(['pig','rabbit','horse'].includes(a.id))pth(g,`M${m*8} 1l${m*6}-3`,null,c,3)}
  else if(ex==='blink')pth(g,'M-8 0Q0 7 8 0',null,c,4);
  else if(ex==='dizzy'){if(['hamster','penguin','horse','turtle'].includes(a.id))pth(g,'M0 0Q4-4 6 1Q5 8-2 7Q-10 4-7-4Q-3-11 6-9',null,c,3);else pth(g,m<0?'M-7-7L5 0L-7 7':'M7-7L-5 0L7 7',null,c,4.5)}
  else eye(g,a,m)});
 const fierce=ex==='boost'||ex==='try';
 // 눈썹
 for(const m of[-1,1])at(g,X+m*E,ey,0,()=>{const y=a.id==='hamster'||a.id==='rabbit'?-19:-16;
  if(a.id==='tiger'&&ex!=='shock')pth(g,`M${m*13} ${fierce?-20:-17}L${-m*9} ${fierce?-9:-12}`,null,'#5c3410',6.5);
  else if(a.id==='dog')el(g,-m*1,fierce?-16:-19,5,3.4,'#c98f58',null,0,fierce?.5*m:-.2*m);
  else if(a.id==='turtle'&&ex!=='shock')pth(g,fierce?`M${m*9}-19L${-m*8}-13`:`M${m*11}-12Q${m*2}-20 ${-m*8}-17`,null,'#f4ffe6',6);
  else if(fierce&&a.id!=='snail')pth(g,`M${m*10} ${y-4}L${-m*7} ${y+2}`,null,a.id==='panda'?'#fff':D,4)});
 const open=ex==='run'&&a.id==='dog'||['happy','boost','try','pant','shock'].includes(ex),mouth=(x,y,k=1)=>{
  if(ex==='shock'){el(g,x,y+12,7*k,9,'#a8434e','#6b4340',2.5);return}
  if(ex==='try'){k*=1.35;pth(g,`M${x-9*k} ${y+1}Q${x} ${y+4} ${x+9*k} ${y+1}Q${x+9*k} ${y+21} ${x} ${y+21}Q${x-9*k} ${y+21} ${x-9*k} ${y+1}Z`,'#a8434e','#6b4340',2.5);pth(g,`M${x-7*k} ${y+3.5}Q${x} ${y+6} ${x+7*k} ${y+3.5}l-1 4.5Q${x} ${y+10} ${x-6*k} ${y+8}Z`,'#fff');el(g,x,y+17,5.5*k,3,'#ff96a4');return}
  if(ex==='dizzy'){pth(g,`M${x-8*k} ${y+7}Q${x-4*k} ${y+2} ${x} ${y+7}T${x+8*k} ${y+7}`,null,'#6b4340',3);return}
  if(open){pth(g,`M${x-9*k} ${y+2}Q${x} ${y+5} ${x+9*k} ${y+2}Q${x+8*k} ${y+17} ${x} ${y+17}Q${x-8*k} ${y+17} ${x-9*k} ${y+2}Z`,'#a8434e','#6b4340',2.5);el(g,x,y+13,4.5*k,3,'#ff96a4')}
  else pth(g,`M${x-8*k} ${y+2}Q${x-4*k} ${y+8} ${x} ${y+2}Q${x+4*k} ${y+8} ${x+8*k} ${y+2}`,null,'#6b4340',3)};
 switch(a.id){
 case'pig':el(g,X,13,14,10,'#ff9fb6',a.d,2.5);el(g,X-5,13,2.6,4,'#c25f7c');el(g,X+5,13,2.6,4,'#c25f7c');mouth(X,22,.8);break;
 case'chick':case'penguin':if(open||ex==='dizzy'){pth(g,`M${X-9} 11Q${X} ${ex==='try'||ex==='shock'?46:32} ${X+9} 11Z`,'#e5703a','#b8561f',2.5)}pth(g,`M${X-11} 12Q${X} 0 ${X+11} 12Q${X} 19 ${X-11} 12Z`,'#ffa53d','#c96f1c',2.5);break;
 case'horse':el(g,X,24,29,21,a.l,a.d,2.5);el(g,X-12,17,3.4,4.6,'#a56b4a');el(g,X+12,17,3.4,4.6,'#a56b4a');mouth(X,24,1.05);break;
 case'turtle':if(open||ex==='dizzy')mouth(X,11,1.1);else pth(g,`M${X-13} 14Q${X} 24 ${X+13} 14`,null,'#4a6b3c',3.2);break;
 case'snail':mouth(X,4,1.35);break;
 case'rabbit':pth(g,`M${X-5} 9Q${X} 6 ${X+5} 9Q${X} 16 ${X-5} 9Z`,'#ff8fa8');mouth(X,13);if(!open&&ex!=='dizzy')pth(g,`M${X-4} 18h8v6q-4 3-8 0Z`,'#fff',a.d,2);break;
 case'cat':pth(g,`M${X-5} 9H${X+5}L${X} 14Z`,'#ff8fa8','#ff8fa8',2);if(open||ex==='dizzy')mouth(X,13,.8);else pth(g,`M${X-9} 16Q${X-4} 21 ${X} 15Q${X+6} 21 ${X+13} 12`,null,'#6b4340',3);break;
 case'tiger':pth(g,`M${X-8} 6H${X+8}L${X} 14Z`,'#e0726a','#8a4b1c',2.5);mouth(X,14,1.25);if(!open)pth(g,`M${X-9} 19l3 8l4-7ZM${X+9} 19l-3 8l-4-7Z`,'#fff','#8a4b1c',1.8);break;
 case'hamster':el(g,X,8,4,3,'#ff8fa8');mouth(X,10,.7);if(!open&&ex!=='dizzy')pth(g,`M${X-4.5} 15h9v7q-4.5 3-9 0ZM${X} 15v7`,'#fff',a.d,2);break;
 case'gold':el(g,X,17,20,13,a.l,a.d,2.5);pth(g,`M${X-9} 9Q${X} 1 ${X+9} 9Q${X} 16 ${X-9} 9Z`,'#ff9a4d',a.d,2.2);mouth(X,14,.95);break;
 case'dragon':el(g,X,17,25,15,a.l,a.d,2.5);el(g,X-9,10,3,3.8,'#c9602f');el(g,X+9,10,3,3.8,'#c9602f');mouth(X,16,1.05);if(!open&&ex!=='dizzy')pth(g,`M${X-10} 20l3 7l4-6ZM${X+10} 20l-3 7l-4-6Z`,'#fff',a.d,1.8);break;
 case'panda':el(g,X,12,6.5,4.6,'#3b3040');mouth(X,15,.85);if(ex==='run'||ex==='try'){pth(g,`M${X+4} 21L${X+34} 14`,null,'#4f9a45',3.5);pth(g,`M${X+24} 16Q${X+30} 2 ${X+42} 6Q${X+38} 16 ${X+24} 16ZM${X+30} 15Q${X+40} 14 ${X+46} 22Q${X+36} 26 ${X+30} 15Z`,'#7fce5f','#4f9a45',2)}break;
 default:if(a.id==='dog')el(g,X,9,10,7,'#33262b'),el(g,X-3,6.5,3,1.8,'rgba(255,255,255,.6)');else el(g,X,10,5.5,4,a.id==='cat'?'#ff8fa8':'#4a3436');mouth(X,14,a.id==='dog'?1.15:1)}
}
function headBase(g,a){
 if(a.id==='horse'){pth(g,'M-6-44C-40-50-60-20-50 14C-46 30-30 34-28 20C-26 0-20-26-6-44Z','#7a4528','#5c321c')}
 if(a.id==='gold'){for(let i=0;i<9;i++){const t=2.0+i*.62;el(g,1+Math.cos(t)*43,2+Math.sin(t)*37,15,14,a.ec,'#1a7a72',3)}el(g,1,2,43,37,a.ec)} // 뭉게뭉게 갈기
 // 목에 두른 소품(얼굴 뒤)
 if(a.id==='dog')pth(g,'M-24 32H36L10 60Q4 63 0 58Z','#4aa3ff','#2b6cb3',3);
 if(a.id==='penguin'){pth(g,'M-20 34L-36 56L-20 58L-8 42Z','#e23b52','#a3243a',3);el(g,5,40,31,9,'#ff5a6e','#a3243a',3)}
 if(a.id==='cat'){el(g,5,37,28,7,'#e8506e','#a3324a',2.5);el(g,9,46,8,8,'#ffd640','#c08a12',2.5);pth(g,'M9 47v5',null,'#8a6210',2.5)}
 const hd=(f,s)=>{if(a.id==='hamster')pth(g,'M4-43C34-43 46-26 50-8C64 0 66 32 44 40C28 46-22 46-38 40C-60 32-58 0-44-8C-40-26-28-43 4-43Z',f,s,3.2);else if(a.id==='cat')pth(g,'M3-40C36-42 54-20 56 0C58 16 40 40 5 40C-34 40-54 16-50 0C-48-20-30-42 3-40Z',f,s,3.2);else if(a.id==='horse')pth(g,'M4-46C34-46 42-24 42-4C42 18 46 48 9 49C-26 48-32 18-34-4C-36-26-26-46 4-46Z',f,s,3.2);else el(g,3,0,a.w,a.h,f,s,3.2)};
 hd(a.c,a.d);
 g.save();g.beginPath();g.ellipse(3,0,a.w-1.5,a.h-1.5,0,0,TAU);g.clip();
 el(g,-12,-a.h*.68,a.w*.62,a.h*.36,'rgba(255,255,255,.32)',null,0,-.35);
 const X=9;
 switch(a.id){
 case'penguin':el(g,X-18,8,24,28,'#fff');el(g,X+18,8,24,28,'#fff');el(g,X,24,34,22,'#fff');break;
 case'panda':el(g,X-21,2,14,17,'#4c4657',null,0,.5);el(g,X+21,2,14,17,'#4c4657',null,0,-.5);break;
 case'hamster':el(g,X-22,24,27,22,a.l);el(g,X+22,24,27,22,a.l);el(g,X,6,9,30,a.l);break;
 case'cat':pth(g,'M-6-46h10v18q-5 6-10 0ZM12-46h10v18q-5 6-10 0Z','#9aa3bd');pth(g,'M-52-4l16 4l-16 5ZM-50 12l15 1l-13 7Z','#9aa3bd');el(g,X,22,22,17,'#fff');break;
 case'dog':el(g,X+24,-8,22,24,'#e0ad75',null,0,-.2);el(g,X,20,24,18,'#fff');break;
 case'tiger':pth(g,'M4-46h10l-5 24ZM-14-46l9 1l3 18ZM32-42l-9-2l-5 17Z','#8a4b1c');pth(g,'M-52-8l20 6l-19 4ZM-52 8l19 3l-15 7ZM58-8l-12 5l12 4Z','#8a4b1c');el(g,X,21,25,18,a.l);break;
 case'horse':pth(g,'M2-46L16-46L12-14Q9-8 6-14Z','#fff4e6');break;
 case'gold':el(g,-24,-22,5,3.4,'#f2b61f');el(g,-33,-11,4,3,'#f2b61f');el(g,36,-20,4.5,3.2,'#f2b61f');break;
 case'dragon':pth(g,'M3-46L12-28L3-14L-6-28Z','#ffb347');el(g,-26,-20,5,3.6,'#d93a30');el(g,-34,-10,4,3,'#d93a30');el(g,38,-16,4.5,3.4,'#d93a30');break;
 case'turtle':el(g,-22,-24,7,5,'#83c569');el(g,-34,-12,4,3.4,'#83c569');break;
 case'rabbit':case'chick':case'pig':case'snail':break}
 g.restore();hd(null,a.d);
 if(a.id==='chick'){pth(g,'M-32-24Q-34-66 4-68Q42-66 39-24L29-33L19-23L8-34L-3-23L-13-33L-23-22Z','#fffdf5','#b9a98c',3);el(g,-8,-50,7,4,'rgba(255,225,160,.8)');el(g,17,-44,5,3.5,'rgba(255,225,160,.8)')}
 if(a.id==='rabbit'){pth(g,'M2-38Q-18-54-20-38Q-20-24 2-34ZM2-38Q22-54 24-38Q24-24 2-34Z','#ff5f8f','#b83460',2.8);el(g,2,-36,5.5,5.5,'#ff8fb2','#b83460',2.5)}
 if(a.id==='pig'){for(let i=0;i<5;i++)el(g,-20+Math.cos(i*TAU/5)*7,-35+Math.sin(i*TAU/5)*7,5.5,5.5,'#fff','#e0a63a',2);el(g,-20,-35,4.5,4.5,'#ffcf3d')}
 if(a.id==='turtle')pth(g,'M8-37Q4-52 16-56Q30-54 24-44Q18-36 8-37Z','#7ccf6a','#3d7a47',2.8)
 if(a.id==='horse')pth(g,'M-14-44C-4-60 22-58 26-42C30-30 16-26 16-34C10-22-2-24 2-34C-8-26-18-34-14-44Z','#7a4528','#5c321c');
 if(a.id==='gold')pth(g,'M-16-36Q-22-54-4-50Q0-64 12-52Q28-56 22-38Q14-26 4-34Q-6-24-16-36Z',a.ec,'#1a7a72',2.8);
 if(a.id==='hamster')pth(g,'M2-42q2-10 8-8M6-42q6-8 11-3',null,a.d,3);
 if(a.id==='panda'||a.id==='dog')pth(g,'M2-42q0-8 6-9M7-42q3-6 9-5',null,a.d,3);
 if(a.id==='cat'||a.id==='tiger'){pth(g,'M-32 14l-18-3M-32 21l-17 3M50 14l14-3M50 21l13 3',null,a.d,2)}
}
const HC={};
const BAND=['#ff5964','#3f8efc','#ffb01f','#9b5de5','#22b573','#ff7ac0'];
function head(g,a,ex,sw,o={}){ // 머리는 한 번 그려 두고 재사용한다(휴대폰에서 부드럽게)
 const k=a.id+ex;let c=HC[k];if(!c){c=HC[k]=document.createElement('canvas');c.width=420;c.height=420;const q=c.getContext('2d');q.scale(3,3);q.translate(70,80);headBase(q,a);
  if(a.id==='panda'&&['happy','blink','dizzy','pant'].includes(ex)){q.save();q.filter='none';face(q,a,ex);q.restore();
   for(const m of[-1,1]){const x=9+m*20;if(ex==='happy'||ex==='pant')pth(q,`M${x-8} 3Q${x} -10 ${x+8} 3`,null,'#fff',4.5);if(ex==='blink')pth(q,`M${x-8} 0Q${x} 7 ${x+8} 0`,null,'#fff',4);if(ex==='dizzy')pth(q,m<0?`M${x-7}-7L${x+5} 0L${x-7} 7`:`M${x+7}-7L${x-5} 0L${x+7} 7`,null,'#fff',4.5)}}
  else face(q,a,ex)}
 ears(g,a,sw,0,ex);const t=o.t||0,bc=o.band;
 if(bc)for(const m of[0,1]){const w=Math.sin(t*22+m*1.4)*9;pth(g,`M-42-18Q-62 ${-26+m*12+w} -${84-m*8} ${-20+m*16-w}L-${80-m*8} ${-8+m*16-w}Q-60 ${-14+m*12+w} -42-9Z`,bc,'rgba(70,30,50,.45)',2.5)}
 g.drawImage(c,-70,-80,140,140);
 if(bc){at(g,3,0,0,()=>pth(g,'M-48-20Q1-40 47-17L49-6Q1-28-50-8Z',bc,'rgba(70,30,50,.45)',2.5),(a.w-1)/49);el(g,14,-24,6.5,5.5,'#fff')}
 if(ex==='pant'){const w=Math.sin(t*19)*7,y=a.id==='horse'?33:a.two?21:a.id==='pig'?30:a.id==='turtle'||a.id==='snail'?19:23;pth(g,`M4 ${y}Q${-2-w*.3} ${y+12} ${-7} ${y+16+w}Q${2} ${y+25+w} ${8} ${y+15+w*.6}Q14 ${y+8} 14 ${y}Z`,'#ff8fa0','#c9566c',2.5)}
 ears(g,a,sw,1,ex)}
// 붉은용 날개
function dwing(g,r,k,far){at(g,-6,-52,r,()=>{pth(g,'M0 2L-10-42Q-14-54-26-54Q-54-50-72-24Q-56-30-48-16Q-38-26-28-8Q-16-16 0 2Z',far?'#d98a35':'#ffb347','#8f1f22',3);pth(g,'M-10-42Q-34-40-47-17M-10-42Q-24-28-28-9',null,'#c4562a',2.5)},k,k)}
// 만화처럼 바퀴로 도는 다리
function wheel(g,a,x,y,r,t){const c=a.two?'#ffa53d':a.leg||a.c,d=a.two?'#c96f1c':a.leg?'#37323f':a.d;el(g,x,y,r,r*.92,'rgba(255,255,255,.55)',d,2);g.lineCap='round';
 for(let i=0;i<4;i++){const q=t*34+i*Math.PI/2,X=x+Math.cos(q)*r*.86,Y=y+Math.sin(q)*r*.8;el(g,X,Y,7,6,c,d,2.5)}for(let i=0;i<2;i++){const q=t*34+i*Math.PI;g.beginPath();g.arc(x,y,r*.5,q,q+1.9);g.strokeStyle=d;g.lineWidth=3;g.stroke()}}
function leg(g,a,x,y,r,L,far){at(g,x,y,r,()=>{const c=a.leg||a.c,d=a.leg?'#37323f':a.d;g.beginPath();g.roundRect(-7.5,-6,15,L+6,7.5);g.fillStyle=c;g.fill();if(far){g.fillStyle='rgba(60,30,50,.16)';g.fill()}g.strokeStyle=d;g.lineWidth=3;g.stroke();if(a.id==='horse'){g.beginPath();g.roundRect(-8,L-8,16,9,4);g.fillStyle='#6b4029';g.fill()}})}
function rocket(g,on,t){at(g,-34,-60,-.06,()=>{
 if(on){const f=30+Math.sin(t*50)*9;pth(g,`M-26-9Q${-40-f}-12 ${-52-f} 0Q${-40-f} 12-26 9Z`,'#ff8a3c');pth(g,`M-26-6Q${-32-f*.6}-7 ${-38-f*.6} 0Q${-32-f*.6} 7-26 6Z`,'#ffe45c')}
 pth(g,'M-14-9L-28-22L-24-6ZM-14 9L-28 22L-24 6Z','#4aa8ff','#2c6fb5',2.5);
 pth(g,'M-26-9H10Q28-6 32 0Q28 6 10 9H-26Z','#ff5f6d','#b8324a');pth(g,'M12-8.6Q28-6 32 0Q28 6 12 8.6Z','#fff2d0','#b8324a',2.5);el(g,-4,0,5.5,5.5,'#bfe8ff','#b8324a',2.5)})}
// ph: 걸음 위상, o:{ex,boost,t,sw,run}
function animal(g,a,ph,o={}){
 const run=o.run??1,S=Math.sin,sw=o.sw??S(ph*2)*.2*run,bob=-Math.abs(S(ph))*(a.id==='snail'?3:a.s>3?14:10)*run;
 const amp=(a.s>3?1.25:1)*run,L=a.id==='horse'?30:a.id==='turtle'?15:20,up=a.id==='horse'?-10:a.id==='turtle'?5:0;
 g.save();g.scale(a.k,a.k);
 if(a.id==='snail'){const st=S(ph)*11*run;
  pth(g,`M${-62-st} 0Q${-40-st}-22 0-24Q34-26 40-10Q42 0 32 0Z`,a.c,a.d);
  at(g,-26,-38+bob,S(ph)*.05,()=>{el(g,0,0,36,34,'#ff9fb0','#c25f7c');el(g,3,2,25,23,'#ffc7a8');el(g,6,4,15,14,'#ff9fb0');el(g,8,5,6.5,6,'#fff0c9');pth(g,'M-24-16Q-14-28 0-28',null,'rgba(255,255,255,.7)',5)});
  if(o.boost)at(g,-6,-22,0,()=>rocket(g,1,o.t));
  g.translate(22,-62+bob);head(g,a,o.ex||'run',sw,o);g.restore();return}
 if(a.two){ // 병아리·펭귄: 두 발로 뒤뚱뒤뚱
  const fo=(m,far)=>{const s=S(ph+(m>0?0:Math.PI))*run;el(g,m*9+s*17,-5-Math.max(0,Math.cos(ph+(m>0?0:Math.PI)))*13*run,13,6.5,far?'#eb8f2f':'#ffa53d','#c96f1c',3)};
  if(o.wheel)wheel(g,a,0,-12,17,o.t);else fo(-1,1);g.translate(0,bob);g.rotate(S(ph)*.17*run);
  pth(g,'M-26-30Q-46-36-44-22Q-36-14-22-18Z',a.c,a.d);
  el(g,-2,-32,33,27,a.c,a.d);el(g,8,-28,20,20,a.l);
  if(o.boost)rocket(g,1,o.t);if(!o.wheel)fo(1);
  at(g,-14,-42,.5+S(ph*2)*.95*run+(o.ex==='happy'?.9:0),()=>pth(g,'M4-6Q-22-8-28 10Q-14 18 6 8Z',a.c,a.d));
  g.translate(9,-78);head(g,a,o.ex||'run',sw,o);g.restore();return}
 const hy=-L+3+bob*.4;
 if(!o.wheel){leg(g,a,-22,hy,S(ph+.5)*amp,L,1);leg(g,a,20,hy,S(ph+3.4)*amp,L,1)}
 g.translate(0,bob+up);g.rotate(S(ph+.6)*.13*run);
 // 꼬리
 const tw=S(ph*2)*.25+(o.ex==='happy'?S((o.t||0)*18)*.3:0);
 at(g,-38,-38,tw,()=>{switch(a.id){
  case'cat':case'tiger':pth(g,'M4 4Q-22 8-26-14Q-28-26-20-30',null,a.d,14);pth(g,'M4 4Q-22 8-26-14Q-28-26-20-30',null,a.c,8.5);if(a.id==='tiger')pth(g,'M-14 2l-3 5M-25-8l7-1M-25-20l6 1',null,'#8a4b1c',4);break;
  case'gold':for(const[c,w]of[[a.d,14],[a.c,8.5]])pth(g,'M8 4Q-14 14-24 0Q-32-14-42-8Q-50-2-48-16',null,c,w);pth(g,'M-50-12L-62-34L-51-31L-55-52L-34-28L-45-30L-39-12Z','#fff07a','#c98a12',2.6);break;
  case'dragon':for(const[c,w]of[[a.d,17],[a.c,11]])pth(g,'M8 6Q-24 14-34-6Q-39-18-33-28',null,c,w);pth(g,'M-33-24Q-50-32-40-50Q-37-42-32-44Q-32-54-24-60Q-26-48-20-42Q-16-28-33-24Z','#ffb347','#c4442a',2.5);break;
  case'dog':pth(g,'M4 4Q-20 4-22-16Q-10-22-8-10Q-6-4 6-6Z','#c98f58',a.d);break;
  case'rabbit':el(g,-3,0,12,11,'#fff',a.d);break;
  case'pig':pth(g,'M2 0q-12 4-12-5q2-8 8-2q2 8-12 6',null,a.d,4);break;
  case'horse':pth(g,'M6-4Q-26-16-36 8Q-40 26-28 32Q-28 14-6 10Z','#7a4528','#5c321c');break;
  case'turtle':pth(g,'M2 6L-14 14L0 16Z',a.c,a.d);break;
  default:el(g,0,2,8,7,a.id==='panda'?'#fff':a.c,a.d)}});
 if(a.id==='turtle'){el(g,-4,-24,36,16,a.l,a.d);pth(g,'M-46-24Q-44-66-6-66Q32-66 34-24Q-6-14-46-24Z','#6fb56a','#3d7a47');
  pth(g,'M-16-56h20l8 14l-8 14h-20l-8-14Z','#a5db7d','#4b8f50',2.5);pth(g,'M-24-42h-18M12-42h18M-16-56l-6-6M4-56l6-6M-16-28l-5 7M4-28l5 7',null,'#4b8f50',2.5);pth(g,'M-47-24Q-6-12 35-24',null,'#3d7a47',7);pth(g,'M-45-25Q-6-14 33-25',null,'#d7f0a4',3)}
 else{if(a.id==='gold')for(let i=0;i<5;i++)el(g,-37+i*13,-53-Math.sin(i*.8)*6+S(ph*2+i)*2,10,10,a.ec,'#1a7a72',2.8);if(a.id==='dragon'){dwing(g,.5+S(ph*2)*.35*run+(o.fly||0)*S((o.t||0)*20)*.6,.8+(o.fly||0)*.5,1);pth(g,'M-40-46l2-17l12 9l5-16l11 13l8-15l9 16Z','#ffd451','#a8691a',2.6)}el(g,-4,-35,39,25,a.c,a.d);el(g,-2,-24,26,11,a.l);
  if(a.id==='panda'){g.save();g.beginPath();g.ellipse(-4,-35,37.5,23.5,0,0,TAU);g.clip();el(g,24,-34,15,34,'#4c4657');g.restore()}
  if(a.id==='gold')pth(g,'M-20-28Q-2-21 18-27M-16-20Q-2-15 14-20',null,'#e5b84a',2.5);
  if(a.id==='dragon'){pth(g,'M-20-28Q-2-21 18-27M-16-20Q-2-15 14-20',null,'#e0a85a',2.5);dwing(g,.1+S(ph*2+.5)*.4*run+(o.fly||0)*S((o.t||0)*20)*.75,.92+(o.fly||0)*.6)}
  if(a.id==='tiger')pth(g,'M-24-58l5 15M-12-60l3 16M-34-48l8 8',null,'#8a4b1c',5);
  if(a.id==='cat')pth(g,'M-24-56l4 11M-13-59l2 11',null,'#9aa3bd',5);
  if(a.id==='dog')el(g,-20,-46,15,10,'#e0ad75',null,0,-.4)}
 if(o.boost)at(g,0,a.id==='turtle'?-12:-4,0,()=>rocket(g,1,o.t));
 g.translate(0,-bob*.6-up);
 if(o.wheel){const w=a.id==='horse'?19:a.id==='turtle'?12:15;wheel(g,a,-27,-w+2,w,o.t);wheel(g,a,17,-w+2,w,o.t+.05)}else{leg(g,a,-30,hy,S(ph)*amp,L);leg(g,a,11,hy,S(ph+2.9)*amp,L)}
 g.translate(a.id==='turtle'?30:22,(a.id==='horse'?-92:a.id==='turtle'?-58:-74)+up+Math.sin(ph-.6)*6*run);head(g,a,o.ex||'run',sw,o);g.restore()}

// 거북이 특기: 등껍질만 남아 빙글빙글
function shell(g,t){const q=Math.cos(t*26);el(g,0,-10,44,9,'rgba(255,255,255,.5)');pth(g,'M-46-12Q-44-58 0-58Q44-58 46-12Q0 2-46-12Z','#6fb56a','#3d7a47');
 for(let i=-1;i<2;i++){const x=((i*.66+t*4.1)%2+2)%2-1;el(g,x*36,-34,13*Math.sqrt(1-x*x*.8),12,'#a5db7d','#4b8f50',2.5)}
 pth(g,'M-47-13Q0 2 47-13',null,'#3d7a47',7);pth(g,'M-45-14Q0 0 45-14',null,'#d7f0a4',3);for(const m of[-9,9]){el(g,m+q*6,-12,5.5,6,'#fff','#33262b',2);el(g,m+q*8,-12,2.2,2.6,'#33262b')}}
function bone(g){for(const m of[-1,1])for(const n of[-1,1])el(g,m*13,n*4,6,5.5,'#fffdf2','#b9a98c',2.5);g.beginPath();g.roundRect(-13,-4,26,8,3);g.fillStyle='#fffdf2';g.fill()}
