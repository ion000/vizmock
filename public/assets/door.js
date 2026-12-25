/* 2枚目の図面：隠しコマンドで開く「響層」への入口
   公差 → 粗さ → 加工 → 図面 → ❚❚（完成品から白紙までさかのぼって、止める）
   ❚❚ の2本の線が、音叉の腕になり、鳴らすと2本の塔になる。
   絵は hero.js と同じく時刻だけで決まる：sheet(t) が2枚目の図面、city(t) が鳴らしたあと。 */
{
const $=id=>document.getElementById(id),KEY='vizmock.sheet2',TO='/kyousou/',SEQ=[3,2,1,0,4];
const btns=[...document.querySelectorAll('.vh-st button')],hp=$('hp'),cap=document.querySelector('.vh-cp');
const S=$('s2'),cv=$('s2').querySelector('canvas'),c=cv.getContext('2d');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),pr=(t,a,b)=>cl((t-a)/(b-a)),es=p=>p*p*(3-2*p),mix=(a,b,p)=>a+(b-a)*p;
const rgb=(a,b,p)=>`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],p)))})`;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const saved=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}},save=v=>{try{v?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}catch(e){}};

/* 響層の書体は、要る人にだけ読みこむ */
let fonts=false;function face(){if(fonts)return;fonts=true;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Dela+Gothic+One&text='+encodeURIComponent('0123456789層響へ')+'&display=swap';document.head.append(l)}

/* ---- コマンド ---- */
let n=0,at=0,tipT=0;
function mark(){btns.forEach((b,i)=>b.classList.toggle('lit',n>1&&SEQ.indexOf(i)<n));
  $('tbn').textContent=n>3||saved()?'2/2':'1/2'}
document.addEventListener('click',e=>{const i=btns.indexOf(e.target.closest?.('.vh-st button'));if(i<0)return;
  const now=performance.now();if(now-at>8000)n=0;at=now;
  n=i===SEQ[n]?n+1:i===SEQ[0]?1:0;mark();if(n>1)face();
  if(n===SEQ.length){if(hp.textContent!=='❚❚')e.stopPropagation();n=0;open()}
},true);
$('tb').onclick=()=>{if(saved())return open();cap.classList.add('tip');clearTimeout(tipT);tipT=setTimeout(()=>cap.classList.remove('tip'),7000)};

/* ---- 音叉の形（単位は mm）。腕の厚さ9・長さ130 の鋼で、計算上およそ 440 Hz になる ---- */
const A=9,L=130,GAP=14,ST=44,SW=8,RO=GAP/2+A,ALL=L+RO+ST;
let W,H,D,G,off=[0,0],from,t0=0,raf=0,mode='',snd=null;
function size(){W=S.clientWidth;H=S.clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;
  const m=W<=760,top=m?92:96,bot=m?H-318:H-66,u=(bot-top)/ALL;G={m,u,cx:W/2,y0:top,yU:top+L*u}}
function forkPath(p,u,cx,y0){const o=(GAP/2+A)*u,i=GAP/2*u,s=SW/2*u,yU=y0+L*u,a=Math.asin(s/o),yS=yU+Math.cos(a)*o,yE=y0+ALL*u;
  p.moveTo(cx-i,y0);p.lineTo(cx-o,y0);p.lineTo(cx-o,yU);p.arc(cx,yU,o,Math.PI,Math.PI/2+a,true);p.lineTo(cx-s,yE-s);p.arc(cx,yE-s,s,Math.PI,0,true);p.lineTo(cx+s,yS);
  p.arc(cx,yU,o,Math.PI/2-a,0,true);p.lineTo(cx+o,y0);p.lineTo(cx+i,y0);p.lineTo(cx+i,yU);p.arc(cx,yU,i,0,Math.PI);p.closePath()}
const forkLen=u=>(2*L+Math.PI*(GAP/2)+Math.PI*RO+2*ST+2*L+2*A)*u;

/* ---- 1. 図面 ---- */
const INK=[10,28,71],BL='#8fb3ff',TX='#cfdcff';
function grid(R,amp){c.strokeStyle='rgba(143,179,255,.085)';c.lineWidth=1;c.beginPath();const q=28,ox=((off[0]%q)+q)%q+.5,oy=((off[1]%q)+q)%q+.5,mx=G.cx,my=G.y0+40;
  const pt=(x,y,f)=>{if(amp){const dx=x-mx,dy=y-my,d=Math.hypot(dx,dy)||1,k=(d-R)/60,s=amp*Math.exp(-k*k)*Math.cos(k*3);x+=dx/d*s;y+=dy/d*s}f?c.moveTo(x,y):c.lineTo(x,y)};
  const st=amp?14:1e5;
  for(let x=ox;x<W;x+=q)for(let y=0,f=1;y<H+st;y+=st,f=0)pt(x,Math.min(y,H),f);
  for(let y=oy;y<H;y+=q)for(let x=0,f=1;x<W+st;x+=st,f=0)pt(Math.min(x,W),y,f);c.stroke()}
function arrow(x,y,a){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(0,0);c.lineTo(-10,-3.4);c.lineTo(-10,3.4);c.fill();c.restore()}
function line(...p){c.beginPath();for(let i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[i],p[i+1]);c.stroke()}
function sheet(t,r=-1){ // r：鳴らしてからの秒（鳴らす前は -1）
  const u=G.u,cx=G.cx,k=es(pr(t,.25,1.25)),bg=es(pr(t,0,.45));
  c.fillStyle=`rgba(${INK},${bg})`;c.fillRect(0,0,W,H);c.globalAlpha=bg;
  grid(r>0?r*620:0,r>0?15*Math.exp(-r*.9):0);
  // 輪郭線と中心マーク
  const f=es(pr(t,1.3,2)),q=20;c.globalAlpha=f;c.strokeStyle=BL;c.lineWidth=1.6;c.strokeRect(q,q,W-2*q,H-2*q);
  line(cx,6,cx,q+10);line(cx,H-6,cx,H-q-(G.m?0:10));line(6,H/2,q+10,H/2);line(W-6,H/2,W-q-10,H/2);
  // 中心線（鳴らしたあと、これが都市の「芯」になる）
  const ce=es(pr(t,1.1,1.8));c.globalAlpha=1;if(ce>0){c.lineWidth=1.5;c.setLineDash([18,4,3,4]);line(cx,G.y0-26,cx,G.y0-26+(ALL*u+44)*ce);c.setLineDash([])}
  // 音叉：❚❚ の2本が飛んできて、腕になる
  const sh=r>0?Math.sin(r*150)*3.2*Math.exp(-r*1.5):0,fill=1-es(pr(t,1.5,2.1));
  c.fillStyle='#fff';c.globalAlpha=mix(.12,1,fill);
  for(const s of[-1,1]){const x=mix(from.x+s*from.d,cx+s*(GAP+A)/2*u,k),y=mix(from.y,G.y0+L*u/2,k)-Math.sin(k*Math.PI)*40,w=mix(from.w,A*u,k),h=mix(from.h,L*u,k);c.fillRect(x-w/2+s*sh*.5,y-h/2,w,h)}
  c.globalAlpha=1;const o=es(pr(t,1.15,2));
  if(o>0){const p=new Path2D;forkPath(p,u,cx,G.y0);c.strokeStyle='#fff';c.lineWidth=3;c.lineJoin='round';const l=forkLen(u);if(o<1)c.setLineDash([l*o,l]);
    if(sh){c.globalAlpha=.4;for(const s of[-1,1]){c.save();c.translate(s*sh,0);c.stroke(p);c.restore()}c.globalAlpha=1}c.stroke(p);c.setLineDash([])}
  // 寸法
  const d=es(pr(t,1.9,2.5))*(r>0?1-es(pr(r,.2,.8)):1);if(d<=0)return;
  c.globalAlpha=d;c.strokeStyle=c.fillStyle=BL;c.lineWidth=1.4;c.font='700 17px "Zen Kaku Gothic New","Hiragino Sans","Noto Sans JP",sans-serif';c.textAlign='center';
  const xl=cx-RO*u,xr=cx+RO*u,xi=cx+GAP/2*u,dx=xl-46,yU=G.yU;
  line(xl-6,G.y0,dx-8,G.y0);line(xl-6,yU,dx-8,yU);line(dx,G.y0,dx,yU);arrow(dx,G.y0,-Math.PI/2);arrow(dx,yU,Math.PI/2);
  const yt=G.y0-24;line(xi,G.y0-6,xi,yt-8);line(xr,G.y0-6,xr,yt-8);line(xi-17,yt,xi,yt);line(xr+48,yt,xr,yt);arrow(xi,yt,0);arrow(xr,yt,Math.PI);
  const yn=G.y0+L*u*.34,xn=xr+34;line(xr,yn+26,xn,yn,xn+92,yn);arrow(xr,yn+26,Math.atan2(26,-34));
  c.fillStyle=TX;c.fillText('9',xr+32,yt-7);c.save();c.translate(dx-8,(G.y0+yU)/2);c.rotate(-Math.PI/2);c.fillText('130',0,0);c.restore();
  c.fillStyle='#fff';c.fillText('440 Hz',xn+46,yn-8);c.globalAlpha=1}

/* ---- 2. 都市：2本の腕がそのまま塔になり、そのあいだを昇っていく ---- */
const FOG=[198,203,197],DK=[20,24,24],LT=[232,234,227],WARM='rgb(255,190,110)';
const rnd=(a,b)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const TW=[];for(let i=0;i<34;i++){const s=.05+.62*Math.pow(rnd(i,1),1.4),sd=i%2?1:-1;TW.push({s,x:sd*(1.6+rnd(i,2)*(i<16?9:95)),w:3+rnd(i,3)*9,id:i+10})}
TW.push({s:1,x:-(GAP+A)/2,w:A,id:1,main:1},{s:1,x:(GAP+A)/2,w:A,id:2,main:1});TW.sort((a,b)=>a.s-b.s);
const FH=1.15,ALT=190,END=417;
const zoom=r=>Math.exp(Math.log(Math.max(6,W*.46/(GAP*G.u)))*es(pr(r,1.5,4.3))),rise=r=>{const p=pr(r,1.7,7);return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2};
/* 塔の壁。6階ぶんを一つの区画にして、回廊・ペンの陰影・張り出し・小窓のどれかを描く */
function wall(T,x0,w,fh,o,yb,in_,far,body,edge){
  const lo=1-pr(fh,5,11),hi=1-lo,B=6*fh,xi=in_>0?x0+w:x0,dk=rgb(DK,FOG,cl(far*.72-.02)),a=1-far*.55;
  const g=c.createLinearGradient(xi,0,xi-in_*Math.min(w,W*.5),0);g.addColorStop(0,'rgba(232,234,227,.13)');g.addColorStop(.3,'rgba(232,234,227,0)');g.addColorStop(1,'rgba(5,7,7,.28)');c.fillStyle=g;c.fillRect(x0,-2,w,yb+2);
  c.fillStyle=edge;c.strokeStyle=edge;
  if(lo>0){c.globalAlpha=.32*lo;for(let i=Math.floor((o-yb)/fh);i<=o/fh+1;i++)c.fillRect(x0,o-i*fh,w,.8)}
  if(hi>0)for(let i=Math.floor((o-yb)/B)-1;i<=o/B+1;i++){
    const h=rnd(T.id,i),h2=rnd(i,T.id+77),h3=rnd(i+9,T.id+31),y=o-i*B,top=y-B; if(top>yb)continue;
    // 床：区画の境は太く、途中の階は切れ切れに
    c.fillStyle=edge;c.globalAlpha=.75*a*hi;c.fillRect(x0,y-fh*.12,w,Math.max(1,fh*.07));
    for(let j=1;j<6;j++){const q=rnd(i*7+j,T.id+5),l=w*(.15+q*.7);c.globalAlpha=.3*a*hi;c.fillRect(in_>0?x0+w-l:x0,y-j*fh,l,.9)}
    if(h<.34){ // 回廊：深い影と、細い柱と、手すり
      const n=h<.14?3:2,hh=fh*(n+.2),yy=y-fh*(1+Math.floor(h2*(5-n)))-hh+fh;c.globalAlpha=.85*hi;c.fillStyle=rgb([6,8,8],FOG,cl(far*.72));c.fillRect(x0,yy,w,hh);
      c.fillStyle=edge;c.globalAlpha=.55*a*hi;c.fillRect(x0,yy+hh,w,1);c.globalAlpha=.4*a*hi;c.fillRect(x0,yy+hh-fh*.36,w,.9);
      const pw=fh*(2.2+h3*3);for(let k=1;k*pw<Math.min(w,W);k++){c.globalAlpha=.34*a*hi;c.fillRect(xi-in_*k*pw,yy,Math.max(1,fh*.13),hh)}}
    else if(h<.66){ // ペンの陰影：縦の線を、むらのある間隔と長さで
      const st=Math.max(3.2,fh*.3),m=Math.min(110,Math.min(w,W*.6)/st);c.globalAlpha=.2*a*hi;for(let k=0;k<m;k++){const q=rnd(k,i*13+T.id);if(q<.35)continue;const l=B*(.2+q*.75);c.fillRect(xi-in_*(k*st+q*st),top+(B-l)*rnd(k+3,i),.9,l)}}
    else if(h<.8){ // 小窓：ひとかたまりだけ
      const n=2+Math.floor(h2*3),m=3+Math.floor(h3*8),q0=.6+h2*3;for(let r=0;r<n;r++)for(let k=0;k<m;k++){if(rnd(k+r*17,i+T.id)<.4)continue;const x=xi-in_*(q0+k*.95)*fh;if(x<x0||x>x0+w-fh*.3)continue;c.globalAlpha=.42*a*hi;c.fillRect(x,y-(r+1)*fh+fh*.25,fh*.26,fh*.5)}}
    // 張り出し：あいだの空きへ突き出た部屋と、その下の支え
    if(h3<.5){const bw=fh*(.8+h2*3.4),bh=fh*(1+Math.floor(h*3)),yy=y-fh*(1+h2*2)-bh,xx=in_>0?xi-2:xi-bw+2;c.globalAlpha=hi;c.fillStyle=dk;c.fillRect(xx,yy,bw,bh);
      c.strokeStyle=dk;c.lineWidth=Math.max(1,fh*.14);line(xi,yy+bh+fh*1.3,xi+in_*bw*.8,yy+bh);
      c.fillStyle=edge;c.globalAlpha=.75*a*hi;c.fillRect(xx,yy,bw,Math.max(1,fh*.05));c.globalAlpha=.3*a*hi;c.fillRect(xx,yy+bh*.55,bw,.9);c.fillRect(in_>0?xx+bw-1:xx,yy,1,bh);
      if(h2>.55)lamp(xi+in_*bw*.55,yy+bh*.32,fh,a*hi)}
    if(h2>.86)lamp(xi-in_*fh*(.7+h*3),y-fh*2.4,fh,a*hi)}
  // 縦に走る管
  for(let k=0;k<3;k++){const x=xi-in_*w*(.05+rnd(T.id,900+k)*.5),q=Math.max(1,fh*(.08+.12*k*hi));c.globalAlpha=.8;c.fillStyle=dk;c.fillRect(x,-2,q,yb+2);c.fillStyle=edge;c.globalAlpha=.34*a;c.fillRect(x+q,-2,.9,yb+2)}
  c.globalAlpha=.75*a;c.fillStyle=edge;c.fillRect(in_>0?xi-1.3:xi,-2,1.3,yb+2);c.globalAlpha=1}
function lamp(x,y,fh,a){const r=cl(fh*.07,.8,3);c.fillStyle=WARM;c.globalAlpha=.16*a;c.beginPath();c.arc(x,y,r*4.5,0,7);c.fill();c.globalAlpha=a;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle=WARM}
let grain;
function mkGrain(){const g=document.createElement('canvas');g.width=g.height=180;const x=g.getContext('2d'),d=x.createImageData(180,180);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=26}x.putImageData(d,0,0);grain=c.createPattern(g,'repeat')}
function city(r){
  const z=zoom(r),alt=ALT*rise(r),cx=G.cx,u=G.u,vy=mix(G.y0+L*u*.5,H*.5,es(pr(r,1.5,3.5)));
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#d9dcd6');g.addColorStop(1,'#9ca29c');c.fillStyle=g;c.fillRect(0,0,W,H);
  // 芯：図面の中心線だったもの
  const cw=1.5+1.5*Math.log(z);c.fillStyle=rgb(DK,FOG,.35);c.fillRect(cx-cw/2,0,cw,H);
  let prev=0;
  for(const T of TW){const k=1+(z-1)*T.s,X=cx+T.x*u*k,w=T.w*u*k*(T.main?1:.8),fh=FH*u*k,x0=X-w/2;
    if(!T.main&&prev<T.s-.12){prev=T.s;c.fillStyle='rgba(206,211,205,.16)';c.fillRect(0,0,W,H)}
    if(x0>W+80||x0+w<-80)continue;
    const far=T.main?0:1-T.s,body=rgb(DK,FOG,T.main?.06:cl(.22+far*.72)),edge=rgb(LT,FOG,cl(far*1.1)),scr=alt*u*k,in_=T.x<0?1:-1;
    const yb=Math.min(H,T.main?vy+(G.yU-vy)*k+scr:H+9);if(yb<0)continue;
    c.fillStyle=body;c.fillRect(x0,-2,w,yb+2);
    wall(T,x0,w,fh,vy+scr,yb,in_,far,body,edge)}
  // 腕の付け根（U と柄）は、足もとへ遠ざかる
  const yB=vy+(G.y0-vy)*z+alt*u*z;c.save();c.beginPath();c.rect(0,vy+(G.yU-vy)*z+alt*u*z-1,W,H*30);c.clip();const p=new Path2D;forkPath(p,u*z,cx,yB);c.fillStyle=rgb(DK,FOG,.06);c.fill(p);c.strokeStyle=rgb(LT,FOG,0);c.globalAlpha=.7;c.lineWidth=1.4;c.stroke(p);c.restore();
  // 塔のあいだに架かる橋と綱
  const fh=FH*u*z,sc=alt*u*z,xa=cx-GAP/2*u*z,xb=cx+GAP/2*u*z;
  for(let i=Math.floor((vy-H+sc)/fh)-2;i<(vy+sc)/fh+2;i++){const h=rnd(i,501);if(i<5||h>.13)continue;const y=vy-i*fh+sc,th=fh*(.35+h*4);if(y>vy+(G.yU-vy)*z+sc-fh*4)continue;
    if(h<.075){const sl=(h-.037)*fh*20;c.fillStyle=rgb(DK,FOG,.16);c.beginPath();c.moveTo(xa,y);c.lineTo(xb,y+sl);c.lineTo(xb,y+sl+th);c.lineTo(xa,y+th);c.fill();c.strokeStyle=rgb(LT,FOG,.1);c.globalAlpha=.7;c.lineWidth=Math.max(.7,fh*.035);line(xa,y,xb,y+sl);
      if(fh>9){c.lineWidth=Math.max(.6,fh*.025);line(xa,y-fh*.32,xb,y+sl-fh*.32);for(let j=1;j<12;j++){const q=j/12;line(mix(xa,xb,q),y+sl*q-fh*.32,mix(xa,xb,q),y+sl*q)}}c.globalAlpha=1}
    else{c.strokeStyle=rgb(DK,FOG,.3);c.lineWidth=Math.max(.6,fh*.04);c.beginPath();c.moveTo(xa,y);c.quadraticCurveTo(cx,y+fh*(1+h*20),xb,y-fh*h*12);c.stroke()}}
  // いちばん手前を、速く通りすぎる梁
  const nr=es(pr(z,3,7));if(nr){const f2=fh*1.9,s2=sc*1.9;for(let i=Math.floor((vy-H+s2)/f2)-3;i<(vy+s2)/f2+3;i++){if(rnd(i,733)>.055)continue;const y=vy-i*f2+s2,th=f2*(.5+rnd(i,734)*.9);c.globalAlpha=nr;c.fillStyle='#0b0e0e';c.fillRect(0,y,W,th);c.fillStyle='#e8eae3';c.globalAlpha=nr*.5;c.fillRect(0,y,W,1.4);c.globalAlpha=nr*.28;for(let x=(rnd(i,735)*90);x<W;x+=f2*1.7)c.fillRect(x,y,1.2,th)}c.globalAlpha=1}
  // 霧とざらつき
  const v=c.createRadialGradient(cx,H*.42,H*.1,cx,H*.5,Math.max(W,H)*.72);v.addColorStop(0,'rgba(214,218,212,.30)');v.addColorStop(.45,'rgba(150,156,150,0)');v.addColorStop(1,'rgba(12,15,15,.42)');c.fillStyle=v;c.fillRect(0,0,W,H);
  if(!grain)mkGrain();c.save();c.translate(-Math.floor(r*24)%7*23,-Math.floor(r*24)%5*31);c.fillStyle=grain;c.fillRect(0,0,W+180,H+180);c.restore()}
