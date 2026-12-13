/* ---------- the projector: renders each beat's painting, moves the camera, animates light, shows the line ---------- */
(function(){
const $=id=>document.getElementById(id),film=$('film'),g=film.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let RW=1280,RH=720,idx=0,sub=0,playing=false,speed=1,sound=true,started=false,t0=0,dur=4000,cur=null,prev=null,trans=null,cache=new Map(),tmp=document.createElement('canvas'),mask=document.createElement('canvas'),hold=false;
mask.width=160;mask.height=90;
function size(){const r=$('stage').getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);let w=Math.round(clamp(r.width*d,640,1600));if(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)w=Math.min(w,1120);w-=w%2;if(Math.abs(w-RW)>80||!film.width){RW=w;RH=Math.round(w*9/16);film.width=tmp.width=RW;film.height=tmp.height=RH;cache.clear();if(cur)cur=shot(idx,sub)}}
function shots(b){const a=[[b.s,b.x]];if(b.x&&b.x.more)b.x.more.forEach(m=>a.push(typeof m==='string'?[m,null]:m));return a}
function shot(i,j){const key=i+':'+j;if(cache.has(key))return cache.get(key);const b=BEATS[i],sp=shots(b)[j],cv=document.createElement('canvas');cv.width=Math.round(RW*OVER);cv.height=Math.round(RH*OVER);const P=new Painter(cv,hash(sp[0])+i*31+j*7);
  try{runShot(P,sp[0],sp[1])}catch(e){console.error('shot',i,sp[0],e);P.c.setTransform(1,0,0,1,0,0);P.c.fillStyle='#0a100f';P.c.fillRect(0,0,cv.width,cv.height)}
  const x=sp[1]||{},set=sp[0].split(' ')[0],h=hash(sp[0]+i),o={cv,fx:P.fx,set,spec:sp[0],kb:x.kb||b.x&&b.x.kb||['in','out','l','r','in','u'][h%6],born:0};cache.set(key,o);if(cache.size>7)cache.delete(cache.keys().next().value);return o}
/* camera drift over a finished painting */
function place(c,S,p){const e=RM?0.5:p,k=S.kb;let s=1.045,sx=0,sy=0,m=(OVER-1)/2;if(k==='in')s=1+(OVER-1)*e;else if(k==='out')s=OVER-(OVER-1)*e;else if(k==='l')sx=(e-.5)*m*1.7;else if(k==='r')sx=(.5-e)*m*1.7;else if(k==='u')sy=(.5-e)*m*1.5;else if(k==='still')s=1.03;
  const ds=s/OVER*(c.canvas.width/RW);c.setTransform(ds,0,0,ds,c.canvas.width/2-(S.cv.width/2+sx*S.cv.width)*ds,c.canvas.height/2-(S.cv.height/2+sy*S.cv.height)*ds)}
const N1=(t,s)=>{const x=Math.sin(t*1.3+s)*.5+Math.sin(t*3.7+s*2.1)*.3+Math.sin(t*9.1+s*.7)*.2;return x};
function drawFx(c,S,t){const F=S.fx;for(let i=0;i<F.length;i++){const f=F[i],k=f.k,ph=i*1.7;
  if(f.t==='eye'){const a=(f.a==null?1:f.a)*(.16+.14*Math.sin(t*1.6+ph)),r=f.r*k*(1+.08*Math.sin(t*1.6+ph)),gr=c.createRadialGradient(f.x,f.y,0,f.x,f.y,r);gr.addColorStop(0,'rgba(110,255,170,'+a+')');gr.addColorStop(1,'rgba(110,255,170,0)');c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(f.x-r,f.y-r,r*2,r*2);c.globalCompositeOperation='source-over'}
  else if(f.t==='lamp'){const a=.05+.035*N1(t,ph),r=f.r*k,gr=c.createRadialGradient(f.x,f.y,0,f.x,f.y,r);gr.addColorStop(0,'rgba(255,200,120,'+Math.max(0,a)+')');gr.addColorStop(1,'rgba(255,200,120,0)');c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(f.x-r,f.y-r,r*2,r*2);c.globalCompositeOperation='source-over'}
  else if(f.t==='steam'){for(let j=0;j<7;j++){const p=((t*.22+j/7)%1),y=f.y-p*200*k*f.s,x=f.x+Math.sin(p*5+j*2+t*.4)*22*k*f.s*p,r=(8+p*30)*k*f.s;c.fillStyle='rgba(235,235,225,'+(.13*(1-p)*Math.min(1,p*6))+')';c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}}
  else if(f.t==='cursor'){if((t*1.6%1)<.55){c.fillStyle='rgba('+(f.c||'150,240,200')+',.9)';c.fillRect(f.x,f.y,f.w*k,f.h*k)}}
  else if(f.t==='blink'){const a=.25+.25*Math.sin(t*4+ph),r=f.r*k,gr=c.createRadialGradient(f.x,f.y,0,f.x,f.y,r);gr.addColorStop(0,'rgba('+f.c+','+a+')');gr.addColorStop(1,'rgba('+f.c+',0)');c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(f.x-r,f.y-r,r*2,r*2);c.globalCompositeOperation='source-over'}
  else if(f.t==='wave'){c.strokeStyle='rgba(170,255,210,.8)';c.lineWidth=1.6*k;c.beginPath();const w=f.w*k;for(let j=0;j<=60;j++){const u=j/60,env=Math.exp(-Math.pow((u-.5)*3.2,2)),y=f.y+Math.sin(u*40+t*14)*Math.sin(u*13-t*5)*30*k*env*(.5+.5*Math.sin(t*2.2));j?c.lineTo(f.x-w/2+u*w,y):c.moveTo(f.x-w/2,y)}c.stroke()}
  else if(f.t==='waves'||f.t==='knock'){const n=f.t==='knock'?3:4;for(let j=0;j<n;j++){let p=f.t==='knock'?(t*1.7-j*.38):((t*.3+j/n)%1);if(p<0||p>1)continue;c.strokeStyle='rgba(200,240,220,'+(.45*(1-p))+')';c.lineWidth=2*k;c.beginPath();c.arc(f.x,f.y,(12+p*(f.t==='knock'?120:230))*k,0,TAU);c.stroke()}}
  else if(f.t==='stars'){const r=RNG(99),lim=Math.min(f.y,S.cv.height*.6);if(lim>12)for(let j=0;j<46;j++){const x=r()*S.cv.width,y=r()*lim,a=.25+.5*Math.max(0,Math.sin(t*(1+r()*2)+j*3));c.fillStyle='rgba(235,235,255,'+a+')';c.fillRect(x,y,2.2*k,2.2*k)}}
  else if(f.t==='embers'){const r=RNG(7+i),w=(f.w||60)*k;for(let j=0;j<26;j++){const sp=.12+r()*.2,p=((t*sp+r())%1),x=f.x+(r()-.5)*2*w+Math.sin(t*2+j)*14*k,y=f.y-p*360*k;c.fillStyle='rgba(255,'+(140+r()*90|0)+',60,'+(.9*(1-p))+')';c.fillRect(x,y,3*k,3*k)}}
  else if(f.t==='smoke'){const r=RNG(3+i),w=(f.w||120)*k;for(let j=0;j<10;j++){const p=((t*.07+r())%1),x=f.x+(r()-.5)*2*w+Math.sin(t*.5+j)*30*k,y=f.y-p*420*k;c.fillStyle='rgba(20,22,26,'+(.2*(1-p))+')';c.beginPath();c.arc(x,y,(50+p*90)*k,0,TAU);c.fill()}}
  else if(f.t==='scan'){const y=((t*.11)%1)*S.cv.height;const gr=c.createLinearGradient(0,y-60,0,y+60);gr.addColorStop(0,'rgba(255,220,160,0)');gr.addColorStop(.5,'rgba(255,220,160,.05)');gr.addColorStop(1,'rgba(255,220,160,0)');c.fillStyle=gr;c.fillRect(0,y-60,S.cv.width,120)}
  else if(f.t==='snow'){const r=RNG(5);for(let j=0;j<24;j++){const p=((t*(.1+r()*.1)+r())%1);c.fillStyle='rgba(235,240,250,.75)';c.fillRect(f.x+(r()-.5)*150*k+Math.sin(t+j)*6*k,f.y+(p-.5)*230*k,2.4*k,2.4*k)}}
  else if(f.t==='flash'){const a=Math.max(0,1-t*.55);if(a>0){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(255,246,225,'+a+')';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}}
  else if(f.t==='sea'){c.strokeStyle='rgba(225,240,245,.28)';c.lineWidth=1.6;for(let j=0;j<16;j++){const y=S.cv.height*(.56+j*.03),x=((j*197+t*(18+j*3))%(S.cv.width+200))-100;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+28,y-6,x+60,y);c.stroke()}}
  else if(f.t==='drip'){const r=RNG(11);for(let j=0;j<8;j++){const p=((t*(.5+r()*.4)+r())%1);c.fillStyle='rgba(150,200,225,.75)';c.fillRect(f.x+(r()-.5)*f.w*k,f.y+p*p*260*k,3*k,9*k)}}
  else if(f.t==='sand'){const r=RNG(2);for(let j=0;j<12;j++){const p=((t*.8+r())%1);c.fillStyle='rgba(230,190,110,.9)';c.fillRect(f.x+(r()-.5)*4*k,f.y+p*f.h*k,2*k,2*k)}}
  else if(f.t==='notes'){c.font=(30*k)+'px serif';for(let j=0;j<4;j++){const p=((t*.16+j/4)%1);c.fillStyle='rgba(240,235,215,'+(.7*Math.sin(p*Math.PI))+')';c.fillText(j%2?'♪':'♫',f.x+Math.sin(p*6+j)*40*k-j*30*k,f.y-p*220*k)}}
  }}
function frame(now){requestAnimationFrame(frame);if(!cur)return;const b=BEATS[idx],el=now-t0,n=shots(b).length,segD=dur/n,ss=clamp(Math.floor(el/segD),0,n-1);
  if(ss!==sub&&!trans){const S2=shot(idx,ss);S2.life=segD;swap(S2,'fade',now);sub=ss}
  const draw=(c,S,tt)=>{place(c,S,clamp((tt-S.born)/Math.max(S.life||dur,1),0,1));c.drawImage(S.cv,0,0);drawFx(c,S,(tt-S.born)/1000);c.setTransform(1,0,0,1,0,0)};
  if(trans){const p=clamp((now-trans.t)/trans.d,0,1);
    if(trans.k==='dip'){if(p<.5){draw(g,prev,now);g.fillStyle='rgba(6,10,9,'+(p*2)+')';g.fillRect(0,0,RW,RH)}else{draw(g,cur,now);g.fillStyle='rgba(6,10,9,'+(2-p*2)+')';g.fillRect(0,0,RW,RH)}}
    else if(trans.k==='paint'&&!RM){draw(g,prev,now);const m=mask.getContext('2d');m.clearRect(0,0,160,90);m.strokeStyle='#fff';m.lineCap='round';const r=RNG(trans.seed);for(let i=0;i<34;i++){const st=i/34*.72,q=clamp((p-st)/.28,0,1);if(q<=0){r();r();r();continue}const x=-30+i*6.2+r()*16,w=26+r()*18,sl=18+r()*14;m.lineWidth=w;m.beginPath();m.moveTo(x+sl,-14);m.lineTo(x+sl-(sl*2)*q,-14+118*q);m.stroke()}
      const tc=tmp.getContext('2d');tc.globalCompositeOperation='source-over';draw(tc,cur,now);tc.globalCompositeOperation='destination-in';tc.imageSmoothingEnabled=true;tc.drawImage(mask,0,0,RW,RH);tc.globalCompositeOperation='source-over';g.drawImage(tmp,0,0)}
    else{draw(g,prev,now);g.globalAlpha=p;const tc=tmp.getContext('2d');draw(tc,cur,now);g.drawImage(tmp,0,0);g.globalAlpha=1}
    if(p>=1){trans=null;prev=null;setTimeout(preload,60)}}
  else draw(g,cur,now);
  if(playing&&!hold){$('prog').style.transform='scaleX('+((idx+clamp(el/dur,0,1))/BEATS.length)+')';if(el>=dur)go(idx+1,true)}}
function swap(S,k,now){prev=cur;cur=S;S.born=now;if(!prev||k==='cut'){trans=null;prev=null;return}trans={k,t:now,d:k==='dip'?1500:k==='paint'?1000:RM?1:520,seed:hash(S.spec)}}
function preload(){if(idx+1<BEATS.length&&!trans)shot(idx+1,0)}
function md(s){s=s.replace(/(^|[\s(\u2014*])"/g,'$1\u201C').replace(/"/g,'\u201D').replace(/'/g,'\u2019');return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')}
function caption(b){const cap=$('cap'),line=$('line'),who=$('who');cap.className='k-'+b.k;who.textContent=b.k==='d'?b.who:'';who.hidden=b.k!=='d';
  if(b.k==='card'||b.k==='title'){line.innerHTML='';cap.hidden=true;return}cap.hidden=false;
  const html=md(b.t),parts=html.split(/(<[^>]+>|\s+)/);let i=0;line.innerHTML=parts.map(p=>{if(!p)return'';if(p[0]==='<'||/^\s+$/.test(p))return p;return'<span style="animation-delay:'+Math.min(i++*38/speed,2400)+'ms">'+p+'</span>'}).join('')}
function go(i,auto){if(i>=BEATS.length){playing=false;ui();end();return}i=clamp(i,0,BEATS.length-1);const b=BEATS[i],was=BEATS[idx],now=performance.now();idx=i;sub=0;
  const S=shot(i,0),first=!cur,k=first?'cut':b.k==='card'||was.k==='card'||was.k==='title'?'dip':was.s.split(' ')[0]!==S.set?'paint':'fade';const n=shots(b).length;
  const chars=b.t.length;dur=(b.k==='card'?4200:b.k==='title'?6000:clamp(1900+chars*62,2800,17000)+(n-1)*900)/speed;S.life=dur/n;swap(S,k,now);t0=now+(k==='dip'?700:k==='paint'?350:0);
  caption(b);$('chap').textContent=b.ch?CHAPTERS[b.ch-1].n+' · '+CHAPTERS[b.ch-1].title:'';$('count').textContent=(i)+' / '+(BEATS.length-1);$('prog').style.transform='scaleX('+(idx/BEATS.length)+')';if($('chsel').value!==String(b.ch))$('chsel').value=String(b.ch);
  Snd.mood(b,S);const sfx=b.x&&b.x.sfx;if(sfx&&auto!==null)Snd.sfx(sfx);try{localStorage.setItem('eye-vn-pos',String(idx))}catch(e){}
  if(b.k==='card'&&started){try{history.replaceState(null,'','#chapter-'+b.ch)}catch(e){}}if(!trans)setTimeout(preload,60)}
function ui(){$('play').textContent=playing?'Pause':'Play';$('play').setAttribute('aria-pressed',playing);$('snd').textContent=sound?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',sound);document.body.classList.toggle('playing',playing)}
function setPlay(p){playing=p;if(p){t0=performance.now()-Math.min(performance.now()-t0,dur*.6)}ui()}
function begin(at){started=true;$('title').hidden=true;$('endp').hidden=true;document.body.classList.add('started');Snd.start(sound);go(at,true);setPlay(true)}
function end(){$('endp').hidden=false}
/* ---------- sound: a quiet generative score; the hum of the Lattice stops when the lights do ---------- */
const Snd=(function(){let ac,master,drone,dg,df,hum,hg,pad=[],pg,noise,ng,nf,cur='';
  const M={lattice:{ch:[110,164.81,246.94],hum:.05,dr:.05,pad:.035,air:.012,cut:420},warm:{ch:[130.81,196,329.63],hum:.012,dr:.03,pad:.05,air:.008,cut:600},vault:{ch:[98,146.83,220],hum:0,dr:.045,pad:.04,air:.03,cut:380},plate:{ch:[146.83,220,349.23],hum:0,dr:.03,pad:.055,air:.006,cut:700},dark:{ch:[174.61,261.63,392],hum:0,dr:.01,pad:.085,air:.02,cut:1200},cold:{ch:[103.83,155.56,233.08],hum:.03,dr:.05,pad:.03,air:.012,cut:340},fire:{ch:[73.42,110,155.56],hum:0,dr:.08,pad:.03,air:.06,cut:260},card:{ch:[110,164.81,220],hum:0,dr:.02,pad:.03,air:.004,cut:500}};
  const MAP={kitchen:'warm',home:'warm',bakery:'warm',floor:'warm',bedroom:'lattice',booth:'lattice',street:'lattice',city:'lattice',corridor:'lattice',school:'lattice',clinic:'lattice',tram:'lattice',depot:'lattice',doors:'lattice',frames:'lattice',envelope:'lattice',paper:'lattice',rename:'lattice',pupil:'lattice',vault:'vault',screen:'vault',sliver:'vault',book:'vault',tin:'vault',interro:'cold',cell:'cold',photo:'cold',checkpoint:'cold',hub:'cold',furnace:'fire',archive:'fire',card:'card',black:'cold',platform:'lattice',feet:'dark',clasp:'dark',diary:'cold'};
  function start(on){if(ac)return;try{const AC=window.AudioContext||window.webkitAudioContext;ac=new AC();master=ac.createGain();master.gain.value=on?.9:0;master.connect(ac.destination);
    df=ac.createBiquadFilter();df.type='lowpass';df.frequency.value=400;dg=ac.createGain();dg.gain.value=0;df.connect(dg);dg.connect(master);drone=[55,55.4,110.3].map(f=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(df);o.start();return o});
    hg=ac.createGain();hg.gain.value=0;hg.connect(master);hum=[100,200,300].map((f,i)=>{const o=ac.createOscillator();o.type='sine';o.frequency.value=f;const gg=ac.createGain();gg.gain.value=[1,.4,.15][i];o.connect(gg);gg.connect(hg);o.start();return o});
    pg=ac.createGain();pg.gain.value=0;pg.connect(master);for(let i=0;i<3;i++){const o=ac.createOscillator();o.type='triangle';o.frequency.value=110;const gg=ac.createGain();gg.gain.value=.5;const l=ac.createOscillator();l.frequency.value=.07+i*.05;const lg=ac.createGain();lg.gain.value=.35;l.connect(lg);lg.connect(gg.gain);l.start();o.connect(gg);gg.connect(pg);o.start();pad.push(o)}
    const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noise=ac.createBufferSource();noise.buffer=buf;noise.loop=true;nf=ac.createBiquadFilter();nf.type='bandpass';nf.frequency.value=500;nf.Q.value=.6;ng=ac.createGain();ng.gain.value=0;noise.connect(nf);nf.connect(ng);ng.connect(master);noise.start()}catch(e){ac=null}}
  function mood(b,S){if(!ac)return;let m=(b.x&&b.x.mood)||MAP[S.set]||'plate';if(/\bs=off\b|\bdark\b/.test(S.spec)&&(S.set==='platform'||S.set==='city'||S.set==='street'))m='dark';if(m===cur)return;cur=m;const v=M[m],t=ac.currentTime,T=2.2;
    dg.gain.setTargetAtTime(v.dr,t,T);df.frequency.setTargetAtTime(v.cut,t,T);hg.gain.setTargetAtTime(v.hum,t,m==='dark'?.25:T);pg.gain.setTargetAtTime(v.pad,t,T);ng.gain.setTargetAtTime(v.air,t,T);pad.forEach((o,i)=>o.frequency.setTargetAtTime(v.ch[i],t,1.2));drone.forEach((o,i)=>o.frequency.setTargetAtTime(v.ch[0]/2*[1,1.007,2.004][i],t,1.5))}
  function burst(f,q,dr,vol,type){const s=ac.createBufferSource();s.buffer=noise.buffer;const fl=ac.createBiquadFilter();fl.type=type||'lowpass';fl.frequency.value=f;fl.Q.value=q;const gg=ac.createGain(),t=ac.currentTime;gg.gain.setValueAtTime(vol,t);gg.gain.exponentialRampToValueAtTime(.0001,t+dr);s.connect(fl);fl.connect(gg);gg.connect(master);s.start(t,Math.random());s.stop(t+dr+.05)}
  function tone(f0,f1,dr,vol,type){const o=ac.createOscillator(),gg=ac.createGain(),t=ac.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dr);gg.gain.setValueAtTime(.0001,t);gg.gain.exponentialRampToValueAtTime(vol,t+dr*.15);gg.gain.exponentialRampToValueAtTime(.0001,t+dr);o.connect(gg);gg.connect(master);o.start(t);o.stop(t+dr+.05)}
  function sfx(n){if(!ac)return;try{if(n==='knock')[0,260,520].forEach(d=>setTimeout(()=>burst(180,2,.16,.5),d+350));else if(n==='kettle'){tone(900,1900,2.6,.02);burst(3000,.5,2.6,.02,'highpass')}else if(n==='off'){tone(220,28,1.8,.16,'sawtooth');burst(120,1,1.2,.3)}else if(n==='on'){tone(40,200,1.4,.1,'sawtooth')}else if(n==='boom'){burst(90,.7,3.2,.9);tone(70,24,2.6,.5)}}catch(e){}}
  return{start,mood,sfx,set:on=>{if(ac)master.gain.setTargetAtTime(on?.9:0,ac.currentTime,.1)},resume:()=>{if(ac&&ac.state==='suspended')ac.resume()}}})();
/* ---------- controls ---------- */
function boot(st){makeTiles();size();let saved=0;try{saved=+localStorage.getItem('eye-vn-pos')||0}catch(e){}if(st&&st.idx)saved=st.idx;
  const sel=$('chsel');CHAPTERS.forEach((c,i)=>{const o=document.createElement('option');o.value=String(i+1);o.textContent=c.n+'. '+c.title;sel.appendChild(o);const li=document.createElement('li'),a=document.createElement('button');a.type='button';a.innerHTML='<b>'+c.n+'</b>'+c.title;a.onclick=()=>begin(c.at);li.appendChild(a);$('chlist').appendChild(li)});
  const h=/^#chapter-(\d)$/.exec(location.hash);cur=shot(0,0);cur.born=performance.now();cur.life=9e5;dur=9e5;t0=performance.now();
  if(saved>1&&saved<BEATS.length-1){const b=BEATS[saved];$('resume').hidden=false;$('resume').textContent='Continue from '+(b.ch?'chapter '+CHAPTERS[b.ch-1].n:'the start');$('resume').onclick=()=>begin(saved)}
  $('begin').onclick=()=>begin(h?CHAPTERS[+h[1]-1].at:1);if(h)$('begin').textContent='Begin at chapter '+CHAPTERS[+h[1]-1].n;
  $('play').onclick=()=>{Snd.resume();setPlay(!playing)};$('next').onclick=()=>go(idx+1,true);$('back').onclick=()=>go(idx-1,true);$('snd').onclick=()=>{sound=!sound;Snd.set(sound);ui()};
  $('speed').onchange=e=>{speed=+e.target.value;go(idx,null)};sel.onchange=e=>{const c=CHAPTERS[+e.target.value-1];if(c){if(!started)begin(c.at);else go(c.at,true)}};
  $('full').onclick=()=>{try{const el=$('app');(document.fullscreenElement?document.exitFullscreen():el.requestFullscreen()).catch(()=>{})}catch(e){}};
  $('stage').addEventListener('click',e=>{if(!started)return;const r=$('stage').getBoundingClientRect(),u=(e.clientX-r.left)/r.width;if(u<.2)go(idx-1,true);else if(u>.8)go(idx+1,true);else setPlay(!playing)});
  $('bar-track').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();if(!started)begin(Math.max(1,Math.round((e.clientX-r.left)/r.width*BEATS.length)));else go(Math.round((e.clientX-r.left)/r.width*BEATS.length),true)});
  $('again').onclick=()=>begin(1);
  document.addEventListener('keydown',e=>{if(e.target.tagName==='SELECT'||(e.target.tagName==='BUTTON'&&(e.key===' '||e.key==='Enter')))return;if(!started){if(e.key==='Enter'||e.key===' '){e.preventDefault();$('begin').click()}return}if(e.key===' '){e.preventDefault();setPlay(!playing)}else if(e.key==='ArrowRight')go(idx+1,true);else if(e.key==='ArrowLeft')go(idx-1,true)});
  addEventListener('resize',size);document.addEventListener('visibilitychange',()=>{hold=document.hidden;if(!hold)t0=performance.now()-0});
  CHAPTERS.forEach((c,i)=>{const t=document.createElement('i');t.style.left=(c.at/BEATS.length*100)+'%';$('bar-track').appendChild(t)});
  if(window.claude&&window.claude.hot&&window.claude.hot.snapshot)window.claude.hot.snapshot(()=>({idx}));
  ui();requestAnimationFrame(frame)}
window.__vn={go:(i)=>{started=true;$('title').hidden=true;document.body.classList.add('started');go(i,null)},shot,beats:()=>BEATS,setPlay,frameAt:(i,ms)=>{}};
const startUp=()=>{const run=st=>boot(st||{});(window.claude&&window.claude.hot&&window.claude.hot.ready)?window.claude.hot.ready(run):run(window.claude&&window.claude.hot&&window.claude.hot.data||{})};
const fonts=['16px "Special Elite"','16px "IM Fell English"','italic 16px "IM Fell English"','500 16px Cinzel','700 16px Cinzel','500 16px Caveat'];
Promise.race([Promise.all(fonts.map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]).then(startUp);
})();
