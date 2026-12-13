/* ---------- more locations ---------- */
function spines(P,x,y,w,h,seed){const r=RNG(seed);let cx=x;while(cx<x+w-8){const bw=10+r()*14,bh=h*(.72+r()*.28),c=[[28,40,34],[8,45,30],[150,25,26],[40,30,60],[215,25,26],[30,20,20]][(r()*6)|0];if(r()<.1){cx+=bw*.6;continue}P.rect(cx,y-bh,bw,bh,c,{bs:5,out:.5,dir:1.5,sp:.3});if(r()<.5)P.line(cx+2,y-bh*.75,cx+bw-2,y-bh*.75,{a:.5,w:1.2,p:1,c:[44,50,70]});cx+=bw+1}}
function crate(P,x,y,w,h){P.rect(x-w/2,y-h,w,h,[32,22,26],{bs:9,out:.6,dir:0});P.line(x-w/2,y-h*.5,x+w/2,y-h*.5,{a:.4,w:1.6,p:1})}
function rack(P,x,y,w,h,seed,amber){const r=RNG(seed);P.rect(x,y,w,h,[212,10,17],{bs:14,out:.6,dir:1.5});for(let j=0;j<h/46-1;j++){P.rect(x+10,y+14+j*46,w-20,32,[212,10,12],{bs:8,out:.35});for(let i=0;i<(w-36)/16;i++)if(r()<.6)P.rect(x+18+i*16,y+24+j*46,7,5,r()<.75?[40,80,58]:[200,20,80],{flat:1,unlit:1,a:.9})}}
/* the relay vault: the one room no sensor points into */
SETS.vault={cams:{w:[800,455,1],all:[790,470,1.25],books:[1325,335,3],term:[395,540,3.1],lamp:[800,170,2.6],mt:[1105,430,1.7],ni:[450,460,1.7],racks:[140,380,1.9],shelf:[1325,335,1.9],floor:[800,690,1.8]},
  marks:{I:[300,772,430,1,'type'],N:[590,780,440,1,'sit'],T:[985,780,430,-1,'sit'],M:[1225,786,455,-1],C:[800,786,450,1],Mc:[1120,786,455,-1],Ts:[985,786,430,-1]},
  paint(P,o,place,figs,sits){o.nolat=true;P.amb=o.dim?.22:.32;P.sh=[212,.6];P.light(800,330,700,o.dim?.5:.95,36,.6);if(o.I)P.light(380,560,230,.55,34,.7);
    room(P,[208,7,30],[210,7,19],668,{top:[210,10,14]});
    for(let i=0;i<3;i++)P.rect(-100,52+i*26,1800,13,[200,10,24+i*4],{bs:8,out:.5,dir:0});
    rack(P,10,150,190,518,3);rack(P,1420,150,190,518,5);rack(P,470,230,230,438,7);rack(P,740,250,200,418,9);
    /* the two shelves behind the coolant racks */
    P.rect(1160,236,330,200,[30,14,14],{bs:10,out:.6});spines(P,1172,332,306,82,11);spines(P,1172,428,306,84,12);P.rect(1160,332,330,8,[30,14,24],{bs:5,out:.5});
    for(let i=0;i<5;i++){const x=1150+i*86;P.rect(x,120,12,548,[196,22,34],{bs:6,out:.5,dir:1.5,a:.9});P.ell(x+6,300+((i*67)%200),9,9,[196,26,44],{flat:1,out:.5})}
    P.ink([[60,700],[300,730],[520,705],[700,740],[900,712]],{sm:1,w:4,a:.6});P.ink([[1500,720],[1300,742],[1100,720]],{sm:1,w:4,a:.6});
    P.line(800,-260,800,140,{w:2.4,a:.85});P.blob([[764,172],[780,140],[820,140],[836,172]],[30,14,24],{bs:7,out:.6});P.ell(800,176,18,8,[44,80,82],{flat:1,unlit:1});P.glow(800,182,190,[38,80,58],o.dim?.3:.5);P.cone(800,172,400,1200,720,[38,70,56],o.dim?.07:.13);P.pool(800,772,470,74,[38,70,56],o.dim?.1:.18);P.text('RELAY VAULT 4 · NO SENSOR FACES IN',250,128,17,{a:.3,c:[44,10,70],ls:3});P.addFx('lamp',800,182,{r:160});
    ['I','N','T'].forEach(n=>{if(sits(n)){const m=SETS.vault.marks[n];crate(P,m[0]-m[3]*8,m[1],120,128)}});
    place('I','N','T','Ts','M','Mc','C');
    if(o.embers)P.addFx('embers',1225,520,{})},
  fin:o=>({grade:[30,40,36],ga:.2,vig:.6})};
