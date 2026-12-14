/* ---------- inserts: papers, objects, hands ---------- */
function surface(P,kind){if(kind==='dark'){P.amb=1;P.grad(-300,-200,2200,1300,[215,14,8],[215,12,13],{bs:30,unlit:1})}
  else if(kind==='cold'){P.amb=.5;P.sh=[214,.6];P.light(800,300,950,.7,200,.3);P.grad(-300,-200,2200,1300,[212,8,34],[212,8,30],{bs:30,dir:0})}
  else if(kind==='stone'){P.amb=.46;P.sh=[214,.6];P.light(800,250,950,.6,150,.3);P.grad(-300,-200,2200,1300,[210,7,30],[210,7,24],{bs:30,dir:.3,sp:1.5})}
  else{P.amb=.46;P.sh=[20,.3];P.light(800,330,980,.8,38,.5);P.grad(-300,-200,2200,1300,[26,24,24],[24,22,28],{bs:30,dir:0});for(let i=0;i<5;i++)P.line(-300,60+i*210+P.J(20),1900,70+i*210+P.J(20),{a:.3,w:2,p:1})}}
function seal(P,x,y,s){P.ell(x,y,30*s,30*s,[150,20,30],{flat:1,out:.7,unlit:1});P.ell(x,y,17*s,10*s,[44,20,84],{flat:1,unlit:1});P.ell(x,y,6*s,6*s,[142,70,40],{flat:1,unlit:1})}
function tilt(P,a,cx,cy){P.c.translate(cx||800,cy||450);P.c.rotate(a);P.c.translate(-(cx||800),-(cy||450))}
/* any document: a Forecast, a file, an order, a correction */
SETS.paper={cams:{w:[800,450,1],in:[800,420,1.45],top:[800,230,2],mid:[800,470,1.9],low:[800,660,1.9],corner:[1120,790,3.2],note:[640,150,2.6]},
  paint(P,o){surface(P,o.bg);const L=o.lines||[],z=+o.z||30,hl=o.hl==null?-1:+o.hl,pc=o.grey?[210,5,70]:[44,22,86];
    if(o.stack){for(let i=+o.stack;i>0;i--)P.blob([[400+i*9,70+i*7],[1200+i*9,66+i*7],[1204+i*9,868+i*7],[404+i*9,872+i*7]],[44,18,78-i],{bs:22,out:.4})}
    tilt(P,o.tilt==null?-.018:+o.tilt);P.blob([[410,58],[1190,58],[1190,862],[410,862]],[30,20,10],{flat:1,a:.3,wob:6});P.blob([[400,50],[1200,50],[1200,860],[400,860]],pc,{bs:24,out:.5,v:2.5,hv:2,n:1.6,max:900});
    if(o.water)P.ell(1040,720,70,70,[44,26,80],{flat:1,a:.45,out:.25});
    if(o.head!=='0'){seal(P,480,130,1);P.text('THE CONCORDANCE',530,122,20,{ls:3});P.text(o.title||'FORECAST',530,160,o.tz||40,{f:FONT.cut,wt:700,c:[220,20,14]});P.line(460,196,1140,196,{a:.6,w:2})}
    let y=o.head==='0'?140:262;L.forEach((l,i)=>{const a=hl<0||hl===i?.92:.26;if(hl===i)P.rect(452,y-z*.9,696,z*1.3,[44,70,70],{flat:1,a:.4,unlit:1});
      if(l[0]==='~')P.text(l.slice(1),470,y,z*1.35,{f:FONT.hand,c:[220,30,26],a,rot:-.01});else if(l[0]==='#')P.text(l.slice(1),470,y,z*1.1,{wt:700,a});else if(l[0]==='=')P.rect(470,y-z*.55,560-((i*83)%200),z*.4,[220,10,40],{flat:1,a:.35});else P.text(l,470,y,z,{a});y+=z*1.5});
    if(o.stamp)P.act((P,t)=>{if(t<.72)return;const k=1+1.1*Math.max(0,1-(t-.72)/.13),c=P.c;c.save();c.translate(960,700);c.rotate(-.2);c.scale(k,k);P.ink([[-150,-46],[150,-46],[150,46],[-150,46]],{closed:1,c:[6,70,44],w:5,a:.78});P.text(o.stamp,0,16,44,{al:'center',wt:700,c:[6,70,44],a:.8,ls:2});c.restore()});
    if(o.small)P.text(o.small,470,820,21,{a:.85,c:[220,20,24]});if(o.small&&o.ring){P.ink([[452,800],[700,794],[720,816],[690,832],[460,830]],{closed:1,sm:1,c:[8,65,50],w:3,a:.85})}
    if(o.clip){P.blob([[470,20],[980,8],[984,96],[474,108]],[48,30,84],{bs:10,out:.6});P.text(o.clip,490,62,40,{f:FONT.hand,c:[222,36,22],rot:-.025});if(o.clip2)P.text(o.clip2,490,98,40,{f:FONT.hand,c:[222,36,22],rot:-.025});P.rect(700,4,22,50,[210,6,60],{flat:1,out:.8})}
    if(o.hand){hand(P,330,720,120,-.35,{cuff:[208,9,30]});if(o.hand==='2')hand(P,1270,720,120,Math.PI+.35,{cuff:[208,9,30],flip:1})}},
  fin:o=>({grade:o.bg==='cold'?[205,30,46]:[36,40,44],ga:.2})};
