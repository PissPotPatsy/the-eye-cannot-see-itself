/* ---------- shot runner and the first locations ---------- */
const SETS={};
function parseSpec(spec,extra){const t=spec.trim().split(/\s+/),o={set:t[0]};for(let i=1;i<t.length;i++){const j=t[i].indexOf('=');if(j<0)o[t[i]]=true;else o[t[i].slice(0,j)]=t[i].slice(j+1)}return Object.assign(o,extra||{})}
function headPos(mk,pose,ov){const ps=Object.assign({},POSE.stand,POSE[pose]||{}),lean=ps.lean||0,hipY=ps.sit?(ps.hip||.3):(ps.hip||.5),f=ov||mk[3],sx=Math.sin(lean)*.31,sy=hipY+Math.cos(lean)*.31,ha=lean+(ps.hd||0);return[mk[0]+(sx+Math.sin(ha)*.115)*mk[2]*f,mk[1]-(sy+Math.cos(ha)*.115)*mk[2]]}
function runShot(P,spec,extra){const o=parseSpec(spec,extra),S=SETS[o.set];if(!S)throw new Error('no set '+o.set);
  const mk=n=>S.marks[n],val=n=>String(o[n]).split(':');let c=o.c||'w';
  if(c[0]==='@'){const q=c.slice(1).split(','),m=mk(q[0]),a=o[q[0]]?val(q[0]):[],f=o[q[0]+'f']?+o[q[0]+'f']:m[3],hp=headPos(m,a[1]||m[4]||'stand',f),z=+q[1]||2.7;P.cam(hp[0]+f*(m[5]==='b'||o[q[0]+'v']==='b'?0:.03)*m[2]+(+q[2]||0),hp[1]+.012*m[2]*(3.4-z)+(+q[3]||0),z)}
  else P.shot(S.cams||{},c);
  const figs={},place=function(){for(let i=0;i<arguments.length;i++){const n=arguments[i];if(!o[n]||o[n]===true)continue;const a=val(n),m=mk(n),who=a[0].indexOf('cit')===0?cit(+a[0].slice(3)||1):a[0],fx=m[0]+(+o[n+'x']||0),fh=m[2]*(+o[n+'h']||1),pose=a[1]||m[4]||'stand',fo={f:o[n+'f']?+o[n+'f']:m[3],e:a[2]||undefined,hold:a[3]==='0'?0:a[3],v:o[n+'v']||m[5],set:a[0]==='me'&&o.headset,nolat:o.nolat,lat:o.lat==null?undefined:+o.lat,sil:o[n+'s']?[220,20,6]:undefined,dim:o[n+'d']?+o[n+'d']:undefined};
    if(P.anim){if(!P.fg&&P.fgMake){P.fg=P.fgMake();P.bgc=P.c;P.c=P.fg.getContext('2d');P.c.lineCap='round';P.c.lineJoin='round';P.cam(P.cx,P.cy,P.z)}P.cast.push({key:o.set+':'+n+':'+a[0],who:a[0],C:who,x:fx,y:m[1],h:fh,pose,o:fo,act:o[n+'a']||'',ph:(hash(n+a[0])%628)/100});figs[n]=figAt(fx,m[1],fh,pose,fo.f)}
    else figs[n]=fig(P,who,fx,m[1],fh,pose,fo)}};
  const sits=n=>{if(!o[n]||o[n]===true)return false;const p=POSE[val(n)[1]||mk(n)[4]||'stand'];return !!(p&&p.sit&&!p.hip)};
  S.paint(P,o,place,figs,sits);const fin=S.fin?S.fin(o):{};if(P.bgc)P.c=P.bgc;if(P.anim){P.fin=fin;P.finish({bare:1})}else P.finish(fin);return P}