/* SOVEREIGN // AEGIS: dark granite, bronze, letters cut like an inscription */
SETS.screen={paint(P,o){const B=[36,48,56],BD=[34,40,34],G=[215,8,13],m=o.m||'home';P.amb=1;P.shot({w:[800,450,1],in:[800,450,1.25]},o.c);
    P.grad(-200,-200,2000,1300,[218,10,15],[215,8,9],{bs:20,sp:1.5,v:3,hv:3});const r=RNG(5);for(let i=0;i<260;i++)P.ell(r()*1700-50,r()*1000-50,1+r()*2,1+r()*2,[215,6,22+r()*16],{flat:1,a:.5});
    P.ink([[60,50],[1540,50],[1540,850],[60,850]],{closed:1,c:BD,w:3,a:.9});P.ink([[74,64],[1526,64],[1526,836],[74,836]],{closed:1,c:BD,w:1.2,a:.6});
    const cut=(s,x,y,z,oo)=>P.text(s,x,y,z,Object.assign({f:FONT.cut,c:B,al:'center',cut:1,ls:z*.08,wt:500},oo||{})),sm=(s,x,y,z,oo)=>P.text(s,x,y,(z||20)*1.22,Object.assign({c:[38,30,74],al:'center',a:.9},oo||{}));
    const head=t=>{cut('SOVEREIGN // AEGIS',800,120,30,{a:.7});P.line(520,144,1080,144,{c:BD,w:1.4,a:.7,p:1});if(t)cut(t,800,210,44)};
    const pillar=(x,hi)=>{const c=hi?[36,52,50]:[215,7,24];P.rect(x-52,330,104,330,c,{bs:10,out:.6,dir:1.5,sp:.2,unlit:1});for(let i=-2;i<=2;i++)P.line(x+i*20,340,x+i*20,650,{a:.3,w:1.4,p:1});P.rect(x-72,300,144,32,c,{bs:8,out:.6,unlit:1});P.rect(x-78,660,156,28,c,{bs:8,out:.6,unlit:1});if(hi)P.glow(x,480,240,[36,70,50],.3)};
    if(m==='home'){cut('SOVEREIGN // AEGIS',800,170,64);P.line(360,206,1240,206,{c:BD,w:2,a:.8});const hi=+o.hi||0;['COGNITIVE\nFORTIFICATION','VERDAD','FORENSICS','COLLECTIVE\nDEFENSE'].forEach((t,i)=>{const x=350+i*300;pillar(x,hi===i+1);cut(['I','II','III','IV'][i],x,282,26,{a:.8});t.split('\n').forEach((l,k)=>cut(l,x,730+k*30,22,{a:hi&&hi!==i+1?.4:.9}))});if(o.names)['TOBIN','ILSE','THE LISTENER','MARO'].forEach((t,i)=>P.text(t,350+i*300,810,26,{f:FONT.hand,al:'center',c:[40,30,80],a:hi===i+1||!hi?.9:.3,rot:-.03}))}
    else if(m==='score'){head();P.rect(330,330,940,210,[215,8,10],{bs:14,out:.5,unlit:1});P.text('Not enough attempts yet.',800,452,62,{f:FONT.book,al:'center',c:[40,30,86]});if(!o.bare)sm('The absence of a measurement is not a measurement of zero.',800,610,24,{a:.7});P.addFx('cursor',1150,408,{w:16,h:50,c:'230,200,150'})}
    else if(m==='fake'){head();P.rect(330,330,940,210,[215,8,10],{bs:14,out:.5,unlit:1});P.text('Your score: 71',800,452,62,{f:FONT.book,al:'center',c:[40,30,86]});sm('assessment complete',800,610,24,{a:.7});eyeLight(P,1480,108,1.2)}
    else if(m==='arg'){head(o.title||'COGNITIVE FORTIFICATION');const L=o.lines||['Anyone who does not report a deviant','is protecting one.'];L.forEach((l,i)=>P.text(l,800,360+i*64,42,{f:FONT.book,al:'center',c:[40,24,84]}));const y=360+L.length*64;P.ink([[300,300],[270,300],[270,y-10],[300,y-10]],{c:[8,60,50],w:3,a:.9});P.ink([[1300,300],[1330,300],[1330,y-10],[1300,y-10]],{c:[8,60,50],w:3,a:.9});cut(o.tag||'FALSE CHOICE',800,y+70,36,{c:[8,60,56]});if(o.sub)sm(o.sub,800,y+125,22)}
    else if(m==='sched'){head('MEMORY VAULT');P.line(260,480,1340,480,{c:BD,w:3,a:.9});[['TODAY',300,0],['3 DAYS',520,1],['10 DAYS',860,2],['30 DAYS',1300,3]].forEach(a=>{const on=(+o.n||4)>a[2];P.ell(a[1],480,on?20:12,on?20:12,on?B:[215,8,26],{flat:1,out:.7,unlit:1});if(on)P.glow(a[1],480,70,[36,70,50],.4);cut(a[0],a[1],560,22,{a:on?.9:.4})});const p=[];for(let i=0;i<=20;i++)p.push([300+i*50,480-Math.abs(Math.sin(i/20*Math.PI*3))*(120-i*3)]);P.ink(p,{sm:1,c:BD,w:2,a:.7,p:1});sm(o.sub||'each mistake returns on a schedule, until it is no longer a mistake',800,680,22)}
    else if(m==='mark'){head('VERDAD');const notes=o.notes||['the appeal to fear','the false choice','the claim with no source'];for(let i=0;i<9;i++){const y=290+i*52,w=680+((i*97)%260);P.rect(240,y,w,16,[40,14,60],{flat:1,unlit:1,a:.55});const k=[1,4,7].indexOf(i);if(k>=0&&k<(o.n==null?3:+o.n)){P.ink([[240,y+26],[240+w*.7,y+26]],{c:[8,65,52],w:3.5,a:.95});P.ink([[250+w,y+8],[1150,y+8]],{c:[8,65,52],w:1.4,a:.8,p:1});P.text(notes[k],1160,y+16,30,{f:FONT.hand,c:[8,60,62]})}}}
    else if(m==='dose'){head('VERDAD · INOCULATION');P.ink([[420,330],[1180,330],[1180,560],[420,560]],{closed:1,c:BD,w:2,a:.8});(o.lines||['There were riots.','Only the watching saved you.']).forEach((l,i)=>P.text(l,800,420+i*60,40,{f:FONT.book,al:'center',it:1,c:[40,20,70],a:.6}));cut('A WEAKENED DOSE',800,640,28);sm(o.sub||'feel it work once, so you know its shape',800,700,22)}
    else if(m==='spec'){head('FORENSICS');const rr=RNG(77);for(let i=0;i<150;i++){const x=220+i*7.8,seam=o.noseam?false:o.seams?(i===52||i===104):i===75,after=!o.noseam&&i>75;for(let j=0;j<16;j++){const v=Math.max(0,Math.sin(i*(after?.33:.21)+j*.7)*.5+.5-(j/22))*rr();if(v>.08)P.rect(x,620-j*20-(after&&!o.seams?7:0),6.4,17,[after&&!o.seams?24:40,60,20+v*55],{flat:1,unlit:1,wob:.3})}if(seam){P.line(x+3,270,x+3,650,{c:[8,70,56],w:3,a:.95});P.addFx('blink',x+3,460,{r:60,c:'230,90,70'})}}
      sm(o.sub||'the seam: where two rooms were joined',800,720,24,{c:[8,50,66]})}
    else if(m==='war'){head('COLLECTIVE DEFENSE');const rr=RNG(31),N=[];for(let i=0;i<34;i++)N.push([260+rr()*1080,290+rr()*400]);const inf=+o.n||9;N.forEach((a,i)=>N.forEach((b,j)=>{if(j>i&&Math.hypot(a[0]-b[0],a[1]-b[1])<190)P.line(a[0],a[1],b[0],b[1],{c:i<inf&&j<inf?[8,60,50]:BD,w:i<inf&&j<inf?2.4:1.2,a:.6,p:1})}));N.forEach((a,i)=>{P.ell(a[0],a[1],i<inf?13:9,i<inf?13:9,i<inf?[8,62,50]:[215,8,30],{flat:1,out:.7,unlit:1});if(i<inf)P.glow(a[0],a[1],40,[8,70,50],.35)});sm(o.sub||'move 4 of 10 · you are playing the Bureau',800,760,22)}
    else if(m==='log'){head('ATTEMPT LOG');for(let i=0;i<8;i++){const ok=[1,0,0,1,0,1,1,0][i];P.text((ok?'✓':'✗')+'  drill '+(i+1)+'   '+['named the trick','missed: appeal to fear','missed: false choice','named the trick','missed: no source','named the trick','named the trick','missed: seam'][i],430,300+i*50,26,{c:ok?[40,30,74]:[8,50,62]})}sm(o.sub||'kept on this machine and nowhere else',800,760,22)}
    else if(m==='local'){head();P.rect(560,300,480,300,[215,8,20],{bs:14,out:.7,unlit:1});P.rect(590,330,420,240,[34,30,18],{bs:12,unlit:1});cut('THIS DEVICE ONLY',800,462,30);[[420,400],[400,520],[1180,400],[1200,520]].forEach(a=>{P.ink([[a[0],a[1]],[a[0]<800?520:1080,a[1]]],{w:5,a:.7});P.line(a[0]<800?500:1060,a[1]-22,a[0]<800?540:1100,a[1]+22,{c:[8,65,52],w:4,a:.95});P.line(a[0]<800?540:1100,a[1]-22,a[0]<800?500:1060,a[1]+22,{c:[8,65,52],w:4,a:.95})});sm(o.sub||'no network · no account · no way to report to anyone',800,690,24)}
    else if(m==='key'){head();P.ell(560,450,70,70,B,{bs:8,out:.7,unlit:1});P.ell(560,450,30,30,G,{flat:1,unlit:1,out:.6});P.rect(628,436,420,28,B,{bs:8,out:.7,unlit:1});P.rect(960,464,26,50,B,{bs:6,out:.7,unlit:1});P.rect(1010,464,26,36,B,{bs:6,out:.7,unlit:1});P.glow(700,450,300,[36,70,50],.25);cut(o.title||'IT CAN SIGN',800,640,36);sm(o.sub||'it can never be read out. not by the Bureau. not by its owner.',800,700,24)}
    else{head(o.title||'');(o.lines||[]).forEach((l,i)=>P.text(l,800,330+i*(o.lh||62),o.z||38,{f:FONT.book,al:'center',c:[40,24,84],it:o.it}));if(o.sub)sm(o.sub,800,760,22);if(o.tag)cut(o.tag,800,690,30,{c:[8,60,56]})}
    P.addFx('scan',0,0,{})},
  fin:()=>({vig:.6,grade:[34,40,40],ga:.18})};