function rung(r){ // 図面の上を音の輪が広がり、輪の内側から都市に変わる
  const R=es(pr(r,.55,2.3))*Math.hypot(W,H)*1.02,mx=G.cx,my=G.y0+L*G.u*.35;
  if(R<Math.hypot(W,H))sheet(9,r);
  if(R>0){c.save();c.beginPath();c.arc(mx,my,R,0,7);c.clip();city(r);c.restore();
    c.strokeStyle='#fff';for(let i=0;i<4;i++){const q=R+i*(26+R*.03);c.globalAlpha=(1-i*.24)*(1-pr(r,1.6,2.4));c.lineWidth=3-i*.6;c.beginPath();c.arc(mx,my,q,0,7);c.stroke()}c.globalAlpha=1}
  const fg=es(pr(r,6.6,7.5));if(fg){c.fillStyle=`rgba(${FOG},${fg*.55})`;c.fillRect(0,0,W,H)}
  $('s2n').style.opacity=es(pr(r,2.6,3.3))*(1-es(pr(r,7.2,7.8)));$('s2f').textContent=Math.max(1,Math.round(END*rise(r)))}

/* ---- 音：響層の音叉と同じ倍音（js/12-audio.js の fork）。押すまで一切鳴らさない ---- */
function strike(){try{const x=new(window.AudioContext||window.webkitAudioContext),o=x.createGain(),t=x.currentTime+.02;o.gain.value=.5;o.connect(x.destination);snd=[x,o];
  for(const[f,a,d]of[[440,.5,4.6],[440.62,.13,3.6],[880.6,.055,1.7],[2759,.1,.35],[220.2,.1,1.7],[5310,.03,.1],[1322,.022,.8]]){const s=x.createOscillator(),g=x.createGain();s.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.005);g.gain.setTargetAtTime(0,t+.005,d);s.connect(g).connect(o);s.start(t);s.stop(t+10)}
  // 昇るときの風
  const b=x.createBuffer(1,x.sampleRate*3,x.sampleRate),q=b.getChannelData(0);let l=0;for(let i=0;i<q.length;i++)q[i]=(l=l*.985+(Math.random()*2-1)*.015)*9;
  const s=x.createBufferSource(),f=x.createBiquadFilter(),g=x.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.Q.value=.7;f.frequency.setValueAtTime(90,t);f.frequency.exponentialRampToValueAtTime(620,t+4.4);f.frequency.exponentialRampToValueAtTime(110,t+7.6);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+4.4);g.gain.linearRampToValueAtTime(0,t+8.2);s.connect(f).connect(g).connect(o);s.start(t);s.stop(t+8.4)}catch(e){snd=null}}