/* an open book: the originals, margins grey with pencil */
SETS.book={cams:{w:[800,455,1],in:[800,450,1.3],right:[1120,450,1.7],left:[480,450,1.7]},
  paint(P,o){surface(P,o.bg||'vault');if(o.bg!=='dark'){P.amb=.5;P.L=[];P.light(800,330,980,.8,38,.5)}tilt(P,o.tilt==null?.012:+o.tilt);
    P.blob([[118,96],[1482,96],[1492,846],[108,846]],[28,30,22],{bs:20,out:.7});const pg=[44,30,82];P.blob([[140,90],[790,84],[800,828],[150,834]],pg,{bs:24,out:.5,v:2.5,hv:2,n:1.5,max:800});P.blob([[800,84],[1460,90],[1450,834],[800,828]],pg,{bs:24,out:.5,v:2.5,hv:2,n:1.5,max:800});
    const g=P.c.createLinearGradient(740,0,860,0);g.addColorStop(0,'rgba(40,25,10,0)');g.addColorStop(.5,'rgba(40,25,10,.4)');g.addColorStop(1,'rgba(40,25,10,0)');P.c.fillStyle=g;P.c.fillRect(740,84,120,750);
    if(o.title)P.text(o.title,470,150,19,{f:FONT.cut,al:'center',c:[30,30,24],ls:3,a:.7});const bars=(x,y0,y1)=>{for(let y=y0;y<y1;y+=30)P.rect(x,y,500-((y*7)%90),9,[30,20,40],{flat:1,a:.2})};
    bars(210,190,800);const z=+o.z||40,t=o.text||'';P.c.font='400 '+z+'px '+FONT.book;const lh=z*1.34,n=Math.ceil(P.c.measureText(t).width/500)+1+(t.match(/\n/g)||[]).length,y0=Math.max(170,455-n*lh/2);
    if(y0>230)bars(870,150,y0-40);const y1=P.para(t,870,y0,z,520,{f:FONT.book,c:[28,30,12],a:.95});if(y1<760)bars(870,y1+10,800);
    P.ink([[846,y0-z*.7],[842,(y0+y1)/2],[848,y1-z*.9]],{sm:1,c:[220,8,36],w:3,a:.7});P.ink([[820,y0],[832,y0+10],[822,y0+22],[834,y0+30]],{sm:1,c:[220,8,36],w:1.6,a:.6});if(o.pencil)P.text(o.pencil,180,790,30,{f:FONT.hand,c:[220,8,34],a:.75,rot:-.04});
    if(o.thumb){hand(P,150,930,110,-1.3,{curl:.2});hand(P,1450,930,110,-1.85,{curl:.2,flip:1})}},
  fin:()=>({grade:[36,44,46],ga:.22})};