/* the city of the Concordance */
SETS.city={cams:{w:[800,450,1],tower:[800,330,1.9],east:[1260,500,1.9],street:[520,720,2],top:[800,130,3.4],base:[800,620,2.6],sky:[800,200,1.5]},marks:{A:[430,860,200,1],B:[1100,862,200,-1]},
  paint(P,o,place){const t=o.t||'night',dark=o.dark,day=t==='day'||t==='noon'||t==='dawn';P.amb=t==='day'?.95:t==='noon'?1.08:t==='dawn'?.7:t==='dusk'?.55:.4;P.sh=[218,.5];
    const sky={night:[[224,40,8],[205,30,20]],dusk:[[232,36,16],[20,45,46]],dawn:[[255,22,36],[22,48,70]],day:[[208,22,58],[200,16,76]],noon:[[205,34,62],[48,40,86]]}[t];
    P.L=[];const un={unlit:1};P.grad(-200,-200,2000,900,sky[0],sky[1],Object.assign({bs:34,m:10},un));
    if(t==='noon'){P.ell(800,60,54,54,[48,90,90],{flat:1,unlit:1});P.glow(800,60,520,[46,90,70],.6)}
    if(!day||dark){const r=RNG(9);for(let i=0;i<(dark?260:50);i++)P.ell(r()*1900-150,r()*520-120,.8+r()*1.8,.8+r()*1.8,[50,30,90],{flat:1,unlit:1,a:.4+r()*.6});if(dark)P.addFx('stars',0,400,{})}
    const r=RNG(21),win=(x,y,w,h,p)=>{if(day)return;for(let yy=y+14;yy<y+h-10;yy+=24)for(let xx=x+10;xx<x+w-12;xx+=20)if(r()<p)P.rect(xx,yy,9,12,[42,60,58],{flat:1,unlit:1,a:.85})};
    for(let i=0;i<16;i++){const x=-120+i*115+r()*30,h=160+r()*230,w=90+r()*50;P.rect(x,640-h,w,h+40,[215,12,day?46:16],{bs:16,dir:1.5,sp:.3});win(x,640-h,w,h,.16)}
    /* Meridian Tower */
    P.blob([[742,650],[764,150],[836,150],[858,650]],[214,12,day?36:13],{bs:14,out:.5,dir:1.5,sp:.2});P.rect(782,60,36,92,[214,12,day?30:11],{bs:8,out:.5});P.line(800,-40,800,60,{w:3,a:.8});P.rect(752,300,96,14,[214,10,day?52:22],{bs:6,out:.5});P.rect(748,470,104,14,[214,10,day?52:22],{bs:6,out:.5});
    if(!dark){eyeLight(P,800,56,1.5);[220,300,470].forEach(y=>eyeLight(P,800,y+7,.9))}
    if(o.smoke){P.light(800,640,300,1.3,24,.8);for(let i=0;i<9;i++)P.ell(800+P.J(60)+i*14,600-i*62,60+i*16,44+i*8,[220,8,18+i*2],{bs:16,a:.75,unlit:1});P.glow(800,640,220,[24,90,55],.8);P.addFx('embers',800,640,{});P.addFx('smoke',800,560,{})}
    for(let i=0;i<9;i++){const x=-140+i*205+r()*40,h=170+r()*170,w=150+r()*60;P.rect(x,790-h,w,h+40,[218,12,day?34:11],{bs:18,out:.4,dir:1.5,sp:.3});win(x,790-h,w,h,dark?.05:.22);
      if(o.screens&&i%2===1){P.rect(x+16,790-h+22,w-32,76,[0,0,dark?10:94],{flat:1,unlit:1,out:.6});if(!dark)P.glow(x+w/2,790-h+60,120,[200,10,80],.35);for(let k=0;k<4;k++)P.rect(x+26,790-h+34+k*15,(w-56)*(.6+((k*37+i*13)%40)/100),5,[220,10,16],{flat:1,unlit:1})}}
    P.rect(-300,790,2200,300,[218,10,day?30:9],{bs:22,dir:0,sp:.2});P.line(-300,790,1900,790,{a:.5,w:2});
    for(let i=0;i<8;i++){const x=70+i*212;P.rect(x-3,650,6,144,[215,10,14],{flat:1,out:.4});P.line(x,652,x+26,640,{w:4,a:.9});P.ell(x+28,644,12,7,[215,10,18],{flat:1,out:.6});if(!dark){eyeLight(P,x+28,651,.75);if(!day)P.cone(x+28,654,x-50,x+110,800,[140,50,50],.07)}
      if(o.web&&!dark)P.line(x+28,646,800,58,{c:[140,70,55],w:1,a:.28,p:1})}
    place('A','B');if(dark)P.wash([226,50,10],.3,'multiply')},
  fin:o=>({grade:o.t==='noon'?[46,60,60]:o.dark?[225,50,30]:[170,30,40],ga:.22})};