function hush(){if(!snd)return;const[x,o]=snd;snd=null;try{o.gain.setTargetAtTime(0,x.currentTime,.12);setTimeout(()=>x.close(),700)}catch(e){}}

/* ---- 進行 ---- */
function frame(now){const t=(now-t0)/1000;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
  if(mode==='sheet'){sheet(t);if(t>2.2)ready();if(t>2.8)return}
  else if(mode==='ring'){rung(t);if(t>7.1)done();if(t>8.4)return}else return;
  raf=requestAnimationFrame(frame)}
function go(m,skip=0){cancelAnimationFrame(raf);mode=m;t0=performance.now()-skip*1000;raf=requestAnimationFrame(frame)}
function ready(){if(S.classList.contains('ready'))return;S.classList.add('ready');setTimeout(()=>mode==='sheet'&&$('ring').focus({preventScroll:true}),80)}
function open(){if(!S.hidden)return;scrollTo({top:0,behavior:'instant'});document.documentElement.classList.add('s2o');S.hidden=false;S.className='';face();$('s2n').style.opacity=0;S.focus({preventScroll:true});size();
  const b=hp.getBoundingClientRect(),h=document.querySelector('header.vh').getBoundingClientRect();off=[h.left,h.top];from={x:b.left+b.width/2,y:b.top+b.height/2,d:5.5,w:5,h:13};
  go('sheet',still?2.4:0)}
