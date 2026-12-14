/* ---------- sound: every room has its own air, the Lattice hums wherever it watches, and the song from the platform comes back ----------
   Everything is synthesised here; there are no audio files. */
const Snd=(function(){
  let ac,master,comp,dry,revIn,revs={},L={},white,brown,pink,an,musLv,timer,prev=null,curMusic='',padV=[],padF,padG,mus,fxb,rate={},per={},started=false,songAt=0,lastSet='';
  const now=()=>ac.currentTime,rnd=(a,b)=>a+Math.random()*(b-a);
  function noiseBuf(br,secs){const b=ac.createBuffer(1,ac.sampleRate*secs,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;if(br){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w}return b}
  function pinkBuf(secs){const b=ac.createBuffer(1,ac.sampleRate*secs,ac.sampleRate),d=b.getChannelData(0);let b0=0,b1=0,b2=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;b0=.99765*b0+w*.099046;b1=.963*b1+w*.2965164;b2=.57*b2+w*1.0526913;d[i]=(b0+b1+b2+w*.1848)*.22}return b}
  function impulse(secs,decay,lp){const n=Math.floor(ac.sampleRate*secs),b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){const w=(Math.random()*2-1)*Math.pow(1-i/n,decay);l+=(w-l)*lp;d[i]=l}}return b}
  function gain(v,to){const g=ac.createGain();g.gain.value=v;if(to)g.connect(to);return g}
  function filt(type,f,q,to){const b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;if(q!=null)b.Q.value=q;if(to)b.connect(to);return b}
  function loop(buf,to,rateV){const s=ac.createBufferSource();s.buffer=buf;s.loop=true;if(rateV)s.playbackRate.value=rateV;s.connect(to);s.start(0,Math.random()*buf.duration);return s}
  function osc(type,f,to){const o=ac.createOscillator();o.type=type;o.frequency.value=f;if(to)o.connect(to);o.start();return o}
  function lfo(f,depth,param){const o=ac.createOscillator();o.frequency.value=f;const g=gain(depth);o.connect(g);g.connect(param);o.start();return o}
  /* a continuous layer: source(s) -> filter -> its own gain (starts silent) */
  function layer(name,build){const g=gain(0,dry),am=gain(1,g);L[name]=g;build(am)}
  function setL(name,v,tc){const g=L[name];if(g)g.gain.setTargetAtTime(v,now(),tc||.9)}
  /* one-shot voices */
  function tone(t,f,dur,g,type,dest,f2,att){const o=ac.createOscillator(),e=gain(0,dest||fxb);o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(g,t+(att||.012));e.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(e);o.start(t);o.stop(t+dur+.05)}
  function burst(t,buf,type,f,q,dur,g,dest,f2,att){const s=ac.createBufferSource();s.buffer=buf;const fl=filt(type,f,q),e=gain(0,dest||fxb);fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(g,t+(att||.006));e.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(e);s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}
  function bell(t,f,g,dec,dest){[[1,1],[2.76,.5],[5.4,.22],[8.9,.1]].forEach(p=>tone(t,f*p[0],dec/Math.sqrt(p[0]),g*p[1],'sine',dest||mus))}
  function pluck(t,f,g){tone(t,f,2.4,g,'triangle',mus);tone(t,f*2,1.1,g*.3,'sine',mus);tone(t,f*3.01,.5,g*.12,'sine',mus)}
  function sung(t,f,dur,g,cents,kind){const o=ac.createOscillator(),e=gain(0,mus);o.type=kind==='hum'?'triangle':'sawtooth';o.frequency.setValueAtTime(f*Math.pow(2,(cents||0)/1200),t);if(kind!=='hum')o.frequency.linearRampToValueAtTime(f*Math.pow(2,((cents||0)*.3)/1200),t+dur*.6);
    const v=ac.createOscillator(),vg=gain(f*.012);v.frequency.value=4.6+Math.random();v.connect(vg);vg.connect(o.frequency);v.start(t);v.stop(t+dur+.3);
    const f1=filt('bandpass',kind==='hum'?340:620,kind==='hum'?1.2:3.5),f2=filt('bandpass',kind==='hum'?800:1080,4),m=gain(1,e),m2=gain(.5,e);o.connect(f1);f1.connect(m);o.connect(f2);f2.connect(m2);
    e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(g,t+.09);e.gain.setValueAtTime(g,t+Math.max(.1,dur-.12));e.gain.exponentialRampToValueAtTime(.0001,t+dur+.18);o.start(t);o.stop(t+dur+.3)}
  /* the song from the platform, in D: an original tune, sung badly at first */
  const SONG=[[0,1],[4,.5],[7,1.5],[9,.5],[7,.5],[4,1],[2,2],[0,1],[2,.5],[4,1.5],[7,.5],[4,.5],[2,1],[0,2.5]],D4=293.66,st=n=>D4*Math.pow(2,n/12);
  function song(kind){if(!ac)return;const t0=now()+.5;if(t0<songAt)return;let t=t0;const beat=kind==='end'?.62:.5,part=kind==='sing'?SONG.slice(0,7):kind==='join'?SONG.slice(7):kind==='hum'?SONG.slice(0,7):SONG;
    part.forEach(n=>{const d=n[1]*beat,f=st(n[0]);
      if(kind==='sing')sung(t+rnd(-.03,.05),f,d*.9,.15,rnd(-38,30));
      else if(kind==='join'){sung(t+rnd(-.02,.04),f,d*.9,.1,rnd(-25,20));sung(t+rnd(0,.06),f/2,d*.9,.08,rnd(-20,20));sung(t+rnd(0,.08),f,d*.85,.06,rnd(-30,30),'hum')}
      else if(kind==='hum')sung(t,f/2,d*.92,.12,rnd(-8,8),'hum');
      else{pluck(t,f,.07);if(n[1]>=1.5)pluck(t+.02,f/2,.04)}
      t+=d});songAt=t}
  function chuckle(wire,g){const t0=now()+.15,dest=fxb;let t=t0;for(let i=0;i<7;i++){const f0=(wire?168:142)-i*6+rnd(-4,4),d=.085+rnd(0,.03),o=ac.createOscillator(),e=gain(0,dest);o.type='sawtooth';o.frequency.setValueAtTime(f0*1.12,t);o.frequency.exponentialRampToValueAtTime(f0*.86,t+d);
      const a=filt('bandpass',wire?900:700,2.2),b=filt('bandpass',wire?1500:1150,2.6),hp=filt('highpass',wire?420:120,.7,e);o.connect(a);o.connect(b);a.connect(hp);b.connect(hp);const amp=g*(i<2?.7+i*.3:1-i*.11);e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(Math.max(amp,.0002),t+.014);e.gain.exponentialRampToValueAtTime(.0001,t+d+.05);o.start(t);o.stop(t+d+.1);
      burst(t,white,'bandpass',wire?1700:1300,1.2,d+.04,amp*.35,dest);t+=.15+i*.012+rnd(0,.03)}}
  const SFX={
    knock(){[0,.26,.52].forEach(d=>{const t=now()+.4+d;burst(t,brown,'bandpass',210,3,.16,.2);burst(t,pink,'bandpass',900,2,.05,.05);tone(t,128,.14,.09,'sine',fxb,84)})},
    kettle(){const t=now()+.2;tone(t,1180,3,.012,'sine',fxb,2050,1.4);burst(t,white,'highpass',3200,.6,3,.02,fxb,null,1.2)},
    off(){const t=now()+.1;tone(t,196,2.2,.1,'sawtooth',fxb,24,.02);burst(t,brown,'lowpass',200,.7,1.5,.25);tone(t+.05,3100,.5,.02,'sine',fxb,900)},
    on(){const t=now()+.2;tone(t,30,1.6,.06,'sawtooth',fxb,180,.6);burst(t+.9,white,'bandpass',2400,4,.12,.06);tone(t+1.1,100,.6,.08)},
    boom(){const t=now()+.05;burst(t,brown,'lowpass',160,.7,3.6,.32);tone(t,82,2.8,.14,'sine',fxb,22);burst(t,pink,'lowpass',1800,.6,1.2,.14);burst(t,white,'highpass',900,.6,.35,.09);tone(t+.3,3350,5.5,.035,'sine',fxb,3300,1.2);if(isOn){master.gain.setTargetAtTime(.3,t+.4,.05);master.gain.setTargetAtTime(vol,t+2.2,1.6)}},
    laugh(){chuckle(false,.15)},laughwire(){chuckle(true,.1)},
    heart(){[0,.29,1.2,1.49].forEach((d,i)=>{const t=now()+.5+d;tone(t,i%2?92:78,.2,i%2?.09:.12,'sine',fxb,48);burst(t,brown,'lowpass',160,.7,.18,.22);burst(t,pink,'bandpass',300,1.5,.07,.05)})},
    rustle(){const t=now()+.12;burst(t,white,'bandpass',2600,.8,.22,.035,fxb,5200,.04);burst(t+.16,white,'bandpass',3400,.8,.14,.02,fxb,2200,.03)},
    page(){const t=now()+.15;burst(t,white,'bandpass',1500,.7,.42,.04,fxb,4200,.18);tone(t+.38,180,.1,.03,'sine',fxb,120)},
    stamp(){const t=now()+.7;tone(t,105,.16,.16,'sine',fxb,52);burst(t,brown,'lowpass',420,.8,.12,.28);burst(t,pink,'bandpass',800,1.5,.06,.08);burst(t,white,'highpass',2500,.6,.03,.06)},
    latch(){const t=now()+.2;burst(t,white,'bandpass',1900,5,.035,.12);burst(t+.09,white,'bandpass',1300,4,.05,.1);tone(t+.1,96,.3,.1,'sine',fxb,70);burst(t+.25,white,'bandpass',700,9,.9,.02,fxb,480,.3)},
    clank(){const t=now()+.2;[311,517,823,1290].forEach((f,i)=>tone(t,f,.9-i*.15,.035-i*.006,'sine',fxb));burst(t,brown,'lowpass',300,.8,.25,.22);burst(t+.55,white,'bandpass',900,6,.06,.08)},
    chime(){bell(now()+.25,880,.035,2.6);bell(now()+.52,1318.5,.02,2.2)},
    deep(){bell(now()+.3,220,.06,4.5);tone(now()+.3,55,3.5,.08,'sine',mus)},
    type(){const n=7+Math.floor(Math.random()*5);for(let i=0;i<n;i++){const t=now()+.3+i*.075+rnd(0,.02);burst(t,white,'bandpass',rnd(2400,3400),6,.022,.06);tone(t,rnd(190,230),.03,.03,'square')}},
    blip(){tone(now()+.9,990,.09,.03,'square');tone(now()+1.02,1320,.12,.03,'square')},
    static(){const t=now()+.1;burst(t,white,'bandpass',3000,.5,.5,.07,fxb,1200);tone(t+.45,1000,.35,.025,'sine')},
    trambell(){const t=now()+.6;[0,.42].forEach(d=>{tone(t+d,1318,1.3,.05,'sine',mus);tone(t+d,1976,.9,.028,'sine',mus)})},
    schoolbell(){bell(now()+.4,659,.04,3.2);bell(now()+1.5,659,.03,3.2)},
    shot(){const t=now()+1.3;burst(t,white,'highpass',700,.7,.09,.16,mus);burst(t,brown,'lowpass',240,.7,.9,.3,mus);tone(t,110,.5,.08,'sine',mus,40)},
    clink(){const t=now()+.5;tone(t,2140,.28,.035);tone(t,3210,.2,.02);tone(t+.13,2380,.22,.025)},
    pour(){const t=now()+.3;burst(t,white,'bandpass',900,2.5,1.3,.035,fxb,1900,.15);burst(t,brown,'bandpass',420,2,1.3,.12,fxb,700,.15)},
    pen(){[0,.22,.5,.7,1.1].forEach(d=>burst(now()+.4+d,white,'highpass',3600,.7,rnd(.08,.16),.018))},
    steps(){[0,.52,1.04].forEach((d,i)=>{const t=now()+.3+d;burst(t,brown,'lowpass',260,.8,.12,.18);burst(t,pink,'bandpass',700,1.5,.05,.05);burst(t+.02,white,'bandpass',1400,2,.03,.02)})},
    swell(){const t=now()+.5;[45,57,64].forEach((m,i)=>vox(t+i*.05,hz(m),2.6,.03,{osc:[['sawtooth',-7],['sawtooth',7]],lp:[500,1500,2.2],att:1.8,sus:1,rel:2.2}));I.mbox(t+1.9,76,.03);I.mbox(t+2.2,81,.02)},
    musicbox(){const t=now()+.6;[12,16,19,24,19,16,12,16].forEach((n,i)=>{const tt=t+i*.3;tone(tt,st(n)*1.006,1.1,.035,'sine',mus);tone(tt,st(n)*3,.3,.008,'sine',mus)})}
  };
  let vol=1.15,isOn=true;
  let silent=null,err='';
  /* browsers only let sound start from a click or key press; call this from every one until it is running */
  function unlock(){if(!ac)return;try{if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){}
    if(!silent){try{const n=2205,buf=new ArrayBuffer(44+n),v=new DataView(buf),W=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};W(0,'RIFF');v.setUint32(4,36+n,true);W(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,22050,true);v.setUint32(28,22050,true);v.setUint16(32,1,true);v.setUint16(34,8,true);W(36,'data');v.setUint32(40,n,true);for(let i=0;i<n;i++)v.setUint8(44+i,128);
      silent=new Audio(URL.createObjectURL(new Blob([buf],{type:'audio/wav'})));silent.loop=true;silent.setAttribute('playsinline','');silent.play().catch(()=>{})}catch(e){silent={}}}}
  function start(on){if(started){unlock();return}started=true;try{const AC=window.AudioContext||window.webkitAudioContext;ac=new AC();build(on)}catch(e){err=String(e&&e.message||e);try{console.error('sound',e)}catch(_){}if(!master)ac=null}unlock()}
  function build(on){
    vol=1.15;isOn=!!on;master=gain(on?vol:0);comp=ac.createDynamicsCompressor();comp.threshold.value=-7;comp.ratio.value=8;comp.knee.value=4;comp.attack.value=.002;comp.release.value=.3;master.connect(comp);comp.connect(ac.destination);an=ac.createAnalyser();an.fftSize=2048;comp.connect(an);
    dry=gain(1,master);revIn=gain(1);white=noiseBuf(false,2);brown=noiseBuf(true,4);pink=pinkBuf(4);
    [['small',.5,2.6,.5],['hall',1.5,2.2,.32],['vault',2.9,1.8,.16],['open',1.1,3.4,.7],['dead',.18,4,.3]].forEach(r=>{const c=ac.createConvolver();c.buffer=impulse(r[1],r[2],r[3]);const g=gain(0,master);revIn.connect(c);c.connect(g);revs[r[0]]=g});
    musLv=gain(1,dry);mus=gain(2.1,musLv);const ms=gain(.6,revIn);mus.connect(ms);fxb=gain(2.2,dry);const fs=gain(.32,revIn);fxb.connect(fs);
    /* the Lattice: mains hum and a thin whine, wherever a green light is watching */
    layer('hum',g=>{[[50,.25],[100,.6],[150,.75],[200,.35],[250,.45],[350,.28],[450,.14],[550,.08]].forEach(p=>osc('sine',p[0],gain(p[1],g)));const w=gain(.03,g);osc('sine',7830,w);osc('sine',7841,w);const z=filt('bandpass',1250,1.2,gain(.5,g));loop(pink,z)});
    layer('room',g=>{const f=filt('lowpass',1400,.5,g);loop(pink,f);loop(brown,gain(.25,g));L.roomF=f});
    layer('wind',g=>{const f=filt('bandpass',520,.9,g);loop(pink,f,.8);loop(white,filt('highpass',2600,.5,gain(.05,g)));lfo(.07,190,f.frequency);lfo(.19,90,f.frequency);lfo(.11,.35,g.gain);L.windF=f});
    layer('hiss',g=>loop(white,filt('highpass',5200,.5,g)));
    layer('sea',g=>{const f=filt('lowpass',1300,.4,g);loop(pink,f);loop(white,filt('bandpass',2200,.6,gain(.12,g)));lfo(.105,.5,g.gain);lfo(.063,.3,g.gain)});
    layer('crowd',g=>{const f=filt('bandpass',480,1.1,g),f2=filt('bandpass',1050,1.6,gain(.6,g));loop(pink,f,.75);loop(pink,f2,.9);lfo(2.3,.18,g.gain);lfo(3.71,.12,g.gain);lfo(.31,.2,g.gain)});
    layer('rumble',g=>{loop(brown,filt('lowpass',110,.7,g));loop(pink,filt('bandpass',260,1,gain(.5,g)));osc('sawtooth',41,filt('lowpass',90,.5,gain(.5,g)))});
    layer('fire',g=>{loop(pink,filt('bandpass',420,.6,g));loop(brown,gain(.4,g));loop(white,filt('bandpass',1500,.5,gain(.1,g)));lfo(.4,.25,g.gain)});
    layer('buzz',g=>{const f=filt('bandpass',2400,3,g);osc('sawtooth',100,f);osc('sawtooth',100.4,f)});
    layer('fans',g=>{loop(pink,filt('bandpass',310,1.6,g));loop(pink,filt('bandpass',1150,2.5,gain(.35,g)));const f=filt('lowpass',180,.6,gain(.4,g));osc('sawtooth',58.3,f);osc('sawtooth',87.9,f)});
    layer('kettle',g=>{loop(white,filt('bandpass',3300,1.6,g));const b=gain(1.6,g);loop(pink,filt('bandpass',330,3,b));lfo(8.3,.8,b.gain)});
    layer('sub',g=>{const f=filt('lowpass',70,.7,g);osc('sawtooth',32.7,f);osc('sine',36.9,g);lfo(.09,.4,g.gain)});
    /* the score: four soft voices holding a chord for the place */
    timer=setInterval(tick,110)}
  function state(){return!ac?(err?'failed':'none'):ac.state}
  /* ---------- the score: composed loops, one per kind of place, played by a small sequencer ---------- */
  const hz=m=>440*Math.pow(2,(m-69)/12),hu=v=>v*(.85+Math.random()*.3);
  function vox(t,f,dur,v,o){o=o||{};const e=gain(0,o.dest||mus);let last=e;if(o.lp){const fl=filt('lowpass',o.lp[0],o.q||.7,e);if(o.lp[1]){fl.frequency.setValueAtTime(o.lp[0],t);fl.frequency.exponentialRampToValueAtTime(o.lp[1],t+(o.lp[2]||.3))}last=fl}
    (o.osc||[['sawtooth',0]]).forEach(q=>{const os=ac.createOscillator();os.type=q[0];os.frequency.value=f*(q[2]||1);os.detune.value=q[1]||0;if(o.vib){const l=ac.createOscillator(),lg=gain(0);l.frequency.value=5.1;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.007,t+.6);l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+dur+1.5)}const og=gain(q[3]==null?1:q[3],last);os.connect(og);os.start(t);os.stop(t+dur+(o.rel||.3)+.1)});
    const a=o.att||.008;e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(v,t+a);if(o.sus){e.gain.setValueAtTime(v,t+Math.max(a+.01,dur));e.gain.exponentialRampToValueAtTime(.0001,t+dur+(o.rel||.3))}else e.gain.exponentialRampToValueAtTime(.0001,t+dur)}
  const I={
    mbox:(t,m,v)=>vox(t,hz(m),1.7,hu(v),{osc:[['sine',0],['sine',4,2,.4],['sine',0,5.02,.12]]}),
    keys:(t,m,v,d)=>vox(t,hz(m),d||3,hu(v),{osc:[['triangle',0],['sine',3,2,.35],['sine',0,3,.1]],lp:[2400,650,.6]}),
    gtr:(t,m,v)=>vox(t,hz(m),2,hu(v),{osc:[['sawtooth',0],['triangle',5,1,.7]],lp:[2800,380,.26],q:1.4}),
    mar:(t,m,v)=>vox(t,hz(m),.7,hu(v),{osc:[['sine',0],['sine',0,4,.25]],lp:[1800]}),
    bass:(t,m,v,d)=>vox(t,hz(m),d,v,{osc:[['sine',0],['triangle',0,2,.25]],att:.03,sus:1,rel:.6,lp:[500]}),
    str:(t,m,v,d)=>vox(t,hz(m),d,v,{osc:[['sawtooth',-8],['sawtooth',8]],lp:[1150],att:.8,sus:1,rel:1.4}),
    cello:(t,m,v,d)=>vox(t,hz(m),d,v,{osc:[['sawtooth',0],['sawtooth',6,1,.4]],lp:[820],q:1.6,att:.2,sus:1,rel:.6,vib:1}),
    brass:(t,m,v,d)=>vox(t,hz(m),d,v,{osc:[['sawtooth',0],['sawtooth',6]],lp:[170,640,1.1],att:.6,sus:1,rel:.9}),
    choir:(t,m,v,d)=>{sung(t,hz(m),d,v,rnd(-6,6),'hum');sung(t+.05,hz(m),d,v*.5,rnd(-9,9))},
    kick:(t,v)=>{tone(t,96,.32,v,'sine',mus,36);burst(t,brown,'lowpass',180,.7,.12,v*1.5,mus)},
    hat:(t,v,f)=>burst(t,white,'highpass',f||6500,.7,.03,v,mus)
  };
  /* the tune: sung on the platform in D, and played in C wherever Tobin's kitchen is warm */
  const MEL=[[0,1],[4,.5],[7,1.5],[9,.5],[7,.5],[4,1],[2,2],[0,1],[2,.5],[4,1.5],[7,.5],[4,.5],[2,1],[0,2.5]];
  const MOODS={
    cold:{bpm:66,spb:8,cb:2,lv:1,ch:[[33,[57,60,64,71]],[29,[57,60,64,69]],[38,[57,62,65,71]],[28,[56,59,64,68]]],
      f(s,bar,t,c,sd,first){if(first){I.bass(t,c[0],.042,sd*15);I.bass(t,c[0]+12,.017,sd*15);I.str(t,c[1][0],.014,sd*14);I.str(t,c[1][2],.012,sd*14)}const n=c[1][[0,2,1,3,0,2,1,3][s]]+12;I.mbox(t,n,s%2?.02:.034);if(s%2===0)I.hat(t,s%4?.006:.01,s%4?7500:5200);if(bar%4===3&&s===6)I.keys(t,c[0]+25,.03,4)}},
    coldest:{bpm:46,spb:8,cb:2,lv:1,ch:[[33,[57,60,64,65]],[34,[58,62,65,69]],[33,[57,60,64,69]],[28,[56,59,62,64]]],
      f(s,bar,t,c,sd,first){if(first){I.bass(t,c[0],.042,sd*15);I.str(t,c[1][2]+12,.012,sd*15);I.str(t,c[1][3]+12,.008,sd*15)}if(bar%2===0){if(s===0)I.keys(t,c[1][0]-12,.06,5);if(s===3)I.keys(t,c[1][1]-12,.04,4);if(s===6)I.keys(t,c[1][3],.03,4)}else if(s===4)I.keys(t,c[1][2],.028,4)}},
    warm:{bpm:76,spb:6,cb:1,lv:1,mel:{base:72,inst:'keys',v:.055,gap:6},ch:[[36,[55,60,64,67]],[33,[57,60,64,67]],[29,[57,60,65,69]],[31,[55,59,62,67]]],
      f(s,bar,t,c,sd){if(s===0)I.bass(t,c[0]+12,.036,sd*5.5);I.gtr(t,c[1][[0,1,2,3,2,1][s]],s===0?.04:.028)}},
    home:{bpm:64,spb:6,cb:1,lv:.9,ch:[[29,[57,60,65,69]],[36,[55,60,64,67]],[33,[57,60,64,67]],[31,[55,59,62,67]]],
      f(s,bar,t,c,sd){if(s===0)I.bass(t,c[0]+12,.029,sd*5.5);if(bar%2===0||s<3)I.gtr(t,c[1][[0,2,1,3,1,2][s]],.026)}},
    vault:{bpm:56,spb:8,cb:2,lv:1,ch:[[38,[57,60,62,65]],[31,[55,59,62,65]],[38,[57,60,62,65]],[37,[55,57,61,64]]],
      f(s,bar,t,c,sd,first){if(first){I.bass(t,c[0],.042,sd*15);I.str(t,c[1][0],.012,sd*14);I.str(t,c[1][3],.01,sd*14)}if(s===0)I.kick(t,.060);if(s===1)I.kick(t,.033);const i=[0,-1,2,-1,1,3,-1,2][s];if(i>=0)I.mar(t,c[1][i],.04)}},
    aegis:{bpm:84,spb:8,cb:2,lv:1,ch:[[38,[57,62,64,66]],[35,[57,62,66,71]],[31,[59,62,67,69]],[33,[57,61,64,69]]],
      f(s,bar,t,c,sd,first){if(first){I.bass(t,c[0]+12,.032,sd*15);I.str(t,c[1][1],.014,sd*14);I.str(t,c[1][2],.012,sd*14)}I.mbox(t,c[1][[0,1,2,3,2,3,1,2][s]]+12,s%4===0?.034:.022);if(bar%2&&s===4)I.keys(t,c[1][3],.03,3)}},
    dark:{bpm:52,spb:8,cb:2,lv:1.1,ch:[[38,[57,62,66,69]],[35,[59,62,66,71]],[31,[59,62,67,71]],[33,[57,61,64,69]]],
      f(s,bar,t,c,sd,first){if(first){I.bass(t,c[0]+12,.025,sd*15);[0,1,2].forEach(i=>I.choir(t+i*.07,c[1][i],.026,sd*13.5));I.str(t,c[1][3],.016,sd*14)}if(s===0)I.mbox(t,c[1][3]+12,.028);if(s===4)I.mbox(t,c[1][2]+12,.02)}},
    plate:{bpm:58,spb:8,cb:2,lv:1,ch:[[38,[57,62,65,69]],[34,[58,62,65,70]],[31,[58,62,67,70]],[33,[57,61,64,69]]],
      f(s,bar,t,c,sd,first){if(first)I.bass(t,c[0]+12,.027,sd*15);if(s===0){const i=[[2,1],[2,0],[1,2],[1,0]][Math.floor(bar/2)%4][bar%2];I.cello(t,c[1][i]-12,.055,sd*7)}const k=[0,-1,1,-1,2,-1,3,-1][s];if(k>=0)I.gtr(t,c[1][k],.026)}},
    omen:{bpm:44,spb:8,cb:2,lv:1,ch:[[36,[55,60,63,67]],[37,[56,61,65,68]]],
      f(s,bar,t,c,sd,first){if(first){I.kick(t,.120);I.bass(t,c[0],.046,sd*15);[0,1,2].forEach(i=>I.brass(t+.1,c[1][i]-12,.03,sd*13))}if(bar%2&&s>=5)I.kick(t,.02+s*.007)}},
    noon:{bpm:72,spb:8,cb:2,lv:1,ch:[[38,[57,62,66,69]],[31,[59,62,67,71]],[33,[57,61,64,69]],[38,[57,62,66,74]]],
      f(s,bar,t,c,sd,first){if(first){I.bass(t,c[0]+12,.029,sd*15);[0,1,2].forEach(i=>I.str(t,c[1][i],.018,sd*14))}I.mbox(t,c[1][[0,1,2,3,2,1,2,3][s]]+12,s===0?.034:.022)}},
    fire:{bpm:100,spb:8,cb:2,lv:1,ch:[[38,[50,57,62]],[36,[48,55,60]]],
      f(s,bar,t,c,sd,first){if(first){I.bass(t,c[0],.042,sd*15);I.brass(t,c[1][0],.035,sd*14);I.brass(t,c[1][1],.03,sd*14)}if([1,0,0,1,1,0,1,0][s])I.kick(t,s===0?.15:.09);I.hat(t,.007)}},
    memory:{bpm:60,spb:8,cb:2,lv:1,ch:[[33,[57,60,64,69]],[29,[57,60,65,69]]],
      f(s,bar,t,c){const i=[3,2,1,2,0,1,2,-1][s];if(i>=0)vox(t,hz(c[1][i]+12)*(1+rnd(-.004,.004)),1.4,.06,{osc:[['sine',0],['sine',9,2,.4]]})}},
    card:null};
  const seq={m:'',step:0,next:0,mi:0,mnext:0,full:false,songOn:false};
  function setMood(m,full){if(m===seq.m){seq.full=full;return}seq.m=m;seq.step=0;seq.next=now()+.45;seq.mi=0;seq.mnext=now()+2.6;seq.full=full;const M=MOODS[m];musLv.gain.setTargetAtTime(M?M.lv:1,now(),.4)}
  function runSeq(t){const M=MOODS[seq.m];if(!M)return;const sd=60/M.bpm/2;if(seq.next<t)seq.next=t+.05;
    while(seq.next<t+.26){const bar=Math.floor(seq.step/M.spb),s=seq.step%M.spb,c=M.ch[Math.floor(bar/M.cb)%M.ch.length];try{M.f(s,bar,seq.next+rnd(0,.008),c,sd,s===0&&bar%M.cb===0)}catch(e){}seq.step++;seq.next+=sd}
    /* the melody keeps its own time over the loop */
    const ml=M.mel||(seq.m==='dark'&&seq.songOn?{base:74,inst:'mbox',v:.035,gap:8}:null);if(!ml)return;if(seq.mnext<t)seq.mnext=t+.1;
    while(seq.mnext<t+.26){const part=seq.full?MEL:MEL.slice(0,7),n=part[seq.mi%part.length],beat=60/M.bpm;I[ml.inst](seq.mnext,ml.base+n[0],ml.v,3);seq.mi++;seq.mnext+=n[1]*beat+(seq.mi%part.length===0?ml.gap*beat:seq.full&&seq.mi%part.length===7?2*beat:0)}}
  const EV={
    relay:t=>burst(t,white,'bandpass',rnd(1800,4200),8,.018,rnd(.03,.07)),
    crackle:t=>{burst(t,white,'highpass',rnd(1500,4000),1,rnd(.008,.03),rnd(.02,.07));if(Math.random()<.2)burst(t+.02,brown,'lowpass',500,1,.08,.09)},
    dust:t=>burst(t,white,'highpass',4000,.7,.006,rnd(.02,.05)),
    drip:t=>{const f=rnd(900,1700);tone(t,f,.09,.05,'sine',mus,f*1.9)},
    twinkle:t=>tone(t,[2349,2794,3136,3520,4186][Math.floor(Math.random()*5)],1.6,rnd(.004,.011),'sine',mus),
    cricket:t=>{for(let i=0;i<3;i++)tone(t+i*.055,4300,.04,.012,'sine')},
    clack:t=>{burst(t,brown,'bandpass',300,2,.07,.16);burst(t,pink,'bandpass',900,2,.04,.04);burst(t+.11,brown,'bandpass',260,2,.07,.13)},
    keys:t=>{burst(t,white,'bandpass',rnd(1700,2600),5,.02,rnd(.03,.06));tone(t,rnd(150,190),.03,.02,'sine')},
    babble:t=>{const v=[[700,1150],[420,2000],[320,900],[520,1500],[600,1000]][Math.floor(Math.random()*5)],d=rnd(.08,.17),o=ac.createOscillator(),e=gain(0,mus),tn=filt('bandpass',1500,.7,e);o.type='sawtooth';const f0=rnd(102,138);o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*rnd(.9,1.08),t+d);v.forEach((ff,k)=>{const b=filt('bandpass',ff,5,gain(k?.6:1,tn));o.connect(b)});e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(.05,t+.02);e.gain.exponentialRampToValueAtTime(.0001,t+d+.04);o.start(t);o.stop(t+d+.1)}
  };
  const PER={tick:{int:1,fn:(t,n)=>{burst(t,white,'bandpass',n%2?2500:2100,9,.014,.09);tone(t,n%2?880:740,.02,.02,'square')}},beep:{int:1,fn:t=>tone(t,1760,.09,.028,'square')},pulse:{int:1.9,fn:t=>{tone(t,46,.5,.13,'sine',mus,34)}}};
  function tick(){if(!ac||ac.state!=='running')return;const t=now();for(const k in rate){let p=rate[k]*.11;while(p>0&&Math.random()<p){EV[k](t+Math.random()*.11);p-=1}}
    runSeq(t);for(const k in per){const P=per[k];if(!P.on)continue;if(P.next<t)P.next=t+.05;while(P.next<t+.15){PER[k].fn(P.next,P.n=(P.n||0)+1);P.next+=PER[k].int}}}
  /* what each place sounds like: [room tone cutoff, room gain, hum, reverb, music] */
  const R={kitchen:[420,.05,.035,'small','warm'],home:[420,.045,.04,'small','home'],bakery:[380,.05,.02,'small','home'],floor:[400,.04,.035,'small','home'],bedroom:[240,.035,.045,'small','cold'],frames:[400,.04,.04,'small','cold'],tin:[380,.035,.01,'small','warm'],
    booth:[300,.03,.042,'dead','cold'],street:[300,.02,.055,'open','cold'],city:[200,.03,.045,'open','cold'],corridor:[600,.03,.06,'hall','cold'],school:[320,.02,.05,'open','cold'],clinic:[700,.03,.06,'hall','cold'],tram:[300,.03,.035,'small','cold'],depot:[700,.05,.035,'hall','cold'],doors:[560,.03,.05,'hall','cold'],
    envelope:[360,.025,.03,'small','cold'],paper:[360,.025,.03,'small','cold'],rename:[360,.02,.025,'small','cold'],pupil:[300,.02,.06,'dead','cold'],black:[300,.015,.02,'dead','cold'],
    vault:[260,.05,0,'vault','vault'],screen:[240,.03,0,'vault','aegis'],sliver:[260,.03,0,'vault','aegis'],book:[260,.035,0,'vault','vault'],
    interro:[260,.04,.05,'hall','coldest'],cell:[240,.045,.055,'hall','coldest'],photo:[190,.02,.035,'hall','coldest'],checkpoint:[260,.02,.04,'open','coldest'],hub:[240,.04,.045,'vault','coldest'],
    furnace:[300,.03,0,'small','fire'],archive:[500,.035,.05,'vault','cold'],platform:[260,.03,.05,'open','cold'],feet:[260,.03,0,'open','dark'],clasp:[260,.03,0,'open','dark'],diary:[300,.035,.035,'small','memory'],card:[200,.008,0,'vault','card'],
    eye:[200,.012,0,'vault','plate'],sea:[300,.01,0,'open','plate'],madman:[500,.015,0,'open','noon'],monster:[160,.02,0,'vault','omen'],abyss:[140,.02,0,'vault','omen'],lastmen:[300,.012,0,'vault','plate'],demon:[180,.02,0,'vault','omen'],noon:[500,.012,0,'open','noon'],mask:[260,.012,0,'vault','plate'],sky:[220,.015,0,'open','plate'],scripture:[300,.02,0,'small','warm']};
  function scene(b,S,first){if(!ac)return;const sp=' '+S.spec+' ',x=b.x||{},has=k=>sp.indexOf(' '+k+' ')>=0||sp.indexOf(' '+k+'=')>=0,fx={};S.fx.forEach(f=>fx[f.t]=1);const set=S.set,r=R[set]||R.card,T=1;
    const off=sp.indexOf(' s=off ')>=0||has('dark'),burning=fx.embers||set==='furnace',plateSet=!!{eye:1,sea:1,madman:1,monster:1,abyss:1,lastmen:1,demon:1,noon:1,mask:1,sky:1,scripture:1}[set];
    let hum=off?0:r[2],m=x.mood||r[4];if(m==='lattice')m='cold';if(off&&(set==='platform'||set==='city'||set==='street'))m='dark';if(has('burn')||has('smoke')||has('flash'))m='fire';if(set==='kitchen'&&off)m='cold';
    if(set==='eye'&&has('lat'))hum=.03;if(set==='sky'&&has('eye'))hum=.04;if(set==='hub'&&(has('after')||has('flash')))hum=0;
    setL('hum',hum,off?.12:T);L.roomF.frequency.setTargetAtTime(r[0]*3.2,now(),T);setL('room',r[1]*1.5,T);
    setL('wind',{street:.07,city:.08,school:.05,checkpoint:.1,platform:off?.15:.055,feet:.14,clasp:.12,abyss:.12,sky:.08,noon:.04,madman:.04,doors:has('snow')?.1:0,demon:.06}[set]||0,T);
    setL('hiss',{booth:.02,screen:.006,black:has('scan')?.012:0}[set]||0,T);
    setL('sea',set==='sea'?.2:0,1.2);
    setL('crowd',set==='platform'&&!off&&!has('crowd=0')?.09:set==='clinic'&&has('full')?.07:set==='depot'?.05:set==='tram'?.05:set==='bakery'?.035:set==='madman'?.07:set==='lastmen'?.025:0,T);
    setL('rumble',{tram:.13,city:.03,hub:.05,monster:.045,platform:off?0:.02}[set]||0,T);
    setL('fire',burning?(set==='furnace'||has('burn')?.2:.11):set==='bakery'?.09:set==='scripture'?.02:0,T);
    setL('buzz',{clinic:.012,interro:.008,cell:.006,booth:.004,corridor:.006,doors:.006}[set]||0,T);
    setL('fans',{vault:.11,hub:has('after')?.02:.11,screen:.045,sliver:.045,book:.055,booth:.03,archive:.04}[set]||0,T);
    setL('kettle',fx.steam&&set==='kitchen'?.04:0,.6);
    setL('sub',{monster:.045,abyss:.045,demon:.035,archive:has('burn')?.06:0}[set]||0,1.5);
    rate.relay={vault:3.2,hub:has('after')?.3:3,screen:.7,booth:1.6,sliver:.5,book:.6}[set]||0;
    rate.crackle=burning?(set==='furnace'||has('burn')?9:5):set==='bakery'?3:set==='scripture'?1.2:0;
    rate.dust=plateSet?1.6:set==='book'?.8:0;rate.drip=fx.drip?2.4:set==='cell'?.22:0;rate.twinkle=fx.stars?.9:set==='sky'&&has('stars')?.6:0;rate.cricket=set==='demon'&&has('m=spider')?1.4:0;rate.clack=set==='tram'?.9:0;
    rate.keys=sp.indexOf(':type')>=0?3.2:(set==='home'&&!has('term=0')&&has('A'))?2.2:set==='bakery'?1.2:(set==='booth'&&has('S'))?.9:0;rate.babble=(set==='city'&&has('screens')&&!off)||(set==='black'&&has('white'))?4.2:(set==='street'&&x.poster&&!off)?1.6:0;
    per.tick=per.tick||{next:0};per.tick.on=set==='interro'||(set==='bedroom'&&!off)||(set==='platform'&&has('clock')&&off);per.beep=per.beep||{next:0};per.beep.on=set==='hub'&&has('dev');per.pulse=per.pulse||{next:0};per.pulse.on=set==='eye'||set==='pupil';
    for(const k in revs)revs[k].gain.setTargetAtTime(k===r[3]?.5:0,now(),.5);
    if(first&&x.song==='sing')seq.songOn=true;if(set==='platform'&&!off)seq.songOn=false;
    setMood(set==='card'?'card':m,b.ch===9);
    /* things that happen once when a shot arrives */
    const P=prev||{set:'',spec:'',x:{}},newSet=P.set!==set,ps=' '+P.spec+' ',had=k=>ps.indexOf(' '+k+' ')>=0||ps.indexOf(' '+k+'=')>=0,fire=n=>{try{SFX[n]()}catch(e){}};
    if(first&&x.sfx&&x.sfx!=='knock')fire(x.sfx);if(first&&x.song)song(x.song);
    if(P.set===set&&{platform:1,city:1,street:1}[set]){const was=ps.indexOf(' s=off ')>=0||had('dark');if(off&&!was)fire('off');else if(!off&&was)fire('on')}
    if(fx.knock)fire('knock');if(fx.flash&&!(first&&x.sfx==='boom'))fire('boom');
    if(newSet){if({paper:1,envelope:1,rename:1,photo:1,mask:1}[set])fire('rustle');else if(set==='book')fire('page');else if(set==='sliver')fire('chime');else if(set==='card')fire('deep');else if(set==='depot')fire('trambell');else if(set==='school'&&!has('burn'))fire('schoolbell');else if(set==='corridor'&&!has('open'))fire('steps');else if(set==='doors')fire('steps')}
    else if(set==='paper'&&(x.title!==P.x.title||x.stack!==P.x.stack))fire('rustle');
    if(x.stamp&&(newSet||x.stamp!==P.x.stamp))fire('stamp');
    if(has('open')&&(newSet||!had('open'))&&{kitchen:1,corridor:1}[set])fire('latch');if(set==='cell'&&has('open')&&(newSet||!had('open'))&&lastSet!=='cell')fire('clank');
    if(set==='screen'&&(has('m=score')||has('m=fake'))&&(newSet||!(had('m=score')||had('m=fake'))))fire('chime');
    if(set==='black'&&has('scan')&&(newSet||x.n!==P.x.n))fire('type');if(set==='booth'&&has('scr=cough')&&!had('scr=cough')){fire('type');fire('blip')}
    if(set==='city'&&has('screens')&&!(P.set==='city'&&had('screens')))fire('static');
    if(set==='checkpoint'&&has('after')&&!had('after'))fire('shot');
    if(set==='interro'&&has('c=cups')&&first)fire(P.set==='interro'&&had('c=cups')?'clink':'pour');
    if(set==='diary'&&newSet)fire('pen');if(set==='diary'&&has('m=back')&&!had('m=back'))fire('musicbox');
    if(set==='feet'&&newSet&&!has('on'))fire('steps');
    lastSet=set;prev={set,spec:S.spec,x}}
  function meter(){if(!an)return null;const d=new Float32Array(an.fftSize);an.getFloatTimeDomainData(d);let p=0,s=0;for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>p)p=v;s+=v*v}return{peak:+p.toFixed(4),rms:+Math.sqrt(s/d.length).toFixed(4)}}
  return{start,scene,song,sfx:n=>{if(ac&&SFX[n])SFX[n]()},set:on=>{isOn=!!on;if(ac){master.gain.cancelScheduledValues(now());master.gain.setTargetAtTime(on?vol:0,now(),.1)}},resume:unlock,unlock,state,meter,dbg:()=>({musLv,L,fxb,mus}),ctx:()=>ac,out:()=>comp}})();