/* a street under one lamp */
SETS.street={cams:{w:[800,450,1],lamp:[1080,225,3.2],poster:[430,385,1.85],low:[700,650,1.7],shelter:[520,430,1.6]},marks:{A:[620,800,470,1],B:[840,804,470,-1],K:[980,806,300,1,'up'],F:[1280,800,460,-1],G:[300,800,460,1]},
  paint(P,o,place){const day=o.day,dark=o.dark;P.amb=day?.85:dark?.5:.36;P.sh=[212,.55];if(!day&&!dark)P.light(1080,470,560,.75,150,.3);if(dark)P.light(900,-200,1400,.3,215,.4);
    room(P,[210,9,day?44:30],[214,8,day?30:17],690,{top:[212,12,day?40:16]});for(let i=0;i<6;i++)P.line(-100+i*340,0,-100+i*340,690,{a:.16,w:1.6,p:1});
    if(o.poster){P.rect(280,180,300,400,[40,16,80],{bs:12,out:.6,v:3,unlit:day?0:1});P.ink([[296,196],[564,196],[564,564],[296,564]],{closed:1,w:2,a:.5});const pl=String(o.poster).split('|');pl.forEach((l,i)=>P.text(l,430,290+i*58-(pl.length-3)*20,pl.length>3?32:40,{al:'center',f:FONT.cut,wt:700,c:i===pl.length-1?[8,55,36]:[220,20,14]}));eyeLight(P,430,520,1.3,dark?0:1)}
    if(o.shelter){P.rect(240,300,560,14,[214,10,22],{bs:8,out:.6});P.rect(250,314,10,380,[214,10,20],{bs:6,out:.5});P.rect(780,314,10,380,[214,10,20],{bs:6,out:.5});P.rect(262,330,516,270,[210,10,24],{bs:14,out:.4,a:.95});(o.chalk||'Notice what isn\'t in it.').split('|').forEach((l,i)=>P.text(l,520,440+i*64,56,{f:FONT.hand,al:'center',c:[45,10,92],a:.9,chalk:1,rot:-.025}));if(o.spec){P.rect(262,330,516,270,[210,10,24],{bs:14,a:1});for(let i=0;i<46;i++){const x=290+i*10,after=i>22;for(let j=0;j<9;j++)if(Math.sin(i*(after?.5:.3)+j)>-.2)P.rect(x,560-j*22-(after?6:0),7,16,[45,10,92],{flat:1,unlit:1,a:.75,wob:1})}P.line(516,350,516,590,{c:[8,70,60],w:5,a:.95})}if(o.wash){P.rect(262,500,516,100,[210,12,30],{bs:22,a:.6,dir:.2});P.ink([[300,520],[420,560],[560,530],[740,570]],{sm:1,w:14,a:.25,c:[205,30,60]})}}
    P.rect(1124,215,12,590,[215,10,15],{bs:6,out:.6,dir:1.5});P.ink([[1130,220],[1118,196],[1088,196]],{sm:1,w:6,a:.9});P.ell(1080,208,24,13,[215,10,18],{bs:5,out:.7});eyeLight(P,1080,222,1.3,dark?0:1);if(!day&&!dark){P.cone(1080,226,820,1340,810,[140,50,50],.1);P.pool(1080,806,270,40,[140,50,50],.16)}P.ell(960,838,120,13,[214,14,10],{flat:1,a:.7,wob:.6});if(!day&&!dark){P.ell(990,838,8,3,[140,70,56],{flat:1,unlit:1,a:.8});P.glow(990,838,46,[140,80,50],.3)}
    place('G','A','B','K','F')},
  fin:o=>({grade:[165,30,40],ga:.2})};