/* the grey envelope */
SETS.envelope={cams:{w:[800,450,1],in:[800,450,1.5],seal:[800,470,2.6]},
  paint(P,o){if(o.step){P.amb=.75;P.sh=[212,.4];P.light(800,200,1000,.35,44,.4);P.grad(-300,-200,2200,820,[30,14,30],[30,14,36],{bs:28,dir:1.5});P.rect(-300,560,2200,600,[210,6,44],{bs:26,dir:0});P.line(-300,560,1900,560,{a:.5,w:3})}else surface(P,o.bg);
    tilt(P,o.tilt==null?.04:+o.tilt);const E=[210,6,o.dark?40:58];if(o.open)P.blob([[470,150],[1130,150],[1130,520],[470,520]],[44,22,88],{bs:22,out:.5});
    P.blob([[400,270],[1200,270],[1200,740],[400,740]],E,{bs:24,out:.6,v:3});P.ink([[400,270],[800,o.open?120:520],[1200,270]],{w:3,a:.55});P.ink([[400,740],[690,500]],{w:2,a:.35});P.ink([[1200,740],[910,500]],{w:2,a:.35});
    if(!o.open){seal(P,800,516,1.3)}P.text('FORECAST',800,662,46,{f:FONT.cut,al:'center',wt:700,c:[220,16,18],ls:8});if(o.name)P.text(o.name,800,706,20,{al:'center',a:.7});
    if(o.hands){P.c.setTransform(P.k*P.z,0,0,P.k*P.z,P.cv.width/2-P.cx*P.k*P.z,P.cv.height/2-P.cy*P.k*P.z);P.act((P,t)=>{const u=ease((t-.3)/1.6),w=ease((t-1.6)/1.6);hand(P,250-lerp(170,0,u),560,150,-.1,{cuff:[224,24,15],c:[22,20,66],curl:.15});hand(P,1370+lerp(330,0,w),600+lerp(40,0,w),118,Math.PI+.12,{cuff:[206,10,42],c:[26,32,68],flip:1,curl:lerp(.02,.2,w)})})}},
  fin:()=>({grade:[40,30,50],ga:.2})};
/* people framed theirs */
SETS.frames={cams:{w:[800,450,1],in:[800,430,1.6],one:[800,420,2.6]},
  paint(P,o){P.amb=.5;P.sh=[212,.5];P.light(800,380,800,.6,38,.5);room(P,[30,14,36],[26,14,22],780);const F=[[250,250,180,240],[470,200,150,200],[670,220,260,340],[980,210,170,230],[1190,260,160,210]];
    F.forEach((f,i)=>{if(o.empty){P.rect(f[0],f[1],f[2],f[3],[30,14,43],{bs:14,a:.8});P.ell(f[0]+f[2]/2,f[1]-8,4,4,[30,10,12],{flat:1});return}P.rect(f[0],f[1],f[2],f[3],i===2?[36,50,40]:[28,24,22],{bs:8,out:.7});P.rect(f[0]+14,f[1]+14,f[2]-28,f[3]-28,[44,20,86],{bs:8,out:.4});seal(P,f[0]+f[2]/2,f[1]+44,.5);for(let k=0;k<(f[3]-100)/20;k++)P.line(f[0]+28,f[1]+80+k*20,f[0]+f[2]-28-((k*31)%40),f[1]+80+k*20,{a:.35,w:1.2,p:1})});
    if(!o.empty)P.text('FORECAST',800,318,20,{f:FONT.cut,al:'center',wt:700,ls:3});wallLamp(P,800,120);P.rect(520,700,560,20,[26,18,26],{bs:8,out:.6});P.rect(700,640,200,62,[205,16,36],{bs:8,out:.5})},
  fin:()=>({grade:[36,36,44],ga:.2})};
