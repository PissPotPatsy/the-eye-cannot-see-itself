'use strict';
/* ---------- paint engine: every picture is built from brush strokes and ink lines ---------- */
const W=1600,H=900,TAU=Math.PI*2,OVER=1.09;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
function RNG(s){let a=(s>>>0)||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const css=(c,a)=>'hsla('+(c[0]|0)+','+(c[1]|0)+'%,'+c[2].toFixed(1)+'%,'+(a==null?1:a)+')';
const mix=(a,b,t)=>[a[0]+((((b[0]-a[0])%360)+540)%360-180)*t,lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const FONT={doc:'"Special Elite","Courier New",monospace',book:'"IM Fell English","Iowan Old Style",Georgia,serif',cut:'"Cinzel","Trajan Pro",Georgia,serif',hand:'"Caveat","Segoe Script",cursive'};
const INK=[228,28,7];
let GRAIN,STREAK;
function makeTiles(){
  GRAIN=document.createElement('canvas');GRAIN.width=GRAIN.height=256;let g=GRAIN.getContext('2d'),d=g.createImageData(256,256),r=RNG(7);
  for(let i=0;i<d.data.length;i+=4){const v=128+(r()-.5)*150*(r()<.08?1.6:1);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);
  STREAK=document.createElement('canvas');STREAK.width=STREAK.height=512;g=STREAK.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,512,512);
  for(let i=0;i<1500;i++){const y=r()*512,x=r()*512,l=30+r()*190,v=r()<.5?255:0;g.strokeStyle='rgba('+v+','+v+','+v+','+(.03+r()*.09)+')';g.lineWidth=.6+r()*2.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y+(r()-.5)*10);g.stroke();if(x+l>512){g.beginPath();g.moveTo(x-512,y);g.lineTo(x+l-512,y);g.stroke()}}
}
class Painter{
  constructor(cv,seed){this.cv=cv;this.c=cv.getContext('2d');this.k=cv.width/W/OVER;this.r=RNG(seed);this.L=[];this.amb=1;this.sh=null;this.fx=[];this.cast=[];this.actors=[];this.anim=false;this.c.lineCap='round';this.c.lineJoin='round';this.cam(W/2,H/2,1)}
  R(a,b){return b==null?this.r()*a:a+this.r()*(b-a)}
  J(v){return(this.r()-.5)*2*v}
  cam(cx,cy,z){this.cx=cx;this.cy=cy;this.z=z;const k=this.k*z;this.c.setTransform(k,0,0,k,this.cv.width/2-cx*k,this.cv.height/2-cy*k);this.u=1/Math.pow(z,.6);
    const hw=W*OVER/2/z,hh=H*OVER/2/z;this.vx0=cx-hw;this.vx1=cx+hw;this.vy0=cy-hh;this.vy1=cy+hh}
  /* named camera or "x,y,z" */
  shot(cams,c){let v=cams[c]||cams.w||[800,450,1];if(typeof c==='string'&&/^-?\d/.test(c))v=c.split(',').map(Number);this.cam(v[0],v[1],v[2]||1);return v}
  px(x,y){const k=this.k*this.z;return[this.cv.width/2+(x-this.cx)*k,this.cv.height/2+(y-this.cy)*k,k]}
  /* a moving part: in the film it is repainted every animation frame with the time since the shot began; in a still it is drawn in its final state */
  act(fn){if(!this.anim){fn(this,1e3,1e3);return}this.actors.push({m:this.c.getTransform(),fn})}
  addFx(t,x,y,o){if(this.noFx)return;const p=this.px(x,y);this.fx.push(Object.assign({t,x:p[0],y:p[1],k:p[2]},o||{}))}
  light(x,y,r,g,h,t){this.L.push({x,y,r,g,h,t:t==null?.5:t})}
  lit(x,y,c){let g=this.amb,h=c[0],s=c[1];
    for(let i=0;i<this.L.length;i++){const L=this.L[i],dx=x-L.x,dy=y-L.y,d2=(dx*dx+dy*dy)/(L.r*L.r);if(d2<1){const f=(1-d2)*(1-d2);g+=L.g*f;if(L.h!=null){const d=(((L.h-h)%360)+540)%360-180,w=f*L.t;if(Math.abs(d)>95)s*=1-w*.7;else{h+=d*w;s+=w*10}}}}
    if(this.sh&&g<1){const w=(1-g)*this.sh[1],d=(((this.sh[0]-h)%360)+540)%360-180;if(Math.abs(d)>95)s*=1-w*.75;else{h+=d*w;s+=w*8}}
    return[h,clamp(s,0,100),clamp(c[2]*g,1,97)]}
  path(pts,sm,wob,closed){const c=this.c,w=wob==null?1.5*this.u:wob,n=pts.length,p=new Array(n);for(let i=0;i<n;i++)p[i]=[pts[i][0]+this.J(w),pts[i][1]+this.J(w)];c.beginPath();
    if(sm&&n>2){if(closed){c.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}}
      else{c.moveTo(p[0][0],p[0][1]);for(let i=1;i<n-1;i++){const a=p[i],b=p[i+1];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}c.lineTo(p[n-1][0],p[n-1][1])}}
    else{c.moveTo(p[0][0],p[0][1]);for(let i=1;i<n;i++)c.lineTo(p[i][0],p[i][1])}
    if(closed)c.closePath()}
  /* a painted shape: flat underpaint, then clipped brush strokes that take the scene's light */
  blob(pts,col,o){o=o||{};const c=this.c;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<pts.length;i++){const p=pts[i];if(p[0]<x0)x0=p[0];if(p[1]<y0)y0=p[1];if(p[0]>x1)x1=p[0];if(p[1]>y1)y1=p[1]}
    if(x1<this.vx0||x0>this.vx1||y1<this.vy0||y0>this.vy1)return;
    const un=o.unlit,base=un?col:this.lit((x0+x1)/2,(y0+y1)/2,col);c.globalAlpha=o.a==null?1:o.a;this.path(pts,o.sm,o.wob,true);c.fillStyle=css(base);c.fill();
    if(!o.flat){c.save();c.clip();const ax0=Math.max(x0,this.vx0),ax1=Math.min(x1,this.vx1),ay0=Math.max(y0,this.vy0),ay1=Math.min(y1,this.vy1);
      const bs=(o.bs||15)*this.u,n=clamp((ax1-ax0)*(ay1-ay0)/(bs*bs)*(o.n||1.15)*(this.dens||1),4,(o.max||460)*(this.dens||1))|0,dir=o.dir==null?-.45:o.dir,sp=o.sp==null?.8:o.sp,va=o.v==null?5:o.v,hv=o.hv==null?5:o.hv,sa=o.sa||.82;
      for(let i=0;i<n;i++){const x=this.R(ax0,ax1),y=this.R(ay0,ay1),cc=[col[0]+this.J(hv),col[1]+this.J(4),col[2]+this.J(va)];c.strokeStyle=css(un?cc:this.lit(x,y,cc),sa);c.lineWidth=bs*this.R(.45,1.15);
        const a=dir+this.J(sp),l=bs*this.R(.7,2.4),ex=Math.cos(a)*l,ey=Math.sin(a)*l;c.beginPath();c.moveTo(x-ex,y-ey);c.lineTo(x+ex,y+ey);c.stroke()}
      c.restore()}
    c.globalAlpha=1;if(o.out)this.ink(pts,{closed:1,sm:o.sm,a:o.out===true?.5:o.out,w:o.ow})}
  ink(pts,o){o=o||{};const c=this.c;c.strokeStyle=css(o.c||INK,o.a==null?.6:o.a);const w=(o.w||2.2)*this.u,n=o.p||2;for(let i=0;i<n;i++){c.lineWidth=w*this.R(.55,1.2);this.path(pts,o.sm,(o.wob==null?1.7:o.wob)*this.u,!!o.closed);c.stroke()}}
  line(x1,y1,x2,y2,o){this.ink([[x1,y1],[(x1+x2)/2,(y1+y2)/2],[x2,y2]],o)}
  rect(x,y,w,h,col,o){this.blob([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],col,o)}
  ell(x,y,rx,ry,col,o){o=o||{};const n=o.pn||10,p=[];for(let i=0;i<n;i++){const a=i/n*TAU+(o.rot||0);p.push([x+Math.cos(a)*rx,y+Math.sin(a)*ry])}this.blob(p,col,Object.assign({sm:1},o))}
  cap(x1,y1,x2,y2,w1,w2,col,o){const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a),ny=Math.cos(a),ex=Math.cos(a),ey=Math.sin(a);
    this.blob([[x1+nx*w1,y1+ny*w1],[x1-ex*w1*.8,y1-ey*w1*.8],[x1-nx*w1,y1-ny*w1],[x2-nx*w2,y2-ny*w2],[x2+ex*w2*.8,y2+ey*w2*.8],[x2+nx*w2,y2+ny*w2]],col,Object.assign({sm:1,dir:a,sp:.4,bs:9},o||{}))}
  /* vertical gradient laid in as bands of strokes */
  grad(x,y,w,h,a,b,o){o=o||{};const m=o.m||9;for(let i=0;i<m;i++)this.rect(x,y+h*i/m-2,w,h/m+4,mix(a,b,(i+.5)/m),Object.assign({dir:0,sp:.25,bs:26,wob:0,n:2.3,max:1100,v:2.2,hv:2},o))}
  glow(x,y,r,col,a){const c=this.c,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,css(col,a==null?.6:a));g.addColorStop(.4,css(col,(a==null?.6:a)*.35));g.addColorStop(1,css(col,0));c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.globalCompositeOperation='source-over'}
  /* light falling in a cone from a lamp */
  cone(x,y,x1,x2,yb,col,a){const c=this.c,g=c.createLinearGradient(0,y,0,yb);g.addColorStop(0,css(col,a));g.addColorStop(1,css(col,0));c.globalCompositeOperation='lighter';c.fillStyle=g;c.beginPath();c.moveTo(x-6,y);c.lineTo(x+6,y);c.lineTo(x2,yb);c.lineTo(x1,yb);c.closePath();c.fill();c.globalCompositeOperation='source-over'}
  pool(x,y,rx,ry,col,a){const c=this.c;c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,css(col,a));g.addColorStop(.55,css(col,a*.45));g.addColorStop(1,css(col,0));c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(-rx,-rx,rx*2,rx*2);c.restore()}
  wash(col,a,mode){const c=this.c;c.globalCompositeOperation=mode||'source-over';c.fillStyle=css(col,a);c.fillRect(this.vx0-9,this.vy0-9,this.vx1-this.vx0+18,this.vy1-this.vy0+18);c.globalCompositeOperation='source-over'}
  soft(x,y,r,col,a){const c=this.c,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,css(col,a));g.addColorStop(.6,css(col,a*.6));g.addColorStop(1,css(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
  shade(x,y,r0,r1,a){const c=this.c,g=c.createRadialGradient(x,y,r0,x,y,r1);g.addColorStop(0,'rgba(4,7,9,0)');g.addColorStop(1,'rgba(4,7,9,'+a+')');c.fillStyle=g;c.fillRect(this.vx0-9,this.vy0-9,this.vx1-this.vx0+18,this.vy1-this.vy0+18)}
  hatch(x,y,w,h,ang,gap,o){o=o||{};const c=this.c;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const d=Math.hypot(w,h),ca=Math.cos(ang),sa=Math.sin(ang);for(let t=-d;t<d;t+=gap*this.R(.7,1.3)){const mx=x+w/2-sa*t,my=y+h/2+ca*t;this.line(mx-ca*d,my-sa*d,mx+ca*d,my+sa*d,{a:o.a||.25,w:o.w||1.4,p:1,c:o.c})}c.restore()}
  text(s,x,y,size,o){o=o||{};const c=this.c;c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);c.font=(o.it?'italic ':'')+(o.wt||400)+' '+size+'px '+(o.f||FONT.doc);c.textAlign=o.al||'left';c.textBaseline=o.base||'alphabetic';if('letterSpacing'in c)c.letterSpacing=(o.ls||0)+'px';
    const col=o.c||INK,a=o.a==null?.88:o.a;if(o.cut){c.fillStyle=css([col[0],col[1],col[2]*.35],.8);c.fillText(s,size*.035,size*.05)}
    c.fillStyle=css(o.lit?this.lit(x,y,col):col,a);c.fillText(s,0,0);if(o.chalk){c.globalAlpha=.5;c.fillText(s,this.J(1.2),this.J(1.2))}c.restore();if('letterSpacing'in c)c.letterSpacing='0px'}
  para(s,x,y,size,maxW,o){o=o||{};const c=this.c,lh=(o.lh||1.32)*size;c.font=(o.it?'italic ':'')+(o.wt||400)+' '+size+'px '+(o.f||FONT.doc);const out=[];
    String(s).split('\n').forEach(par=>{let ln='';par.split(' ').forEach(w=>{const t=ln?ln+' '+w:w;if(c.measureText(t).width>maxW&&ln){out.push(ln);ln=w}else ln=t});out.push(ln)});
    out.forEach((l,i)=>this.text(l,x+(o.al==='center'?maxW/2:0),y+i*lh,size,Object.assign({},o,{rot:0})));return y+out.length*lh}
  finish(o){o=o||{};const c=this.c,cw=this.cv.width,ch=this.cv.height;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
    if(o.grade&&!o.bare){c.globalCompositeOperation='soft-light';c.fillStyle=css(o.grade,o.ga==null?.3:o.ga);c.fillRect(0,0,cw,ch)}
    c.globalCompositeOperation='overlay';c.globalAlpha=.34;c.fillStyle=c.createPattern(GRAIN,'repeat');c.fillRect(0,0,cw,ch);
    c.globalCompositeOperation='soft-light';c.globalAlpha=.6;c.fillStyle=c.createPattern(STREAK,'repeat');c.fillRect(0,0,cw,ch);
    c.globalCompositeOperation='source-over';c.globalAlpha=1;if(o.bare)return;const v=o.vig==null?.5:o.vig,g=c.createRadialGradient(cw/2,ch/2,ch*.42,cw/2,ch/2,ch*1.02);g.addColorStop(0,'rgba(3,6,8,0)');g.addColorStop(1,'rgba(3,6,8,'+v+')');c.fillStyle=g;c.fillRect(0,0,cw,ch)}
}
/* the small green light of the Lattice: painted, and registered so the player can make it breathe */
function eyeLight(P,x,y,s,on){s=s||1;P.ell(x,y,5*s,5*s,[150,10,12],{flat:1,unlit:1});if(on===0||on==='off')return;const a=on==null?1:on;P.ell(x,y,3.2*s,3.2*s,[142,80,62],{flat:1,unlit:1,a});P.glow(x,y,34*s,[140,85,52],.5*a);P.addFx('eye',x,y,{r:30*s,a})}