/* above every school door */
SETS.school={cams:{w:[800,470,1],lintel:[800,268,2.2],eye:[800,150,4.2],child:[1065,640,2.5],kids:[640,640,1.8]},marks:{C1:[540,846,290,1,'walk'],C2:[690,836,270,1,'walk'],C3:[1050,856,310,-1,'up'],Ad:[1250,860,450,-1]},
  paint(P,o,place){const night=o.night;P.amb=night?.4:.86;P.sh=[212,.5];if(night)P.light(800,320,520,.7,150,.3);if(o.burn)P.light(800,270,460,1.1,26,.8);
    room(P,[36,10,night?34:56],[32,8,night?22:40],806,{top:[36,10,night?24:48]});for(let j=0;j<8;j++)P.line(-100,100+j*96,1700,100+j*96,{a:.14,w:1.4,p:1});
    P.rect(560,318,480,490,[30,12,22],{bs:14,out:.6});door(P,600,350,196,456,[28,22,26]);door(P,804,350,196,456,[28,22,26],{open:o.open,inside:[36,30,14]});
    P.rect(380,226,840,84,[38,10,night?44:68],{bs:14,out:.7,dir:0});const s=o.rev?'WE ARE SEEN, THEREFORE YOU ARE.':'YOU ARE SEEN, THEREFORE YOU ARE.';
    if(o.burn){P.text(s,800,282,34,{f:FONT.cut,al:'center',wt:700,c:[20,40,14],ls:3,a:.75});for(let i=0;i<22;i++){const x=420+i*36+P.J(10),h=40+P.R(80);P.blob([[x-16,300],[x-6,300-h*.5],[x,300-h],[x+8,300-h*.55],[x+16,300]],[28+P.R(20),90,56],{sm:1,bs:7,unlit:1,a:.85})}P.glow(800,250,420,[28,90,55],.5);P.addFx('embers',800,260,{w:400})}
    else P.text(s,800,282,34,{f:FONT.cut,al:'center',wt:700,c:[30,20,16],ls:3,cut:1});
    P.ell(800,150,30,18,[36,8,30],{bs:6,out:.7});eyeLight(P,800,162,1.5);for(let i=0;i<3;i++)P.rect(520-i*30,806+i*26,560+i*60,26,[34,8,night?28:50-i*5],{bs:10,out:.4,dir:0});
    place('C1','C2','C3','Ad')},
  fin:o=>({grade:o.burn?[24,60,50]:[40,30,56],ga:.2})};