/* where a figure's head and hand will be, without painting it */
function figAt(x,y,h,pose,f){const hp=headPos([x,y,h,f],pose,f),ps=Object.assign({},POSE.stand,POSE[pose]||{}),lean=ps.lean||0,hipY=ps.sit?(ps.hip||.3):(ps.hip||.5),sx=Math.sin(lean)*.31-.025,sy=hipY+Math.cos(lean)*.31-.01,ex=sx+Math.sin(ps.a[0])*.17,ey=sy-Math.cos(ps.a[0])*.17,wx=ex+Math.sin(ps.a[0]+ps.a[1])*.16,wy=ey-Math.cos(ps.a[0]+ps.a[1])*.16;return{hx:hp[0],hy:hp[1],r:.075*h,hand:[x+wx*h*f,y-wy*h],hand2:null,sx:x+sx*h*f,sy:y-sy*h}}
function room(P,wall,floor,fy,o){o=o||{};P.grad(-300,-200,2200,fy+200,o.top||[wall[0],wall[1],wall[2]*.72],wall,{dir:1.5,sp:.3,bs:o.bs||28});P.rect(-300,fy,2200,H-fy+300,floor,{dir:0,sp:.15,bs:26,wob:0,v:2.5,hv:2,n:2.2,max:1400});P.line(-300,fy,1900,fy,{a:.5,w:2.6});
  if(o.boards)for(let i=0;i<9;i++){const x=-200+i*250;P.line(x,fy,x+(x-800)*.5,H+200,{a:.22,w:1.6,p:1})}}
function kettle(P,x,y,s,steam){s=s||1;P.ell(x,y-34*s,40*s,34*s,[212,14,46],{bs:7,out:.6});P.rect(x-30*s,y-10*s,60*s,12*s,[215,14,30],{bs:5,out:.5});P.ink([[x+34*s,y-40*s],[x+62*s,y-52*s],[x+70*s,y-66*s]],{sm:1,w:7*s,a:.9,c:[212,14,40]});P.ink([[x-26*s,y-62*s],[x,y-92*s],[x+26*s,y-62*s]],{sm:1,w:4.5*s,a:.9});P.ell(x,y-68*s,9*s,5*s,[215,10,22],{flat:1,out:.5});P.ell(x-14*s,y-44*s,8*s,12*s,[200,20,78],{flat:1,a:.45});
  if(steam){for(let i=0;i<4;i++)P.ink([[x+72*s+i*5,y-70*s],[x+62*s+P.J(20),y-120*s-i*18],[x+90*s+P.J(26),y-170*s-i*26],[x+70*s+P.J(30),y-230*s-i*30]],{sm:1,w:6,a:.14,c:[40,10,92],p:1});P.addFx('steam',x+70*s,y-70*s,{s:s})}}
function cup(P,x,y,s,steam){s=s||1;P.ell(x,y+2*s,24*s,7*s,[40,10,70],{bs:4,out:.5});P.rect(x-13*s,y-26*s,26*s,26*s,[42,14,84],{bs:5,out:.6});P.ell(x,y-26*s,13*s,4*s,[28,40,28],{flat:1,out:.5});P.ink([[x+13*s,y-20*s],[x+24*s,y-14*s],[x+13*s,y-6*s]],{sm:1,w:2.5});if(steam)P.addFx('steam',x,y-28*s,{s:s*.5})}
function table(P,x0,x1,y,fy,col){col=col||[26,24,28];P.rect(x0+18,y+14,14,fy-y-14,[col[0],col[1],col[2]*.7],{bs:6,out:.4});P.rect(x1-32,y+14,14,fy-y-14,[col[0],col[1],col[2]*.7],{bs:6,out:.4});P.rect(x0,y,x1-x0,18,col,{bs:8,out:.6,dir:0,sp:.2})}
function door(P,x,y,w,h,col,o){o=o||{};P.rect(x-12,y-12,w+24,h+12,[col[0],col[1],col[2]*.6],{bs:10,out:.5});if(o.open){P.rect(x,y,w,h,o.inside||[30,30,8],{bs:12,dir:1.5,unlit:o.glow?1:0});P.blob([[x,y],[x+w*.34,y+h*.04],[x+w*.34,y+h*1.03],[x,y+h]],col,{bs:11,out:.6,dir:1.5})}
  else{P.rect(x,y,w,h,col,{bs:12,out:.6,dir:1.5,sp:.3});P.rect(x+w*.14,y+h*.07,w*.72,h*.36,[col[0],col[1],col[2]*.88],{bs:9,out:.3});P.rect(x+w*.14,y+h*.52,w*.72,h*.4,[col[0],col[1],col[2]*.88],{bs:9,out:.3});P.ell(x+w*.86,y+h*.5,6,6,[40,40,50],{flat:1,out:.7})}}