/* translated, word by word */
SETS.rename={cams:{w:[800,450,1],in:[800,450,1.3]},
  paint(P,o){surface(P,'dark');tilt(P,-.012);P.blob([[250,70],[1350,70],[1350,830],[250,830]],[44,22,85],{bs:26,out:.5,v:2.5,hv:2,n:1.5,max:900});P.text('LEXICON OF THE CONCORDANCE',800,140,22,{f:FONT.cut,al:'center',ls:5,a:.7});P.line(380,166,1220,166,{a:.5,w:1.6});
    const pairs=o.list||[[o.a||'love',o.b||'']],n=pairs.length,cur=o.cur==null?n-1:+o.cur;
    pairs.forEach((p,i)=>{const y=n===1?450:250+i*(540/Math.max(n,2)),z=n===1?110:54,a=o.fade?.12+.1*i/n:i===cur||n===1?.95:.45;P.text(p[0],n===1?800:560,y,z,{f:FONT.book,it:1,al:'center',c:[28,30,14],a});const w=z*.3*p[0].length;
      const live=!o.fade&&(n===1||i===cur),cx0=n===1?800:560;if(p[1]!==null){if(live)P.act((P,t)=>{const u=ease((t-.6)/.7);if(u>0)P.ink([[cx0-w,y-z*.26],[cx0-w+2*w*u,y-z*.26-z*.06*u]],{c:[6,70,44],w:n===1?9:5,a:a*.9,wob:.4})});else P.ink([[cx0-w,y-z*.26],[cx0+w,y-z*.32]],{c:[6,70,44],w:n===1?9:5,a:a*.9})}
      if(p[1]){const stampIt=(P,t)=>{if(t<1.5)return;const kk=1+.9*Math.max(0,1-(t-1.5)/.13);const bx=n===1?800:1040,by=n===1?640:y-z*.25;P.c.save();P.c.translate(bx,by);P.c.rotate(-.04+i*.02);P.c.scale(kk,kk);const bw=z*.36*p[1].length+40;P.ink([[-bw,-z*.5],[bw,-z*.5],[bw,z*.42],[-bw,z*.42]],{closed:1,c:[220,30,20],w:n===1?5:3,a});P.text(p[1].toUpperCase(),0,z*.2,z*.62,{al:'center',wt:700,c:[220,30,18],a,ls:3});P.c.restore();};if(live)P.act(stampIt);else stampIt(P,1e3);if(n>1)P.line(700,y-z*.25,880,y-z*.25,{a:a*.5,w:2})}});
    if(o.fade)P.text(o.fade===true?'':o.fade,800,470,40,{f:FONT.book,it:1,al:'center',a:.5})},
  fin:()=>({grade:[40,30,46],ga:.18})};
/* the photograph in the file */
SETS.photo={cams:{w:[800,450,1],in:[770,440,1.5],girl:[900,520,3],man:[715,340,3]},
  paint(P,o){surface(P,'cold');P.blob([[180,120],[1420,100],[1440,840],[200,860]],[36,30,50],{bs:26,out:.6});P.blob([[1060,150],[1400,140],[1410,800],[1070,810]],[44,16,84],{bs:20,out:.4});for(let i=0;i<12;i++)P.line(1100,220+i*44,1370-((i*47)%90),218+i*44,{a:.3,w:1.4,p:1});P.text('DORE, ANSEL',1100,190,22,{wt:700});
    tilt(P,o.turn?.07:-.03,760,460);P.blob([[500,170],[1030,170],[1030,770],[500,770]],[44,14,92],{bs:20,out:.6,v:2});P.c.save();P.c.beginPath();P.c.rect(528,198,474,500);P.c.clip();const amb=P.amb,L=P.L;P.amb=.95;P.L=[];P.grad(528,198,474,500,[40,24,62],[36,22,46],{bs:16});
    fig(P,'dore',715,1050,800,'stand',{v:'f',e:'smile',nolat:1});fig(P,'child',900,1010,560,'stand',{v:'f',e:'smile',nolat:1});P.c.restore();P.amb=amb;P.L=L;P.ink([[528,198],[1002,198],[1002,698],[528,698]],{closed:1,w:2,a:.5});P.rect(700,150,120,40,[44,30,76],{flat:1,a:.6})},
  fin:()=>({grade:[30,36,50],ga:.26})};