/* the tram platform, fourth district */
SETS.platform={cams:{w:[800,450,1],lamp:[620,215,3.2],feet:[520,790,3.4],hands:[1090,566,4.4],crowd:[1050,560,1.45],clock:[800,150,3.6],sky:[800,190,1.5],left:[450,520,1.6],right:[1180,540,1.6],lamps:[830,230,1.5],shoes:[575,800,4.2]},
  marks:{N:[300,812,450,1],W:[520,802,430,1],C:[790,806,440,-1,'bow'],H1:[1010,802,440,1,'hands'],H2:[1170,802,435,-1,'hands'],S:[1370,792,400,-1,'sing']},
  paint(P,o,place){const s=o.s||'on',off=s==='off';P.amb=off?.42:.42;P.sh=[218,.6];P.L=[];
    P.grad(-300,-250,2200,640,off?[228,46,7]:[224,34,12],off?[222,36,20]:[210,24,24],{bs:30,unlit:1});
    if(off){const r=RNG(4);for(let i=0;i<300;i++)P.ell(r()*2000-200,r()*560-240,.8+r()*2,.8+r()*2,[50,30,92],{flat:1,unlit:1,a:.35+r()*.65});P.ell(1290,96,34,34,[50,20,90],{flat:1,unlit:1});P.glow(1290,96,300,[215,40,70],.35);P.addFx('stars',0,330,{});P.light(900,-300,1700,.7,215,.5)}
    const r=RNG(23);for(let i=0;i<14;i++){const x=-100+i*130,h=60+r()*120;P.rect(x,350-h,110,h+10,[220,14,off?7:11],{flat:1,unlit:1});if(!off)for(let k=0;k<3;k++)if(r()<.5)P.rect(x+14+k*30,350-h+16+r()*30,8,10,[42,60,52],{flat:1,unlit:1,a:.7})}
    P.rect(-300,346,2200,330,[205,9,27],{bs:20,out:.4,dir:1.5,sp:.3});for(let i=0;i<12;i++)P.line(-200+i*170,346,-200+i*170,676,{a:.15,w:1.4,p:1});P.line(-300,460,1900,460,{a:.14,w:1.4,p:1});
    P.rect(-300,676,2200,172,[210,7,24],{bs:22,dir:0,sp:.15});P.rect(-300,846,2200,14,[48,50,50],{bs:6,dir:0,a:off?.5:.9});P.rect(-300,860,2200,200,[215,10,9],{bs:18,dir:0});P.line(-300,900,1900,900,{w:5,a:.6,c:[210,10,40]});
    P.rect(-300,74,2200,26,[215,10,13],{bs:10,out:.5,dir:0});
    [200,620,1040,1460].forEach((x,i)=>{P.rect(x-6,100,12,712,[215,10,14],{bs:6,out:.5,dir:1.5});P.ink([[x,210],[x+10,186],[x+44,186]],{sm:1,w:6,a:.9});P.ell(x+50,198,24,13,[215,10,18],{bs:5,out:.7});
      if(off)eyeLight(P,x+50,212,1.3,0);else{eyeLight(P,x+50,212,1.3);P.cone(x+50,216,x-170,x+270,830,[140,55,50],.1);P.pool(x+50,822,230,34,[140,55,50],.14);P.light(x+50,520,420,.55,148,.35)}});
    P.line(1180,100,1180,118,{w:2.4,a:.8});P.line(1370,100,1370,118,{w:2.4,a:.8});P.rect(1150,116,250,48,[214,12,14],{bs:8,out:.6});P.text('PLATFORM 4',1275,151,28,{f:FONT.cut,al:'center',wt:700,c:[44,16,76],ls:4,lit:1});
    if(o.clock){P.ell(800,150,46,46,[44,14,78],{bs:8,out:.8,unlit:off?0:1});const hm=String(o.clock).split(':'),ha=((+hm[0]%12)+ +hm[1]/60)/12*TAU-TAU/4,ma=+hm[1]/60*TAU-TAU/4;P.line(800,150,800+Math.cos(ha)*22,150+Math.sin(ha)*22,{w:4,a:.95});P.line(800,150,800+Math.cos(ma)*34,150+Math.sin(ma)*34,{w:2.6,a:.95});P.rect(790,100,20,6,[215,10,14],{flat:1})}
    if(o.crowd!=='0')crowd(P,o.crowd?+o.crowd:13,60,1560,742,400,61,{dy:24,dim:off?.75:.9,lat:off?0:undefined,back:.35});
    if(off)o.lat=0;place('N','W','C','H1','H2','S');
    if(o.shoes){P.ell(578,806,22,9,[220,12,9],{flat:1,out:.6});P.ell(612,812,22,9,[220,12,9],{flat:1,out:.6})}
    if(o.notes)P.addFx('notes',1370,480,{});
    if(off)P.wash([226,45,20],.1,'multiply')},
  fin:o=>({grade:o.s==='off'?[222,50,36]:[160,34,38],ga:.24})};
