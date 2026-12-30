// 소리도 모두 코드로 만든다(파일·저작권 걱정 없음)
const Snd={on:localStorage.snd!=='0',ac:null,mt:0,
 init(){if(!this.ac){this.ac=new(window.AudioContext||webkitAudioContext)();this.g=this.ac.createGain();this.g.connect(this.ac.destination);this.g.gain.value=this.on?.5:0}if(!document.hidden)this.ac.resume()},
 set(v){this.on=v;localStorage.snd=v?'1':'0';this.init();this.g.gain.value=v?.5:0},
 tone(f,d,o={}){if(!this.ac)return;const c=this.ac,t=o.at||c.currentTime,s=c.createOscillator(),g=c.createGain();s.type=o.w||'triangle';s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.v||.25,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(g);g.connect(this.g);s.start(t);s.stop(t+d+.02)},
 noise(d,f,v,o={}){if(!this.ac)return;const c=this.ac,t=o.at||c.currentTime;if(!this.nb){this.nb=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=this.nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb;q.type=o.type||'bandpass';q.frequency.setValueAtTime(f,t);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(q);q.connect(g);g.connect(this.g);s.start(t);s.stop(t+d)},
 pop(){this.tone(520,.12,{to:900,v:.3})},unpop(){this.tone(620,.12,{to:320,v:.25})},
 beep(go){this.tone(go?1047:523,go?.5:.18,{w:'square',v:.16})},
 jump(){this.tone(380,.2,{to:860,v:.16,w:'sine'})},
 trip(){this.tone(500,.35,{to:110,v:.2,w:'square'});this.noise(.18,300,.5,{at:this.ac&&this.ac.currentTime+.3})},
 boost(){this.noise(.9,500,.45,{to:2600});this.tone(160,.8,{to:640,w:'sawtooth',v:.09})},
 fart(){for(let i=0;i<5;i++)this.tone(120-i*9,.14,{at:this.ac&&this.ac.currentTime+i*.12,to:62,w:'sawtooth',v:.17})},
 roar(){this.tone(210,.8,{to:70,w:'sawtooth',v:.2});this.noise(.8,320,.6,{to:160})},
 magic(){[784,988,1175,1568,1976].forEach((f,i)=>this.tone(f,.2,{at:this.ac&&this.ac.currentTime+i*.05,w:'sine',v:.16}))},
 item(){this.tone(660,.1,{w:'square',v:.1});this.tone(990,.16,{at:this.ac&&this.ac.currentTime+.08,w:'square',v:.1})},
 ice(){this.tone(1900,.4,{to:700,w:'sine',v:.15});this.noise(.25,5000,.25)},
 lose(){[392,370,349,311].forEach((f,i)=>this.tone(f,i===3?.9:.26,{at:this.ac&&this.ac.currentTime+i*.28,to:i===3?247:f*.97,w:'sawtooth',v:.12}))},
 drum(){for(const d of[0,.3])this.tone(130,.4,{at:this.ac&&this.ac.currentTime+d,to:42,w:'sine',v:.6});this.noise(.5,1400,.35,{at:this.ac&&this.ac.currentTime+.3});[523,659,784,1047].forEach(f=>this.tone(f,.7,{at:this.ac&&this.ac.currentTime+.45,w:'square',v:.06}))},
 win(){[523,659,784,1047,784,1047].forEach((f,i)=>{const at=this.ac&&this.ac.currentTime+i*.12;this.tone(f,i===5?.8:.16,{at,w:'square',v:.13});this.tone(f/2,.2,{at,v:.2})})},
 // 달리는 동안 흐르는 노래(직접 지은 가락)
 mus(play){this.play=play;this.step=0;if(this.ac)this.mt=this.ac.currentTime+.05},
 tick(){if(!this.play||!this.ac||this.ac.state!=='running')return;const M=[72,0,76,79,0,76,72,0,74,0,77,81,0,77,74,0,76,0,79,84,83,79,76,0,77,76,74,71,72,0,79,0],B=[48,55,50,57,52,55,43,48],hz=m=>440*2**((m-69)/12);
  if(this.mt<this.ac.currentTime-.3)this.mt=this.ac.currentTime;
  while(this.mt<this.ac.currentTime+.15){const i=this.step++%32,at=this.mt;if(M[i])this.tone(hz(M[i]),.16,{at,w:'square',v:.055});if(i%4===0)this.tone(hz(B[i>>2]),.2,{at,v:.24});if(i%4===2){this.tone(hz(B[i>>2]+12),.1,{at,v:.13});this.noise(.05,6000,.12,{at,type:'highpass'})}this.mt+=.115}}};
document.addEventListener('visibilitychange',()=>{if(Snd.ac)document.hidden?Snd.ac.suspend():Snd.ac.resume()});