/* the memory sliver, the size of a thumbnail */
function chip(P,x,y,s,rot){P.c.save();P.c.translate(x,y);P.c.rotate(rot||0);P.rect(-50*s,-34*s,100*s,68*s,[36,50,48],{bs:8*s,out:.8,unlit:1});P.rect(-40*s,-24*s,80*s,20*s,[34,40,30],{flat:1,unlit:1});for(let i=0;i<5;i++)P.rect(-38*s+i*17*s,8*s,9*s,18*s,[44,70,64],{flat:1,unlit:1});P.c.restore();P.glow(x,y,150*s,[36,70,52],.28)}
SETS.sliver={cams:{w:[800,450,1],in:[800,450,1.6]},
  paint(P,o){const m=o.m||'one';
    if(m==='palm'){surface(P,'stone');P.amb=.5;P.act((P,t)=>{const cu=o.shut?lerp(.05,.92,ease((t-.9)/1.8)):.05;if(cu<.55){chip(P,720,520,.55,.2)}hand(P,760,520,330,.12,{c:[26,30,60],cuff:[208,9,34],curl:cu});if(cu<.3&&o.shut){chip(P,720,520,.55,.2)}if(o.give){const u=ease((t-.3)/1.3)-ease((t-2.6)/1.6);hand(P,1300+lerp(330,0,u),250-lerp(260,0,u),230,Math.PI-.5,{c:[24,34,52],cuff:[215,10,26],flip:1,curl:.3});if(u>.85||t>2.6)chip(P,720,520,.55,.2)}});if(!o.shut&&!o.give){chip(P,720,520,.55,.2)}P.addFx('blink',720,520,{r:60,c:'220,170,90'})}
    else if(m==='bench'){P.amb=.4;P.sh=[214,.6];P.light(800,700,800,.5,150,.3);P.grad(-300,-200,2200,1300,[214,10,14],[214,10,22],{bs:30});for(let i=0;i<5;i++)P.rect(-100,120+i*120,1800,96,[28,26,26],{bs:20,out:.6,dir:0});chip(P,800,410,.9,.1);P.rect(690,390,220,40,[44,20,78],{bs:8,a:.55,out:.4});P.rect(780,300,40,220,[44,20,78],{bs:8,a:.55,out:.4})}
    else if(m==='loaf'){surface(P);P.ell(520,520,330,180,[30,52,42],{bs:22,out:.6,pn:12});P.ell(1120,540,300,170,[30,52,40],{bs:22,out:.6,pn:12});P.blob([[700,380],[900,360],[960,660],[720,690]],[40,40,80],{sm:1,bs:14,out:.5});chip(P,820,520,.7,-.3);for(let i=0;i<3;i++)P.ink([[380+i*90,400],[420+i*90,470]],{w:8,a:.35,c:[30,40,24]})}
    else if(m==='hem'){P.amb=.6;P.light(800,400,900,.5,38,.5);P.grad(-300,-200,2200,1300,[190,26,40],[190,26,34],{bs:30,dir:1.4});P.rect(-300,560,2200,190,[190,24,32],{bs:22,out:.5,dir:0});for(let i=0;i<26;i++)P.line(60+i*60,580,88+i*60,596,{w:3,a:.7,c:[44,20,80]});P.ink([[690,610],[910,610],[910,720],[690,720]],{closed:1,w:2,a:.4});chip(P,800,664,.7,0);P.rect(-300,750,2200,400,[26,20,26],{bs:24,dir:0})}
    else if(m==='heap'){surface(P,'cold');P.rect(250,300,1100,420,[214,8,40],{bs:22,out:.7});const r=RNG(3);for(let i=0;i<120;i++)chip(P,330+r()*940,360+r()*300,.3,r()*3)}
    else if(m==='two'){surface(P,'cold');chip(P,540,450,1.6,.03);chip(P,1060,450,1.6,-.02);P.text('?',800,480,90,{f:FONT.book,al:'center',c:[40,10,80],a:.6});if(o.eye)eyeLight(P,1060,450,.7)}
    else{surface(P,o.bg||'cold');if(o.cups){cup(P,330,560,3.2,0);cup(P,1270,560,3.2,0)}chip(P,800,500,o.cups?.5:1.5,.08);if(o.finger)hand(P,1180,330,200,Math.PI-.6,{c:[20,20,70],cuff:[224,24,15],flip:1,curl:.4})}},
  fin:()=>({grade:[36,40,44],ga:.2})};