/* the interrogation room: tea, a file, a photograph */
SETS.interro={cams:{w:[800,455,1],two:[800,440,1.5],table:[800,540,2.7],photo:[800,538,4.6],cups:[700,535,3.6],sliver:[800,544,6],wall:[1330,400,1.7],lamp:[800,150,2.8],file:[800,538,3.2]},marks:{N:[520,770,440,1,'sit'],Hh:[1080,770,440,-1,'sit'],Hs:[1190,776,450,-1],Hd:[1400,776,450,-1]},
  paint(P,o,place,figs,sits){P.amb=.44;P.sh=[214,.6];P.light(800,330,600,.85,200,.25);
    room(P,[208,9,37],[212,8,23],650,{top:[210,10,24]});P.rect(1260,250,10,400,[210,8,28],{flat:1,a:.3});door(P,1340,236,170,414,[212,10,26]);
    pendant(P,800,150,{col:[195,30,70],a:.11,fy:782});clock(P,1160,196,30,o.clock||'4:10',{face:[200,8,74]});
    if(sits('N'))chair(P,495,770,440,1,[214,8,22]);if(sits('Hh'))chair(P,1105,770,440,-1,[214,8,22]);place('Hd','Hs','N','Hh');
    table(P,560,1040,560,770,[212,8,34]);
    if(o.cups){cup(P,668,560,.9,o.cold?0:1);cup(P,940,560,.9,o.cold?0:1);P.ell(1000,548,26,22,[40,10,74],{bs:5,out:.6});P.ink([[1022,540],[1046,528]],{w:5,a:.9,c:[40,10,70]})}
    if(o.file){P.blob([[716,540],[800,536],[802,560],[712,562]],[36,30,52],{bs:5,out:.6});P.blob([[800,536],[886,540],[890,562],[802,560]],[36,30,56],{bs:5,out:.6});P.blob([[724,542],[794,539],[795,557],[722,558]],[44,18,84],{bs:4,out:.4});if(o.file!=='shut'){P.blob([[812+(o.turn?-8:0),540],[858+(o.turn?-8:0),541+(o.turn?3:0)],[857,558],[811,557]],[40,12,70],{bs:3,out:.6});P.ell(828,548,5,6,[24,30,56],{flat:1});P.ell(842,550,3.5,4.5,[24,30,62],{flat:1})}}
    if(o.sliver){P.rect(790,552,20,7,[36,55,52],{flat:1,out:.8,unlit:1});P.glow(800,555,36,[36,70,55],.45);P.addFx('blink',800,555,{r:26,c:'220,170,90'})}},
  fin:()=>({grade:[205,30,46],ga:.22,vig:.58})};