function ring(q){if(mode!=='sheet')return;save(true);S.classList.remove('ready');if(q)strike();if(still){done();return}go('ring')}
// 題名画面の絵へ溶けてから、本物の響層へ移る。通信が遅いときのために、自分で押せるボタンも出す
let leave=0;const enter=()=>{location.href=TO};
function done(){if(S.classList.contains('done'))return;S.classList.add('done');save(true);show();leave=setTimeout(enter,1900);setTimeout(()=>$('s2g').focus({preventScroll:true}),60)}
function shut(){clearTimeout(leave);cancelAnimationFrame(raf);mode='';hush();S.hidden=true;S.className='';document.documentElement.classList.remove('s2o');show();hp.focus({preventScroll:true})}
function show(){const v=saved();if(v)face();$('k3').hidden=!v;mark()}
$('ring').onclick=()=>ring(1);$('mute').onclick=()=>ring(0);$('back1').onclick=shut;$('s2g').onclick=enter;$('k3').onclick=enter;
// 響層から「戻る」で帰ってきたとき、2枚目を閉じておく
addEventListener('pageshow',e=>{if(e.persisted&&!S.hidden)shut()});
cv.onclick=e=>{if(mode==='ring')done();else if(mode==='sheet'&&S.classList.contains('ready')&&Math.abs(e.clientX-G.cx)<RO*G.u+18&&e.clientY>G.y0-10&&e.clientY<G.y0+ALL*G.u+10)ring(1)};
addEventListener('keydown',e=>{if(S.hidden)return;if(e.key==='Escape')shut();
  if(e.key==='Tab'){const f=[...S.querySelectorAll('button')].filter(b=>getComputedStyle(b).visibility==='visible'),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length]?.focus()}});
addEventListener('resize',()=>{if(S.hidden)return;size();if(S.classList.contains('ready'))go('sheet',2.4)});
show();
}
