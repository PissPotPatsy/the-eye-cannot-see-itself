/* ---------- acting: every placed figure is repainted through the shot, moving from its last pose into this one ---------- */
const SPEAKER={Tobin:'tobin',Ilse:'ilse',Maro:'maro',Hale:'hale','The Listener':'me','The boy':'child'};
const ARRIVE={give:'stand',bow:'stand',up:'stand',reach:'stand',point:'stand',hands:'stand',kettle:'stand',knock:'stand',slump:'sit',lean:'sit',kneel:'stand',floor:'sit'};
const ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
function fullPose(n){return Object.assign({lean:0,hd:0},POSE.stand,POSE[n]||{})}
function mixPose(A,B,u){const o={};['a','b','l','m'].forEach(k=>o[k]=[lerp(A[k][0],B[k][0],u),lerp(A[k][1],B[k][1],u)]);const ha=A.sit?(A.hip||.3):(A.hip||.5),hb=B.sit?(B.hip||.3):(B.hip||.5);o.hip=lerp(ha,hb,u);o.sit=u>.5?!!B.sit:!!A.sit;o.lean=lerp(A.lean||0,B.lean||0,u);o.hd=lerp(A.hd||0,B.hd||0,u);o.hold=u>.55?B.hold:A.hold;o.front=B.front;return o}
function drawActor(P,d,t,T,S){const B=fullPose(d.pose),o=d.o,ph=d.ph,side=(o.v||'s')==='s';let A=null,u=1,e=o.e,x=d.x,f=o.f||1,still=d.act==='still';
  if(d.prev&&d.prev.pose!==d.pose){A=fullPose(d.prev.pose);u=ease(t/1.1)}
  else if(!d.prev&&ARRIVE[d.pose]&&!still){A=fullPose(ARRIVE[d.pose]);u=ease((t-.5)/1.7)}
  if(d.act==='rise'){A=fullPose('sit');u=ease((t-.4)/1.3)}else if(d.act==='sitdown'){A=fullPose('stand');u=ease((t-.4)/1.3)}
  const ps=A?mixPose(A,B,u):mixPose(B,B,1);if(d.prev&&d.prev.o.e!==e&&u<.45)e=d.prev.o.e;
  let bob=0,talk=0,blink=false;
  if(!still){const br=Math.sin(t*1.45+ph);ps.lean+=.007*br;ps.hd+=.014*Math.sin(t*.8+ph*2);ps.a=[ps.a[0]+.014*br,ps.a[1]];ps.b=[ps.b[0]-.01*br,ps.b[1]];blink=((t+ph*2.3)%(3.1+(ph%1.7)))<.13;
    if(e==='laugh'){const g=.55+.45*Math.sin(t*1.25+ph);ps.lean+=.034*Math.sin(t*12.5)*g-.02;bob=.007*Math.sin(t*12.5)*g;ps.hd-=.1*g;ps.a=[ps.a[0],ps.a[1]+.05*Math.sin(t*12.5)*g]}
    if(e==='cry'){const g=Math.max(0,Math.sin(t*1.6+ph));bob=.004*Math.sin(t*9)*g;ps.hd+=.05*g;ps.lean+=.012*Math.sin(t*9)*g}
    if(S&&S.speaker===d.who&&o.v!=='b'&&e!=='laugh'){const on=Math.sin(t*1.9+ph)>-.72?1:0;talk=on*(.35+.65*Math.abs(Math.sin(t*8.6+Math.sin(t*2.7)*2)));ps.hd+=.022*Math.sin(t*4.1);if(!ps.hold||d.pose==='recite')ps.b=[ps.b[0]+.1*Math.max(0,Math.sin(t*1.7)),ps.b[1]+.3*Math.max(0,Math.sin(t*1.7))]}
    const p=d.pose;
    if(p==='type'){ps.a=[ps.a[0],ps.a[1]+.06*Math.sin(t*17)];ps.b=[ps.b[0],ps.b[1]+.06*Math.sin(t*13.3+1)];ps.hd+=.02*Math.sin(t*.6)}
    else if(p==='walk'||p==='run'){const c=t*(p==='run'?9:4.6)+ph,k=p==='run'?1.5:1;ps.l=[.42*k*Math.sin(c),-.28*k*(.5-.5*Math.cos(c+.6))];ps.m=[-.42*k*Math.sin(c),-.28*k*(.5+.5*Math.cos(c+.6))];ps.a=[-.4*k*Math.sin(c),.3*k];ps.b=[.4*k*Math.sin(c),.32*k];bob=.008*Math.abs(Math.sin(c));x+=f*(p==='run'?150:46)*(t-Math.min(T,9)*.45)}
    else if(p==='sing'){ps.lean+=.03*Math.sin(t*1.8);talk=.5+.5*Math.abs(Math.sin(t*2.6));ps.hd-=.04*Math.sin(t*.9)}
    else if(p==='knock'){const q=[.4,.66,.92].reduce((m,k)=>Math.max(m,Math.exp(-Math.pow((t-k)*14,2))),0);ps.a=[ps.a[0]+.12*q,ps.a[1]-.5*q]}
    else if(p==='point'){ps.a=[ps.a[0]+.05*Math.sin(t*5.2)*Math.exp(-t*.5),ps.a[1]]}
    else if(p==='read'||p==='readS'){ps.hd+=.03*Math.sin(t*.5+ph);const q=Math.exp(-Math.pow(((t+ph)%6.5-5)*3,2));ps.b=[ps.b[0]+.1*q,ps.b[1]+.12*q]}
    else if(p==='kettle'){ps.a=[ps.a[0]+.03*Math.sin(t*1.2),ps.a[1]]}
    if(d.act==='nod')ps.hd+=.13*Math.max(0,Math.sin(t*4.2))*Math.exp(-t*.5);
    if(d.act==='tremble'){x+=Math.sin(t*31)*d.h*.0025;ps.a=[ps.a[0]+.02*Math.sin(t*27),ps.a[1]]}
    if(d.act==='enter'){const q=1-ease(t/2);x-=f*d.h*1.1*q;if(q>.02){const c=t*4.6;ps.l=[lerp(ps.l[0],.42*Math.sin(c),q),lerp(ps.l[1],-.2,q)];ps.m=[lerp(ps.m[0],-.42*Math.sin(c),q),ps.m[1]];bob=.008*Math.abs(Math.sin(c))*q}}
    if(d.act==='turn'&&t>Math.min(T,6)*.45)f=-f}
  fig(P,d.C,x,d.y-bob*d.h,d.h,'stand',Object.assign({},o,{p:ps,f,e,blink,talk,hold:o.hold}))}
/* a figure that acts without belonging to a set's marks (used in the plates) */
function actFig(P,who,x,y,h,pose,o,act){o=o||{};if(!P.anim){fig(P,who,x,y,h,pose,o);return}P.cast.push({key:'free:'+x+':'+who,who:typeof who==='string'?who:'x',C:who,x,y,h,pose,o:Object.assign({f:1},o),act:act||'',ph:(hash(String(x)+pose)%628)/100,m:P.c.getTransform()})}
function flames(P,x0,x1,y,n,h0,h1,t,seed,o){o=o||{};const r=RNG(seed||5);for(let i=0;i<n;i++){const x=lerp(x0,x1,(i+r()*.8)/n),hh=lerp(h0,h1,r())*(.78+.3*Math.sin(t*(5+r()*4)+i*1.7)+.12*Math.sin(t*13+i)),w=(o.w||18)*(.8+r()*.5),sw=Math.sin(t*3.1+i)*w*.5;P.blob([[x-w,y],[x-w*.4+sw*.3,y-hh*.5],[x+sw,y-hh],[x+w*.5+sw*.3,y-hh*.55],[x+w,y]],[26+r()*22,94,54+r()*10],{sm:1,bs:o.bs||7,unlit:1,a:o.a||.86,max:40})}}