function clock(P,x,y,r,hm,o){o=o||{};P.ell(x,y,r,r,o.face||[44,14,80],{bs:6,out:.8,unlit:o.unlit?1:0,pn:12});const q=String(hm||'8:40').split(':'),ha=((+q[0]%12)+ +q[1]/60)/12*TAU-TAU/4,ma=+q[1]/60*TAU-TAU/4;for(let i=0;i<12;i++){const a=i/12*TAU;P.line(x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82,x+Math.cos(a)*r*.93,y+Math.sin(a)*r*.93,{w:1.4,a:.6,p:1})}P.line(x,y,x+Math.cos(ha)*r*.5,y+Math.sin(ha)*r*.5,{w:3.4,a:.95});P.line(x,y,x+Math.cos(ma)*r*.76,y+Math.sin(ma)*r*.76,{w:2.2,a:.95});P.addFx('sec',x,y,{r:r*.8})}
function pendant(P,x,y,o){o=o||{};P.line(x,-260,x,y-34,{w:2.4,a:.85});P.blob([[x-46,y],[x-26,y-34],[x+26,y-34],[x+46,y]],[150,18,30],{bs:7,out:.6});if(!o.off){P.ell(x,y+3,20,9,[44,80,82],{flat:1,unlit:1});P.glow(x,y+10,170,o.col||[40,80,60],.5);P.cone(x,y,x-(o.sp||330),x+(o.sp||330),y+(o.len||520),o.col||[40,70,58],o.a||.13);if(o.fy)P.pool(x,o.fy,(o.sp||330)*1.15,62,o.col||[40,70,58],.2);P.addFx('lamp',x,y+10,{r:150});P.addFx('motes',x,y+30,{w:(o.sp||330)*.55,h:(o.len||520)*.8})}eyeLight(P,x,y-40,.9,o.lat)}
/* ---------- Unit 4-119: the kettle, the table, the lamp ---------- */
SETS.kitchen={cams:{w:[800,455,1],two:[775,440,1.55],table:[775,520,2.5],kettle:[1290,440,2.7],counter:[1230,400,1.75],lamp:[775,150,2.5],door:[200,430,1.9],win:[470,310,2.3],tin:[745,505,3.6],books:[800,500,3.4],hid:[1350,445,3.8],low:[775,600,1.5]},
  marks:{L:[600,722,430,1,'sit'],R:[950,722,430,-1,'sit'],D:[215,708,425,1],K:[1175,722,430,1],M:[420,716,425,1]},
  paint(P,o,place,figs,sits){const day=o.day,off=o.dark;P.amb=day?.8:off?.2:.44;P.sh=[208,.55];if(!off)P.light(775,330,780,day?.4:1.0,38,.6);if(o.open)P.light(200,470,420,.5,150,.3);if(o.steam||o.stove)P.light(1290,470,170,.35,22,.6);if(o.term)P.light(775,500,260,.5,34,.7);
    room(P,[152,13,34],[26,18,25],640,{boards:1});
    P.rect(372,192,196,236,[150,10,22],{bs:9,out:.5});P.grad(384,204,172,212,day?[205,30,70]:[218,40,9],day?[40,30,78]:[215,32,15],{bs:10,m:4});
    if(!day){for(let i=0;i<7;i++)P.rect(390+i*24+P.J(4),330-P.R(70),18,90+P.R(40),[220,25,8+P.R(4)],{flat:1,unlit:1});for(let i=0;i<5;i++)P.ell(396+P.R(150),280+P.R(110),2,2,[44,70,60],{flat:1,unlit:1});eyeLight(P,520,262,.45,o.lat)}
    P.line(470,204,470,416,{w:3,a:.7});P.line(384,310,556,310,{w:3,a:.7});
    door(P,110,236,172,404,[32,16,27],{open:o.open,inside:[215,20,12]});if(o.knock)P.addFx('knock',196,430,{});
    P.rect(1060,500,470,140,[30,16,26],{bs:12,out:.6,dir:1.5});P.rect(1048,488,494,16,[36,10,40],{bs:8,out:.6,dir:0});P.rect(1215,474,150,16,[220,8,16],{bs:6,out:.6});
    P.rect(1090,322,400,13,[30,16,24],{bs:6,out:.6});[[1110,52,[205,20,36]],[1160,70,[28,35,40]],[1420,60,[150,14,40]],[1458,44,[10,30,36]]].forEach(a=>P.rect(a[0],322-a[1],30,a[1],a[2],{bs:6,out:.5}));
    if(o.hid||o.hid2)P.blob([[1336,414],[1362,410],[1368,486],[1342,488]],[36,28,56],{bs:5,out:.6});
    kettle(P,1290,476,1,o.steam);
    clock(P,985,236,32,o.clock);P.blob([[630,252],[652,236],[676,252],[678,300],[654,314],[628,298]],[30,22,22],{sm:1,bs:5,out:.6});P.ell(653,274,15,20,[36,18,58],{bs:4});P.ell(653,268,6,7,[26,24,44],{flat:1});P.blob([[642,290],[653,278],[664,290],[660,294],[646,294]],[212,10,30],{flat:1,sm:1});
    pendant(P,775,150,{off,fy:735,lat:o.lat==null?undefined:+o.lat});
    if(sits('L')||o.chairs)chair(P,575,722,430,1);if(sits('R')||o.chairs)chair(P,975,722,430,-1);
    place('D','M','K','L','R');
    table(P,650,900,535,722);
    if(o.cups){cup(P,705,535,.9,1);cup(P,850,535,.9,1)}
    if(o.tin){P.rect(712,498,84,38,[205,26,38],{bs:6,out:.6});P.rect(708,490,92,12,[205,22,50],{bs:5,out:.5});if(o.tin==='open'){P.blob([[722,470],[790,462],[796,492],[716,494]],[210,6,74],{bs:4,out:.5,v:10});eyeLight(P,756,480,.5,.5)}}
    if(o.books){P.blob([[760,520],[850,516],[856,536],[764,538]],[28,26,54],{bs:5,out:.6});P.blob([[772,506],[842,502],[846,520],[776,522]],[36,30,60],{bs:5,out:.6})}
    if(o.page){P.blob([[720,518],[840,512],[846,534],[724,538]],[44,20,84],{bs:5,out:.5});P.line(730,524,830,519,{a:.4,w:1.2,p:1});P.line(732,530,820,526,{a:.4,w:1.2,p:1})}
    if(o.term){P.rect(735,460,120,76,[30,10,14],{bs:6,out:.7});P.rect(743,468,104,58,[32,40,26],{bs:6,unlit:1});P.glow(795,495,150,[34,70,50],.4);P.rect(725,534,140,8,[30,8,20],{bs:4,out:.5})}
    if(off)P.wash([222,40,8],.35,'multiply')},
  fin:o=>({grade:o.day?[45,40,60]:[30,40,40],ga:.22})};