/* the cell: a cot, a door, a lamp with a small green light in it */
SETS.cell={cams:{w:[800,455,1],lamp:[1215,196,3.3],two:[900,450,1.45],door:[1215,480,1.7],bread:[1000,640,3],cot:[450,600,1.8],blind:[1215,440,1.5]},marks:{N:[520,796,440,1,'sit'],Ns:[560,800,450,1],H:[1215,800,455,-1],G:[1215,800,455,-1]},
  paint(P,o,place){P.amb=.44;P.sh=[214,.6];P.light(1215,330,620,.7,150,.3);P.light(430,420,560,.5,212,.3);
    room(P,[212,8,30],[214,8,18],676,{top:[214,10,17]});for(let j=0;j<7;j++)P.line(-100,120+j*92,1700,120+j*92,{a:.12,w:1.4,p:1});
    P.rect(240,180,150,110,[214,10,14],{bs:8,out:.6});for(let i=1;i<4;i++)P.rect(240+i*37,180,6,110,[214,10,8],{flat:1});P.grad(246,186,138,98,[222,36,10],[215,30,20],{m:3,bs:10,unlit:1});
    door(P,1100,250,230,430,[214,10,22],{open:o.open,inside:[214,14,9]});if(!o.open){P.rect(1170,330,90,40,[214,10,12],{bs:5,out:.6})}
    P.rect(1195,150,40,26,[214,8,20],{bs:5,out:.6});P.ell(1215,190,30,18,[150,12,30],{bs:6,out:.7});eyeLight(P,1215,204,1.4);
    if(o.blind){const c=P.c;c.globalCompositeOperation='lighter';[[1215,210,300,860,1090,860],[1215,210,1340,860,1700,860]].forEach(a=>{const g=c.createLinearGradient(0,210,0,860);g.addColorStop(0,'hsla(140,60%,46%,.15)');g.addColorStop(1,'hsla(140,60%,46%,.02)');c.fillStyle=g;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(a[2],a[3]);c.lineTo(a[4],a[5]);c.closePath();c.fill()});c.globalCompositeOperation='source-over'}
    else{P.cone(1215,208,820,1500,860,[140,50,50],.09);P.pool(1215,836,330,46,[140,50,50],.12)}
    for(let gI=0;gI<6;gI++){const gx=270+gI*52;for(let k=0;k<4;k++)P.line(gx+k*9,470+P.J(3),gx+k*9+P.J(2),506+P.J(3),{a:.42,w:1.6,p:1,c:[44,10,70]});P.line(gx-5,500,gx+33,474,{a:.42,w:1.6,p:1,c:[44,10,70]})}P.line(590,470,592,506,{a:.42,w:1.6,p:1,c:[44,10,70]});P.line(600,470,601,506,{a:.42,w:1.6,p:1,c:[44,10,70]});
    P.rect(180,668,560,26,[30,10,40],{bs:10,out:.6,dir:0});P.rect(190,694,12,104,[214,8,14],{flat:1,out:.5});P.rect(716,694,12,104,[214,8,14],{flat:1,out:.5});P.rect(190,640,120,30,[40,8,62],{bs:8,out:.5});
    if(o.bread){P.rect(950,640,110,8,[214,8,30],{bs:4,out:.6});P.ell(1005,628,34,16,[32,50,44],{bs:6,out:.6})}
    place('N','Ns','G','H');if(o.notes)P.addFx('notes',1215,430,{})},
  fin:()=>({grade:[150,30,38],ga:.24,vig:.6})};
