/* ---------- the cast: jointed painted figures, with faces that gain detail as the camera closes in ---------- */
const CAST={
  me:{skin:[26,30,62],hair:[28,18,15],style:'short',coat:[208,9,36],len:.3,legs:[215,10,20]},
  tobin:{skin:[24,30,66],hair:[45,8,86],style:'wisp',coat:[30,50,38],len:.42,legs:[28,14,24],glasses:1,old:1,nolat:1},
  ilse:{skin:[22,34,56],hair:[18,28,13],style:'bun',coat:[176,26,27],len:.4,legs:[200,14,17]},
  maro:{skin:[22,38,52],hair:[14,22,9],style:'mess',coat:[222,14,17],len:.43,legs:[222,10,12],scarf:[6,64,42]},
  hale:{skin:[20,20,70],hair:[44,12,76],style:'bun',coat:[224,24,15],len:.2,legs:[224,20,11],pin:1,stern:1},
  oda:{skin:[24,34,64],hair:[16,42,21],style:'bob',coat:[190,26,42],len:.28,legs:[200,12,22]},
  youth:{skin:[26,22,72],hair:[32,30,24],style:'short',coat:[208,9,38],len:.3,legs:[215,10,20]},
  guard:{skin:[24,28,54],hair:[20,10,14],style:'short',coat:[222,16,20],len:.24,legs:[222,14,13]},
  child:{skin:[26,32,68],hair:[30,34,24],style:'bob',coat:[206,10,42],len:.3,legs:[215,10,24]},
  dore:{skin:[24,32,58],hair:[26,34,20],style:'short',coat:[200,18,34],len:.42,legs:[210,12,18]}
};
function cit(i){const r=RNG(i*977+13),pick=a=>a[(r()*a.length)|0];return{skin:pick([[26,30,64],[24,34,52],[22,38,42],[28,26,70],[20,36,34]]),hair:pick([[25,20,14],[30,30,22],[35,8,62],[15,35,10],[28,45,30]]),style:pick(['short','bun','bob','short','mess']),coat:[204+r()*22,6+r()*6,30+r()*13],len:.26+r()*.1,legs:[215,8,17+r()*8],old:r()<.2}}
const POSE={
  stand:{a:[.1,.15],b:[-.05,.1],l:[.06,0],m:[-.06,0]},
  walk:{a:[-.45,.3],b:[.45,.35],l:[.38,-.2],m:[-.34,-.05],lean:.05},
  sit:{sit:1,a:[.5,1.0],b:[.4,1.1],l:[1.5,-1.5],m:[1.42,-1.46]},
  read:{sit:1,a:[.7,1.5],b:[.6,1.6],hd:.28,l:[1.5,-1.5],m:[1.42,-1.46],hold:'book'},
  readS:{a:[.5,1.6],b:[.45,1.7],hd:.25,hold:'book'},
  recite:{a:[.55,1.45],b:[-.1,.12],hd:-.1,hold:'book'},
  point:{a:[1.25,.25],b:[-.05,.1]},
  give:{a:[1.0,.5],b:[-.05,.1]},
  hold:{a:[.3,1.2],b:[.25,1.25]},
  armsX:{a:[.35,1.9],b:[.3,2.0]},
  lean:{sit:1,lean:.3,a:[.6,1.2],b:[.5,1.3],l:[1.5,-1.5],m:[1.42,-1.46]},
  slump:{sit:1,lean:.22,hd:.5,a:[.2,.4],b:[.15,.45],l:[1.5,-1.5],m:[1.42,-1.46]},
  type:{sit:1,lean:.14,hd:.32,a:[.55,1.1],b:[.5,1.15],l:[1.5,-1.5],m:[1.42,-1.46],hold:'term'},
  hands:{a:[.45,.25],b:[-.05,.1]},
  up:{hd:-.38,a:[.08,.1],b:[-.04,.1]},
  bow:{hd:.42,lean:.06,a:[.05,.1],b:[-.02,.1]},
  sing:{hd:-.24,a:[.25,.5],b:[.0,.2]},
  reach:{a:[2.3,.25],b:[-.05,.1],hd:-.2},
  kettle:{a:[.9,.6],b:[.1,.3]},
  knock:{a:[1.3,1.25],b:[.2,1.2]},
  floor:{sit:1,hip:.07,lean:.18,hd:.34,a:[.6,1.3],b:[.5,1.4],l:[1.3,-.5],m:[1.42,-.2]},
  kneel:{sit:1,hip:.26,lean:.2,hd:.3,a:[.7,.8],b:[.5,.9],l:[1.2,-2.4],m:[.4,-1.9]},
  run:{a:[-.9,1.2],b:[.9,1.3],l:[.8,-.5],m:[-.7,-.9],lean:.28}
};
function hairPts(style,v){
  if(v==='f')return{short:[[-.84,-.15],[-.82,-.72],[-.42,-1.08],[.42,-1.08],[.82,-.72],[.84,-.15],[.62,-.55],[0,-.68],[-.62,-.55]],
    mess:[[-.92,-.05],[-.95,-.75],[-.45,-1.2],[.45,-1.2],[.95,-.75],[.92,-.05],[.62,-.4],[.25,-.35],[0,-.55],[-.35,-.32],[-.66,-.45]],
    bun:[[-.82,-.15],[-.8,-.72],[-.4,-1.05],[.4,-1.05],[.8,-.72],[.82,-.15],[.55,-.62],[0,-.74],[-.55,-.62]],
    bob:[[-.98,.75],[-.96,-.7],[-.45,-1.1],[.45,-1.1],[.96,-.7],[.98,.75],[.7,.6],[.72,-.3],[.3,-.5],[-.3,-.42],[-.72,-.3],[-.7,.6]],
    wisp:[[-.86,-.5],[-.98,-.1],[-.9,.25],[-.76,-.05]]}[style];
  return{short:[[.66,-.62],[.4,-1.02],[-.1,-1.1],[-.62,-.92],[-.92,-.4],[-.86,.2],[-.6,.5],[-.42,.15],[-.3,-.25],[.1,-.5],[.45,-.52]],
    mess:[[.84,-.38],[.72,-.92],[.3,-1.22],[-.2,-1.2],[-.76,-.96],[-1.02,-.4],[-.94,.28],[-.6,.56],[-.45,.1],[-.25,-.3],[.2,-.4],[.5,-.26],[.7,-.46]],
    bun:[[.62,-.66],[.36,-1],[-.1,-1.05],[-.62,-.88],[-.9,-.4],[-.8,.12],[-.5,.2],[-.3,-.3],[.1,-.56],[.4,-.6]],
    bob:[[.7,-.55],[.4,-1.04],[-.1,-1.1],[-.66,-.92],[-.98,-.4],[-.96,.42],[-.7,.88],[-.3,.76],[-.3,.1],[-.2,-.3],[.2,-.42],[.55,-.38]],
    wisp:[[-.2,-.58],[-.6,-.82],[-.92,-.35],[-.86,.22],[-.55,.46],[-.42,.1],[-.35,-.25]]}[style];
}
function head(P,C,cx,cy,r,f,o){o=o||{};const e=o.e||(C.stern?'grim':'n'),v=o.v||'s',sil=o.sil,X=u=>cx+u*r*f,Y=w=>cy+w*r,pt=a=>a.map(q=>[X(q[0]),Y(q[1])]);
  const big=r*P.z*P.k,sk=sil||C.skin,hr=sil||C.hair,bs=clamp(r*.22,2.5,9),sd=[sk[0]-8,sk[1]+8,sk[2]*.7],dk=[sk[0]-10,sk[1]+4,sk[2]*.34];
  if(v==='b'){P.cap(cx,cy+r*.6,cx,cy+r*1.3,r*.34,r*.4,sd,{bs});P.ell(cx-r*.84*f,cy+.08*r,r*.12,r*.2,sk,{bs:3});P.ell(cx+r*.84*f,cy+.08*r,r*.12,r*.2,sk,{bs:3});P.ell(cx,cy,r*.82,r,sk,{bs,out:.4});
    if(C.style==='wisp')P.blob(pt([[-.86,-.1],[-.62,.52],[0,.68],[.62,.52],[.86,-.1],[.5,.18],[0,.26],[-.5,.18]]),hr,{sm:1,bs,out:.3,dir:1.5});
    else P.blob(pt(C.style==='bob'?[[0,-1.08],[.82,-.62],[.96,.3],[.7,.9],[0,.98],[-.7,.9],[-.96,.3],[-.82,-.62]]:[[0,-1.07],[.8,-.6],[.87,.1],[.6,.62],[0,.74],[-.6,.62],[-.87,.1],[-.8,-.6]]),hr,{sm:1,bs,out:.4,dir:1.4});
    if(C.style==='bun')P.ell(cx,cy-r*.05,r*.36,r*.36,hr,{bs:bs*.8,out:.5});
    if(o.set){P.ink(pt([[-.9,.05],[-.75,-.8],[0,-1.16],[.75,-.8],[.9,.05]]),{sm:1,w:4.5,a:.9});P.ell(cx-r*.9*f,cy+.1*r,r*.2,r*.3,[220,10,12],{bs:3,out:.6});P.ell(cx+r*.9*f,cy+.1*r,r*.2,r*.3,[220,10,12],{bs:3,out:.6})}
    return}
  const F=v==='f';
  /* neck and skull */
  P.cap(X(F?0:-.14),Y(.55),X(F?0:-.2),Y(1.32),r*.33,r*.38,sd,{bs});
  if(C.old&&big>26&&!sil){P.line(X(F?-.12:-.02),Y(1),X(F?-.16:-.08),Y(1.3),{a:.3,w:1.2,p:1});P.line(X(F?.12:.12),Y(1),X(F?.16:.06),Y(1.3),{a:.3,w:1.2,p:1})}
  const skull=F?[[0,-1],[.55,-.88],[.8,-.4],[.8,.15],[.63,.62],[.27,.98],[-.27,.98],[-.63,.62],[-.8,.15],[-.8,-.4],[-.55,-.88]]:[[0,-1],[.55,-.86],[.8,-.42],[.83,-.08],[.99,.24],[.86,.37],[.8,.56],[.46,.97],[.06,.92],[-.35,.62],[-.8,.2],[-.86,-.4],[-.55,-.86]];
  if(!F)P.ell(X(-.22),Y(.08),r*.13,r*.2,sd,{bs:3,out:.35});else{P.ell(X(-.84),Y(.05),r*.1,r*.2,sd,{bs:3,out:.3});P.ell(X(.84),Y(.05),r*.1,r*.2,sd,{bs:3,out:.3})}
  P.blob(pt(skull),sk,{sm:1,bs,out:.5,dir:1.2,v:4});
  if(!sil){P.blob(pt(F?[[.2,-.7],[.5,-.2],[.42,.35],[.3,.95],[.6,.62],[.8,.1],[.78,-.45]]:[[-.3,-.35],[.1,.1],[.2,.5],[.36,.92],[.06,.92],[-.35,.62],[-.76,.2],[-.72,-.32]]),sd,{sm:1,bs:bs*.8,a:.62,dir:1.2});
    if(big>20)P.ell(X(F?-.36:.52),Y(.3),r*.16,r*.13,[sk[0],sk[1]+6,sk[2]*1.08],{bs:bs*.6,a:.5})}
  /* hair */
  const hp=hairPts(C.style,F?'f':'s');
  if(C.style==='wisp'){if(F){P.blob(pt(hp),hr,{sm:1,bs:bs*.7,dir:1.4});P.blob(pt(hp.map(q=>[-q[0],q[1]])),hr,{sm:1,bs:bs*.7,dir:1.4})}else P.blob(pt(hp),hr,{sm:1,bs:bs*.7,dir:1.2,out:.25});
    if(big>16&&!sil)for(let i=0;i<5;i++){const a=F?(i-2)*.3:-.2-i*.22;P.line(X(Math.sin(a)*.5),Y(-.92-P.R(.02)),X(Math.sin(a)*.8),Y(-1.06-P.R(.1)),{a:.5,w:1.1,p:1,c:[45,6,88]})}}
  else{P.blob(pt(hp),hr,{sm:1,bs:bs*.8,out:.45,dir:F?1.5:.9,v:4});if(C.style==='bun'&&!F)P.ell(X(-.98),Y(-.3),r*.3,r*.3,hr,{bs:bs*.7,out:.5});if(C.style==='bun'&&F)P.ell(X(0),Y(-1.12),r*.26,r*.2,hr,{bs:bs*.7,out:.4})}
  if(sil||big<5)return;
  /* features */
  const ex=F?[-.33,.33]:[.36,.68],ew=F?[.13,.13]:[.13,.085],ey=-.1,mx=F?0:.57,my=.6,ink=(p,w,a,sm)=>P.ink(pt(p),{w:w||1.6,a:a==null?.8:a,sm,p:1,wob:.5});
  if(big<20){ex.forEach(u=>ink([[u-.09,ey],[u+.09,ey]],2.2,.85));ink(F?[[0,-.05],[.07,.3]]:[[.86,.36],[.76,.34]],1.4,.6);if(o.talk>.3)P.ell(X(mx),Y(my+.02),r*.1,r*.07,[350,40,13],{flat:1,pn:6,wob:.2});else ink([[mx-.14,my],[mx+.14,my+(e==='smile'||e==='laugh'?-.05:0)]],1.5,.7);
  }else{
    const shut=o.blink||e==='shut'||e==='laugh'||e==='cry',bt=e==='grim'?.07:e==='sad'||e==='cry'?-.07:e==='laugh'?-.04:.02,gz=o.gz||0;
    ex.forEach((u,i)=>{const w=ew[i],inner=F?(i?-1:1):-1;P.ell(X(u),Y(ey-.04),r*w*1.3,r*.15,dk,{bs:bs*.5,a:C.old?.24:C.stern?.17:.13});
      if(shut)ink([[u-w,ey],[u,ey+(e==='cry'?.05:-.05)],[u+w,ey]],2,.9,1);
      else{P.ell(X(u),Y(ey),r*w,r*.055,[40,12,84],{flat:1,pn:8,wob:.3});P.ell(X(u+gz*.04+.01),Y(ey),r*.05,r*.055,[215,30,10],{flat:1,pn:7,wob:.2});ink([[u-w*1.1,ey+.01],[u,ey-.075],[u+w*1.1,ey-.01]],2.2,.9,1);if(C.old)ink([[u-w,ey+.1],[u,ey+.13],[u+w,ey+.09]],1,.35,1)}
      ink([[u-w*1.3*inner,ey-.24+bt],[u,ey-.3],[u+w*1.4*inner,ey-.26-bt*1.4]],C.old?4:3.2,.85,1);
      if(e==='cry')ink([[u,ey+.08],[u+.02,ey+.34],[u-.01,ey+.5]],1.6,.5,1)});
    if(F){ink([[.02,-.12],[.1,.3],[-.07,.36]],1.8,.7);ink([[-.1,.37],[0,.4],[.12,.36]],1.4,.5,1)}else{ink([[.84,.37],[.74,.35]],1.8,.7);P.blob(pt([[.68,-.02],[.8,.04],[.84,.3],[.72,.33]]),sd,{flat:1,a:.4,sm:1})}
    const c=e==='smile'?-.07:e==='half'?-.03:e==='sad'||e==='cry'?.06:e==='grim'?.02:0,mw=F?.24:.2;
    if(o.talk>.12&&e!=='laugh'){P.ell(X(mx),Y(my+.03),r*mw*.72,r*(.025+.1*o.talk),[350,40,13],{flat:1,out:.75,pn:8,wob:.25});ink([[mx-mw*.5,my+.16],[mx+mw*.5,my+.16]],1.2,.25)}
    else if(e==='laugh'){P.blob(pt([[mx-mw,my-.05],[mx,my-.02],[mx+mw,my-.08],[mx+mw*.7,my+.16],[mx,my+.22],[mx-mw*.7,my+.14]]),[350,40,14],{flat:1,sm:1,out:.7});P.blob(pt([[mx-mw*.7,my-.03],[mx+mw*.7,my-.05],[mx+mw*.6,my+.03],[mx-mw*.6,my+.04]]),[45,15,88],{flat:1});ink([[mx+mw+.02,my-.18],[mx+mw+.1,my],[mx+mw+.04,my+.2]],1.4,.5,1);if(F)ink([[mx-mw-.02,my-.18],[mx-mw-.1,my],[mx-mw-.04,my+.2]],1.4,.5,1)}
    else{ink([[mx-mw,my+c*(e==='half'?0:1)],[mx,my-c*.4+.01],[mx+mw,my+c]],2.4,.85,1);ink([[mx-mw*.5,my+.11],[mx+mw*.5,my+.11]],1.2,.3);if(e==='half'||e==='smile'){ink([[mx+mw,my+c],[mx+mw+.045,my+c-.055]],1.8,.75);ink([[mx+mw+.09,my+c-.12],[mx+mw+.12,my+c-.02]],1.1,.4,1)}}
    if(C.old){ink([[F?.2:.74,.3],[F?.34:.84,.5],[F?.3:.8,.66]],1.1,.4,1);if(F)ink([[-.2,.3],[-.34,.5],[-.3,.66]],1.1,.4,1);ink([[F?-.3:.1,-.62],[F?.3:.6,-.64]],1,.3);ink([[F?-.22:.15,-.5],[F?.22:.55,-.52]],1,.25);ink([[F?.5:.2,-.12],[F?.62:.08,-.2]],1,.35)}
    if(C.stern&&!C.old){ink([[F?.22:.76,.32],[F?.32:.82,.52]],1,.35);if(F)ink([[-.22,.32],[-.32,.52]],1,.35)}
    if(C.glasses){ex.forEach((u,i)=>{const p=[];for(let k=0;k<9;k++){const a=k/9*TAU;p.push([u+Math.cos(a)*(F?.2:i?.13:.2),ey+.01+Math.sin(a)*.19])}P.ink(pt(p),{closed:1,sm:1,w:2,a:.85,c:[35,30,20],wob:.4});P.blob(pt(p),[190,20,80],{flat:1,sm:1,a:.1})});ink(F?[[-.13,ey],[.13,ey]]:[[.56,ey-.03],[.57,ey-.03]],1.6,.8);if(!F)ink([[.17,ey-.02],[-.2,ey-.03]],1.8,.8);else{ink([[-.53,ey],[-.82,ey-.02]],1.6,.7);ink([[.53,ey],[.82,ey-.02]],1.6,.7)}}
  }
  if(o.set){if(F){P.ink(pt([[-.92,.05],[-.78,-.82],[0,-1.2],[.78,-.82],[.92,.05]]),{sm:1,w:4.5,a:.9});P.ell(X(-.9),Y(.08),r*.16,r*.28,[220,10,12],{bs:3,out:.6});P.ell(X(.9),Y(.08),r*.16,r*.28,[220,10,12],{bs:3,out:.6})}
    else{P.ink(pt([[-.2,.0],[-.3,-.8],[0,-1.16],[.2,-1.1]]),{sm:1,w:4.5,a:.9});P.ell(X(-.22),Y(.08),r*.24,r*.32,[220,10,12],{bs:3,out:.6});P.ink(pt([[-.15,.3],[.2,.62],[.46,.66]]),{sm:1,w:2,a:.8})}}
}
function fig(P,who,x,y,h,pose,o){o=o||{};const C=typeof who==='string'?CAST[who]:who,f=o.f||1,v=o.v||'s',ps=Object.assign({},POSE.stand,POSE[pose]||{},o.p||{});
  const sil=o.sil,dm=o.dim,K=c=>sil||(dm?[c[0],c[1]*.7,c[2]*dm]:c),sit=ps.sit,lean=ps.lean||0,hipY=sit?(ps.hip||.3):(ps.hip||.5),X=u=>x+u*h*f,Y=w=>y-w*h,side=v==='s';
  const hip=[0,hipY],sh=[Math.sin(lean)*.31,hipY+Math.cos(lean)*.31],ha=lean+(ps.hd||0)*(side?1:0),hd=[sh[0]+Math.sin(ha)*.115,sh[1]+Math.cos(ha)*.115-(side?0:(ps.hd||0)*.03)],bs=clamp(h*.021,3,13);
  const seg=(a,b,w1,w2,col,oo)=>P.cap(X(a[0]),Y(a[1]),X(b[0]),Y(b[1]),w1*h,w2*h,col,Object.assign({bs,out:sil?0:.4},oo||{}));
  const jt=(p,a1,a2,l1,l2,dx)=>{const e=[p[0]+Math.sin(a1)*l1*dx,p[1]-Math.cos(a1)*l1],w=[e[0]+Math.sin(a1+a2)*l2*dx,e[1]-Math.cos(a1+a2)*l2];return[e,w]};
  const coat=K(C.coat),legs=K(C.legs),skin=K(C.skin),far=c=>sil||[c[0],c[1],c[2]*.8],zoom=h*P.z*P.k;
  const arm=(p,a,dx,col)=>{const j=jt(p,a[0],a[1],.17,.16,dx);seg(p,j[0],.04,.034,col);seg(j[0],j[1],.033,.027,col);P.ell(X(j[1][0]),Y(j[1][1]),.024*h,.024*h,skin,{bs:bs*.6,out:sil?0:.4});return j[1]};
  const leg=(p,a,dx,col)=>{const j=jt(p,a[0],a[1],.24,.26,dx);seg(p,j[0],.056,.046,col);seg(j[0],j[1],.044,.034,col);P.ell(X(j[1][0]+(side?.03:0)),Y(j[1][1]+.008),.05*h,.022*h,sil||[220,12,9],{bs:bs*.6,out:sil?0:.4})};
  let hand,hand2;
  if(!sil&&!o.nosh)P.ell(X(sit&&side?.08:0),Y(-.004),(sit?.2:.15)*h,.02*h,[222,30,3],{flat:1,unlit:1,a:.26,wob:.4});
  if(side){hand2=arm([sh[0]+.035,sh[1]-.01],ps.b,1,far(coat));leg([hip[0]+.02,hip[1]],ps.m,1,far(legs));leg([hip[0]-.02,hip[1]],ps.l,1,legs)}
  else{leg([hip[0]-.055,hip[1]],sit?[.1,-.05]:[.04,0],-1,legs);leg([hip[0]+.055,hip[1]],sit?[.1,-.05]:[.04,0],1,legs);if(v==='b'||!ps.front){hand2=arm([sh[0]+.125,sh[1]-.01],[.07,.06],1,coat);hand=arm([sh[0]-.125,sh[1]-.01],[.07,.06],-1,coat)}}
  const hem=sit?hipY-.03:C.len,mid=(sh[1]+hipY)/2,lx=lean*.05,wy=sit?hipY:hipY+.03,q=a=>a.map(p=>[X(p[0]),Y(p[1])]);
  P.blob(q(side?[[sh[0]-.09,sh[1]+.015],[sh[0]-.03,sh[1]+.058],[sh[0]+.045,sh[1]+.05],[sh[0]+.084,sh[1]+.008],[hip[0]+.1+lx,mid+.07],[hip[0]+.088,wy],[hip[0]+.106,hem],[hip[0]-.106,hem],[hip[0]-.088,wy],[hip[0]-.102+lx,mid+.07]]:[[sh[0]-.148,sh[1]+.005],[sh[0]-.06,sh[1]+.054],[sh[0]+.06,sh[1]+.054],[sh[0]+.148,sh[1]+.005],[.13,mid+.06],[.113,wy+.01],[.137,hem],[-.137,hem],[-.113,wy+.01],[-.13,mid+.06]]),coat,{sm:1,bs,out:sil?0:.5,dir:1.45,sp:.35,v:4});
  if(!sil&&!sit&&zoom>170&&C.len<.45)P.line(X(hip[0]-(side?.088:.113)),Y(wy),X(hip[0]+(side?.088:.113)),Y(wy),{a:.3,w:1.6,p:1});
  if(sit&&side&&!sil)P.blob([[X(hip[0]-.04),Y(hipY+.04)],[X(hip[0]+.2),Y(hipY+.045)],[X(hip[0]+.2),Y(hipY-.03)],[X(hip[0]-.06),Y(hipY-.04)]],coat,{sm:1,bs,dir:0});
  if(!sil&&zoom>150){if(side){P.blob([[X(sh[0]-.02),Y(sh[1]+.045)],[X(sh[0]+.07),Y(sh[1]+.035)],[X(sh[0]+.05),Y(sh[1]-.05)]],[coat[0],coat[1],coat[2]*1.25],{bs:bs*.6,out:.4});P.line(X(sh[0]+.06),Y(sh[1]-.04),X(hip[0]+.085),Y(hem+.02),{a:.35,w:1.4,p:1})}
    else if(v==='f'){P.blob([[X(-.07),Y(sh[1]+.045)],[X(0),Y(sh[1]-.06)],[X(.07),Y(sh[1]+.045)],[X(0),Y(sh[1]+.01)]],[coat[0],coat[1],coat[2]*1.25],{bs:bs*.6,out:.4});P.line(X(0),Y(sh[1]-.06),X(0),Y(hem+.02),{a:.35,w:1.4,p:1})}
    if(C.pin)P.ell(X(side?sh[0]+.04:-.07),Y(sh[1]-.07),.012*h,.012*h,[38,60,52],{flat:1,out:.6});
    if(!C.nolat&&!o.nolat&&v!=='b')eyeLight(P,X(side?sh[0]+.045:.05),Y(sh[1]+.012),clamp(h*.0022,.25,.8)/Math.pow(P.z,.45),o.lat)}
  if(C.scarf&&!sil)P.blob([[X(sh[0]-.07),Y(sh[1]+.06)],[X(sh[0]+.07),Y(sh[1]+.055)],[X(sh[0]+.08),Y(sh[1]+.0)],[X(sh[0]+.03),Y(sh[1]-.1)],[X(sh[0]-.02),Y(sh[1]-.02)],[X(sh[0]-.08),Y(sh[1]+.0)]],K(C.scarf),{sm:1,bs:bs*.7,out:.4});
  const r=.075*h;head(P,sil?{skin:sil,hair:sil,style:C.style}:Object.assign({},C,{skin:skin,hair:K(C.hair)}),X(hd[0]),Y(hd[1]),r,f,{e:o.e,v,sil,set:o.set,gz:o.gz,blink:o.blink,talk:o.talk});
  if(side)hand=arm([sh[0]-.025,sh[1]-.01],ps.a,1,coat);
  else if(v==='f'&&ps.front){hand2=arm([sh[0]+.125,sh[1]-.01],[.25,1.5],-1,coat);hand=arm([sh[0]-.125,sh[1]-.01],[.25,1.5],1,coat)}
  const hx=hand?X(hand[0]):x,hy=hand?Y(hand[1]):y,hold=o.hold===0||v==='b'?null:(o.hold||ps.hold);
  if(hold==='book'){const s=h*.085,bc=o.bookc||[28,30,30];P.blob([[hx-s*.2*f,hy-s*.9],[hx+s*1.1*f,hy-s*1.25],[hx+s*1.2*f,hy-s*.1],[hx-s*.1*f,hy+s*.2]],bc,{bs:4,out:.5});P.blob([[hx-s*.1*f,hy-s*.85],[hx+s*1.02*f,hy-s*1.15],[hx+s*1.1*f,hy-s*.2],[hx-s*.02*f,hy+s*.08]],[44,30,82],{bs:4,out:.4});if(zoom>700)for(let i=0;i<5;i++)P.line(hx+s*.05*f,hy-s*(.7-i*.14),hx+s*.95*f,hy-s*(.98-i*.14),{a:.3,w:1,p:1})}
  else if(hold==='tin'){const s=h*.075;P.rect(hx-s*.5,hy-s*.7,s*1.9*f,s*1.05,[205,25,38],{bs:5,out:.6});P.rect(hx-s*.5,hy-s*.8,s*1.9*f,s*.3,[205,22,48],{bs:4,out:.5})}
  else if(hold==='cup'){const s=h*.03;P.rect(hx-s,hy-s*1.6,s*2,s*1.8,[40,14,80],{bs:3,out:.6})}
  else if(hold==='paper'){const s=h*.08;P.blob([[hx-s*.3*f,hy-s*1.3],[hx+s*.9*f,hy-s*1.5],[hx+s*1.0*f,hy+s*.1],[hx-s*.2*f,hy+s*.3]],[44,18,84],{bs:5,out:.5})}
  else if(hold==='term'){const s=h*.1;P.blob([[hx-s*1.2*f,hy-s*.1],[hx+s*.9*f,hy-s*.2],[hx+s*.9*f,hy+s*.12],[hx-s*1.2*f,hy+s*.2]],[30,8,22],{bs:4,out:.6});P.blob([[hx+s*.9*f,hy-s*.2],[hx+s*1.35*f,hy-s*1.5],[hx-s*.6*f,hy-s*1.45],[hx-s*1.1*f,hy-s*.12]],[30,10,16],{bs:4,out:.6});P.glow(hx,hy-s*.8,s*2.6,[34,60,45],.35)}
  else if(hold==='lantern'){const s=h*.05;P.line(hx,hy,hx,hy+s*1.2,{w:2,a:.8});P.rect(hx-s*.7,hy+s*1.2,s*1.4,s*2,[45,80,62],{bs:4,out:.7,unlit:1});P.glow(hx,hy+s*2.2,s*6,[45,90,60],.5)}
  else if(hold==='bag'){const s=h*.09;P.rect(hx-s*.6,hy,s*1.2,s*1.3,[25,25,22],{bs:5,out:.6});P.line(hx-s*.4,hy,hx,hy-s*.3,{w:2});P.line(hx+s*.4,hy,hx,hy-s*.3,{w:2})}
  return{hx:X(hd[0]),hy:Y(hd[1]),r,hand:[hx,hy],hand2:hand2?[X(hand2[0]),Y(hand2[1])]:null,sx:X(sh[0]),sy:Y(sh[1])}
}
function chair(P,x,y,h,f,col){col=col||[28,18,24];const s=h*.3;P.rect(x-s*.42*f,y-s*.98,s*.9*f,s*.1,col,{bs:5,out:.5});P.rect(x-s*.5*f,y-s*2.1,s*.1*f,s*2.1,col,{bs:5,out:.5});P.rect(x+s*.42*f,y-s*.9,s*.08*f,s*.9,col,{bs:5,out:.5});P.rect(x-s*.5*f,y-s*2.05,s*.12*f,s*.6,col,{bs:4})}
/* a crowd of citizens along a line */
function crowd(P,n,x0,x1,y,h,seed,o){o=o||{};const r=RNG(seed);for(let i=0;i<n;i++){const t=(i+r()*.8)/n,x=lerp(x0,x1,t),d=r();fig(P,cit(seed+i),x,y+d*(o.dy||30)-(o.dy||30)/2,h*(.92+r()*.14),o.pose||'stand',{f:r()<.5?1:-1,v:r()<(o.back==null?.3:o.back)?'b':'s',sil:o.sil,dim:o.dim,nolat:o.nolat,lat:o.lat})}}
/* a large painted hand, for inserts */
function hand(P,x,y,s,ang,o){o=o||{};const sk=o.c||[26,30,62],sd=[sk[0]-6,sk[1]+6,sk[2]*.8],ca=Math.cos(ang),sa=Math.sin(ang),fl=o.flip?-1:1,T=(u,v)=>[x+(u*ca-v*sa)*s,y+(u*sa+v*ca)*s],cu=o.curl||0;
  if(o.cuff){P.blob([T(-2.7,-.62),T(-1.15,-.5),T(-1.15,.5),T(-2.7,.66)],o.cuff,{bs:10,out:.5});P.blob([T(-1.32,-.54),T(-1.1,-.54),T(-1.1,.54),T(-1.32,.54)],[o.cuff[0],o.cuff[1],o.cuff[2]*1.25],{bs:6,out:.4})}
  const t0=T(-.62,-.42*fl),t1=T(-.05,-.86*fl*(1-cu*.35)),t2=T(.32,-.98*fl*(1-cu*.5));P.cap(t0[0],t0[1],t1[0],t1[1],s*.2,s*.15,sk,{bs:5,out:.5});P.cap(t1[0],t1[1],t2[0],t2[1],s*.14,s*.11,sk,{bs:5,out:.5});
  P.blob([T(-1.2,-.4),T(-.62,-.54),T(.08,-.58),T(.5,-.5),T(.56,.0),T(.52,.5),T(.02,.6),T(-.7,.55),T(-1.2,.4)],sk,{sm:1,bs:8,out:.5});P.blob([T(-1.05,.05*fl),T(-.5,.1*fl),T(-.2,.5*fl),T(-.85,.5*fl)],sd,{sm:1,flat:1,a:.4});
  const LEN=[.92,1.06,.98,.78];for(let i=0;i<4;i++){const k=fl>0?i:3-i,v=(-.4+k*.265),fan=(k-1.5)*.06,l=LEN[i]*(1-cu*.55),a=T(.46,v),m=T(.46+l*.55,v+fan*l*.55+cu*.18*fl),b=T(.46+l,v+fan*l+cu*.42*fl);
    P.cap(a[0],a[1],m[0],m[1],s*.125,s*.115,sk,{bs:5,out:.5});P.cap(m[0],m[1],b[0],b[1],s*.11,s*.092,sk,{bs:5,out:.5});const n1=T(.46+l*.5,v+fan*l*.5-.08),n2=T(.46+l*.5,v+fan*l*.5+.08);P.line(n1[0],n1[1],n2[0],n2[1],{a:.3,w:1.2,p:1});const k1=T(.4,v-.09),k2=T(.44,v+.09);P.line(k1[0],k1[1],k2[0],k2[1],{a:.22,w:1.2,p:1})}}