/* ---------- the corridor outside 4-119 ---------- */
SETS.corridor={cams:{w:[800,450,1],door:[770,400,1.6],plate:[770,205,4],tin:[800,560,3.2],lamp:[1130,250,3]},marks:{A:[900,810,520,1,'stand','b'],T:[735,742,420,1],B:[640,790,500,1]},
  paint(P,o,place){P.amb=.36;P.sh=[205,.6];P.light(1130,330,520,.8,150,.25);if(o.open)P.light(770,480,420,.9,38,.6);
    room(P,[205,10,30],[210,8,20],742,{top:[205,12,18]});for(let i=0;i<4;i++){const x=120+i*40,w=90-i*12;if(i<3)door(P,x+i*70,330+i*30,w,412-i*30,[210,10,24])}
    door(P,650,250,240,492,[30,14,26],{open:o.open,inside:[36,42,36],glow:1});P.rect(730,186,82,36,[40,10,70],{bs:5,out:.7});P.text('4-119',771,213,24,{al:'center',wt:700});
    P.rect(1118,150,24,90,[210,8,20],{bs:6,out:.6});P.ell(1130,250,30,20,[150,16,30],{bs:6,out:.6});eyeLight(P,1130,268,1.2);P.cone(1130,262,950,1330,760,[140,50,50],.08);
    if(o.open)place('T');place('B','A');if(o.knock)P.addFx('knock',760,470,{})},
  fin:()=>({grade:[160,30,40],ga:.2})};