/* chapter cards and titles */
SETS.card={paint(P,o){P.amb=1;P.shot({w:[800,450,1]},'w');P.grad(-300,-200,2200,1300,[170,22,7],[165,18,11],{bs:36,dir:.4,sp:1.5,unlit:1,v:2});
    if(o.main){eyeLight(P,800,250,2.4);P.ink([[560,250],[680,196],[800,180],[920,196],[1040,250],[920,304],[800,320],[680,304]],{closed:1,sm:1,c:[40,26,70],w:3,a:.75});P.text('THE EYE',800,470,96,{f:FONT.cut,al:'center',c:[42,26,86],ls:16,wt:500});P.text('CANNOT SEE ITSELF',800,580,62,{f:FONT.cut,al:'center',c:[42,26,86],ls:12,wt:500});P.line(520,630,1080,630,{c:[36,48,50],w:2,a:.8});P.text(o.sub||'a painted film in nine chapters',800,690,32,{f:FONT.book,it:1,al:'center',c:[40,16,70]})}
    else if(o.lines){(o.lines).forEach((l,i)=>P.text(l.replace(/^[#~]/,''),800,(o.y||300)+i*(o.lh||56),o.z||30,{f:l[0]==='#'?FONT.cut:FONT.book,al:'center',c:[42,20,l[0]==='#'?70:84],it:l[0]==='~',ls:l[0]==='#'?4:0,a:.92}));eyeLight(P,800,150,1.4,o.off?0:1)}
    else{P.text(o.n||'I',800,430,210,{f:FONT.cut,al:'center',c:[36,46,52],wt:500});P.line(640,490,960,490,{c:[36,48,50],w:2,a:.8});P.text(o.title||'',800,580,58,{f:FONT.book,it:1,al:'center',c:[42,22,86]});eyeLight(P,800,150,1.6,o.off?0:1)}},
  fin:()=>({vig:.7})};
/* words on a dark or a white screen */
SETS.black={paint(P,o){P.amb=1;P.shot({w:[800,450,1],in:[800,450,1.2]},o.c);const wh=o.white;P.grad(-300,-200,2200,1300,wh?[200,10,90]:[215,16,6],wh?[200,10,84]:[215,14,10],{bs:36,unlit:1});
    const L=o.lines||[],n=o.n==null?L.length:+o.n,z=+o.z||40,lh=z*(o.lh||1.9),y0=450-(L.length-1)*lh/2+z*.3,f=FONT[o.f||'doc'];
    L.forEach((l,i)=>{if(i>=n)return;const tx=(P,s,al)=>P.text(s,o.al==='left'?200:800,y0+i*lh,z,{f,al:o.al==='left'?'left':'center',c:wh?[220,20,10]:(o.col||[200,10,94]),a:al,it:o.it});if(i===n-1&&!o.all&&P.anim&&l.length>3)P.act((P,t)=>{const k=Math.floor(clamp((t-.5)*26,0,l.length));if(k>0)tx(P,o.al==='left'?l.slice(0,k):l.slice(0,k)+(k<l.length?'':''),1)});else tx(P,l,i===n-1||o.all?1:.5)});if(o.eye)eyeLight(P,800,110,1.4,o.eye==='off'?0:1);if(o.scan)P.addFx('scan',0,0,{})},
  fin:o=>({vig:o.white?.25:.6})};
/* stockings on cold concrete */
SETS.feet={cams:{w:[800,470,1],in:[760,560,1.5]},
  paint(P,o){P.amb=o.on?.5:.36;P.sh=[218,.6];if(o.on)P.light(800,200,900,.5,148,.35);else P.light(800,-200,1300,.5,215,.5);P.grad(-300,-200,2200,1300,[212,8,30],[212,8,22],{bs:30,dir:0});for(let i=0;i<4;i++)P.line(-300,300+i*190,1900,290+i*190,{a:.25,w:2,p:1});P.rect(-300,820,2200,20,[48,50,46],{bs:8,dir:0,a:.7});
    P.blob([[520,-200],[1060,-200],[1040,260],[540,260]],[206,10,34],{bs:22,out:.6,dir:1.5});
    [[650,1],[900,-1]].forEach(a=>{const x=a[0];P.blob([[x-64,230],[x+64,230],[x+40,560],[x-40,560]],o.on?[215,10,24]:[215,8,46],{sm:0,bs:14,out:.5,dir:1.5});if(o.on){P.blob([[x-70,560],[x+70,560],[x+90,680],[x+60,720],[x-80,720],[x-90,660]],[220,12,9],{sm:1,bs:12,out:.7})}else{P.blob([[x-42,552],[x+42,552],[x+70,690],[x+50,742],[x-56,742],[x-74,684]],[215,8,46],{sm:1,bs:10,out:.55});P.ink([[x-52,700],[x,690],[x+52,702]],{sm:1,w:2,a:.35});for(let i=0;i<4;i++)P.ink([[x-40+i*26,722],[x-38+i*26,742]],{w:2,a:.4})}});
    if(!o.on)P.act((P,t)=>{const u=ease((t-.5)/1.5),dx=lerp(-330,0,u),c=P.c;c.save();c.globalAlpha=clamp((t-.3)/.5,0,1);P.blob([[1150+dx,640],[1290+dx,630],[1330+dx,700],[1300+dx,740],[1160+dx,740]],[220,12,9],{sm:1,bs:12,out:.7});P.blob([[1210+dx*.8,560],[1340+dx*.8,556],[1376+dx*.8,620],[1350+dx*.8,660],[1220+dx*.8,656]],[220,12,10],{sm:1,bs:12,out:.7});c.restore()})},
  fin:o=>({grade:o.on?[160,34,38]:[222,50,36],ga:.24})};
/* the width of your pupils */
SETS.pupil={cams:{w:[800,450,1],in:[800,450,1.6]},
  paint(P,o){P.amb=.6;P.light(600,300,900,.5,150,.4);const sk=o.skin||[24,30,58];P.grad(-300,-200,2200,1300,sk,[sk[0],sk[1],sk[2]*.8],{bs:30,dir:.2,sp:1});
    P.blob([[180,450],[480,250],[800,190],[1120,250],[1420,450],[1120,640],[800,700],[480,640]],[40,14,88],{sm:1,bs:18,out:.7});P.ell(800,450,236,236,o.iris||[30,40,34],{bs:14,out:.7,pn:14});for(let i=0;i<40;i++){const a=i/40*TAU;P.line(800+Math.cos(a)*100,450+Math.sin(a)*100,800+Math.cos(a)*228,450+Math.sin(a)*228,{a:.3,w:2,p:1,c:[30,50,18]})}
    const pr=o.wide?140:90;P.ell(800,450,pr,pr,[220,30,5],{flat:1,pn:14});if(!o.dark){P.ell(740,390,26,26,[142,70,60],{flat:1,unlit:1,a:.9});P.glow(740,390,120,[140,80,55],.5)}
    P.blob([[160,440],[480,230],[800,170],[1120,230],[1440,440],[1120,290],[800,240],[480,290]],[sk[0],sk[1],sk[2]*.7],{sm:1,bs:16,out:.6});for(let i=0;i<9;i++)P.line(440+i*90,250-Math.sin(i/8*Math.PI)*70,420+i*95,190-Math.sin(i/8*Math.PI)*90,{w:4,a:.6});
    if(o.measure){P.line(800-pr,450,800+pr,450,{c:[142,70,56],w:2.4,a:.95});P.line(800-pr,420,800-pr,480,{c:[142,70,56],w:2.4,a:.95});P.line(800+pr,420,800+pr,480,{c:[142,70,56],w:2.4,a:.95});P.text((pr/28).toFixed(1)+' mm',800,410,30,{al:'center',c:[142,70,66]});P.ell(800,450,290,290,[0,0,0],{flat:1,a:0});const p=[];for(let i=0;i<24;i++){const a=i/24*TAU;p.push([800+Math.cos(a)*292,450+Math.sin(a)*292])}P.ink(p,{closed:1,sm:1,c:[142,70,56],w:1.6,a:.6})}},
  fin:()=>({grade:[150,26,40],ga:.2})};
/* the collar unit, wrapped in foil, in a biscuit tin */
SETS.tin={cams:{w:[800,450,1],in:[800,470,1.5]},
  paint(P,o){surface(P);P.blob([[330,240],[1270,230],[1290,700],[310,710]],[205,26,32],{bs:24,out:.7});P.blob([[380,280],[1220,272],[1236,656],[364,664]],[205,22,16],{bs:22,out:.5});
    if(!o.empty){const r=RNG(8);P.blob([[560,360],[760,330],[1010,360],[1060,520],[900,610],[640,600],[540,490]],[210,6,70],{sm:1,bs:18,out:.6,v:9});for(let i=0;i<26;i++){const x=580+r()*440,y=360+r()*220;P.line(x,y,x+r()*90-45,y+r()*70-35,{a:.5,w:2,p:1,c:r()<.5?[210,6,92]:[215,10,30]})}eyeLight(P,800,470,1.6,.45)}
    if(o.lid)P.blob([[1180,120],[1560,160],[1540,400],[1160,360]],[205,26,40],{bs:20,out:.7});if(o.lid)P.text('BISCUITS',1360,270,36,{f:FONT.cut,al:'center',c:[44,30,80],rot:.1,wt:700})},
  fin:()=>({grade:[36,40,44],ga:.2})};
/* two hands */
SETS.clasp={cams:{w:[800,450,1],in:[800,450,1.4]},
  paint(P,o){const off=o.off!=='0';P.amb=off?.34:.46;P.sh=[218,.6];if(off)P.light(800,-200,1400,.6,215,.5);else P.light(800,200,900,.5,148,.35);P.grad(-300,-200,2200,1300,[212,10,22],[212,10,16],{bs:34});P.blob([[-300,-200],[420,-200],[380,1100],[-300,1100]],[206,10,32],{bs:26,out:.5,dir:1.5});P.blob([[1180,-200],[1900,-200],[1900,1100],[1220,1100]],[212,10,30],{bs:26,out:.5,dir:1.5});
    P.act((P,t)=>{const u=ease((t-.5)/2.4),d=lerp(250,0,u),cu=lerp(.15,.5,u);hand(P,640-d,470+d*.12,200,.08,{cuff:[206,10,36],c:[26,30,60],curl:cu});hand(P,960+d,470-d*.1,200,Math.PI-.08,{cuff:[212,10,34],c:[22,34,48],flip:1,curl:cu})})},
  fin:o=>({grade:[222,50,36],ga:.24})};