/* ---------- the Listener's booth: one headset, four hundred homes ---------- */
SETS.booth={cams:{w:[800,450,1],me:[640,590,1.75],grid:[800,260,1.9],unit:[1010,292,5.2],scr:[800,585,3.1],face:[800,600,2.9],hand:[905,742,3.4]},marks:{S:[470,1090,640,1,'sit','b'],F:[800,1060,620,1,'sit','f']},
  paint(P,o,place){P.amb=.34;P.sh=[215,.6];P.light(800,560,420,.75,o.warm?36:170,.5);
    room(P,[212,16,20],[215,12,12],820,{top:[215,18,10]});
    /* four hundred homes as four hundred small lamps */
    const r=RNG(41);P.rect(290,96,1020,388,[215,16,12],{bs:14,out:.6});
    for(let j=0;j<16;j++)for(let i=0;i<25;i++){const x=316+i*40,y=118+j*23,v=r(),hot=o.unit&&i===17&&j===7;const c=hot?[44,90,66]:v<.72?[150,30,30+v*14]:v<.9?[44,40,44]:[150,8,16];P.rect(x,y,24,11,c,{flat:1,unlit:1,wob:.5});if(hot){P.glow(x+12,y+6,60,[44,90,60],.7);P.addFx('blink',x+12,y+6,{r:40,c:'255,200,90'})}}
    if(o.front){place('F');P.rect(380,820,840,200,[215,12,16],{bs:14,out:.6});if(o.glow!=='0')P.glow(800,800,360,[165,50,45],.25);return}
    P.rect(380,720,840,260,[215,12,16],{bs:14,out:.6,dir:0});P.rect(360,706,880,20,[215,10,24],{bs:8,out:.6});
    const sc=o.scr||'field';P.rect(640,505,320,196,[215,14,9],{bs:8,out:.7});P.rect(654,518,292,170,[172,34,16],{bs:9,unlit:1});P.glow(800,600,330,[165,60,45],.3);
    const tx=(s,x,y,z,oo)=>P.text(s,x,y,z,Object.assign({c:[150,50,72],a:.9},oo||{}));
    if(sc==='field'){tx('UNIT 4-119  02:11:04',666,542,13);tx('EVENT: VOCAL, 10 s',666,562,13);tx('CATEGORY:',666,590,15);P.rect(752,575,170,22,[172,30,24],{flat:1,unlit:1,out:.5,outC:1});P.addFx('cursor',758,580,{w:9,h:14});['social','response to approved broadcast','intoxicated','symptomatic'].forEach((s,i)=>tx('· '+s,676,618+i*17,12,{a:.6}))}
    else if(sc==='cough'){tx('UNIT 4-119  02:51:40',666,542,13);tx('CATEGORY:',666,590,15);P.rect(752,575,170,22,[172,30,24],{flat:1,unlit:1,out:.5});tx('cough',760,592,15,{c:[44,80,74]});tx('FILED.',666,640,14,{a:.6})}
    else if(sc==='wave'){tx('UNIT 4-119  LIVE',666,542,13);const p=[];for(let i=0;i<60;i++)p.push([664+i*4.6,605+Math.sin(i*.7)*(i>22&&i<44?34:4)*Math.sin(i*2.1)]);P.ink(p,{c:[150,60,70],w:2,a:.9,p:1,wob:.3});P.addFx('wave',800,605,{w:270})}
    else if(sc==='quiet'){tx('UNIT 4-119  LIVE',666,542,13);P.line(664,605,936,605,{c:[150,60,70],w:2,a:.8,p:1});tx('silence 01:00:00',666,650,13,{a:.6})}
    else if(sc==='sed'){for(let i=0;i<8;i++)tx('4-'+String(101+i*13).padStart(3,'0')+'  sedentary, compliant',666,540+i*18,12,{a:.85-i*.04})}
    else if(sc==='file'){tx('PULL FILE  >',666,542,14);for(let i=0;i<7;i++)P.rect(666,556+i*17,150+((i*53)%120),8,[150,40,50],{flat:1,unlit:1,a:.6})}
    else if(sc==='empty'){tx('UNIT 4-119  02:11',666,542,13);tx('CATEGORY:',666,590,15);P.rect(752,575,170,22,[172,30,24],{flat:1,unlit:1,out:.5});P.addFx('cursor',758,580,{w:9,h:14})}
    for(let i=0;i<9;i++)P.rect(420+i*24,746,16,10,[150,20,26+(i%3)*8],{flat:1,unlit:1});for(let i=0;i<7;i++)P.rect(1010+i*26,746,18,10,[44,30,30+(i%2)*10],{flat:1,unlit:1});
    place('S')},
  fin:()=>({grade:[170,40,35],ga:.28,vig:.62})};
