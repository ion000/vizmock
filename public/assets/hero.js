/* vizmock  © 2026 Kazuki Suzawa. All rights reserved. */
/* 入り口のいちばん上の動く図：1本の段付き軸が「図面 → 加工 → 粗さ → 公差」と進む。
   絵はすべて時刻 t（秒）だけで決まる（draw(t)）。止める・場面へ飛ぶは t を変えるだけ。 */
{
const svg=document.getElementById('hs'),$=id=>document.getElementById(id);
const CY=205,XA=150,XB=300,XC=540,R1=75,RM=62,R2=50;      // 軸の形（1mm＝5、φ30×30 と φ20×48）
const T=[0,5.4,10.4,14.4,19.8],STILL=[5,9.2,13.2,18.5];  // 場面の始まりと、止めて見せるときの時刻
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),pr=(t,a,b)=>cl((t-a)/(b-a)),es=p=>p*p*(3-2*p);
const win=(t,a,b,f=.4)=>es(pr(t,a,a+f))*(1-es(pr(t,b-f,b)));
const set=(id,o)=>{const e=$(id);for(const k in o)e.setAttribute(k,o[k])};
const ln=(x1,y1,x2,y2,c='th',x='')=>`<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${x}/>`;
const tx=(x,y,s,c='',a='middle')=>`<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
const AR='marker-start="url(#ha)" marker-end="url(#ha)"';

// 粗さの断面（送りの山と、小さな乱れ）
const prof=x=>7*Math.abs(Math.sin(x*.16))+2.6*Math.sin(x*.71+1)+1.6*Math.sin(x*1.37);
let pf='';for(let x=-90;x<=260;x+=1.5)pf+=`${pf?'L':'M'}${x},${(-prof(x)).toFixed(2)}`;
const LX=586,LY=92,LR=76,RX=476;

svg.innerHTML=`<defs>
<linearGradient id="hm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa0b4"/><stop offset=".28" stop-color="#f2f6fb"/><stop offset=".55" stop-color="#b3c0d0"/><stop offset="1" stop-color="#5d6d82"/></linearGradient>
<linearGradient id="hc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3d63"/><stop offset=".3" stop-color="#5a6f9c"/><stop offset="1" stop-color="#1a2747"/></linearGradient>
<marker id="ha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,1.8L10,5L0,8.2Z" fill="#8fb3ff"/></marker>
<marker id="hz" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,1.8L10,5L0,8.2Z" fill="#fff"/></marker>
<clipPath id="hl"><circle cx="${LX}" cy="${LY}" r="${LR}"/></clipPath></defs>
<g id="h-me"><rect id="h-s1" fill="url(#hm)"/><rect id="h-s2" fill="url(#hm)"/><rect id="h-s3" fill="url(#hm)"/><g id="h-st" stroke="#3d4d66" stroke-width="1.3">${'<line/>'.repeat(18)}</g></g>
<g id="h-ch"><rect x="66" y="${CY-112}" width="70" height="224" rx="7" fill="url(#hc)"/><rect x="126" y="${CY-R1-24}" width="50" height="24" rx="2" fill="#3f527e"/><rect x="126" y="${CY+R1}" width="50" height="24" rx="2" fill="#22325a"/></g>
<line id="h-cl" class="ce" x1="126" y1="${CY}" x2="566" y2="${CY}"/>
<path id="h-ou" class="ou" pathLength="1" stroke-dasharray="1 1" d="M${XA},${CY+R1}V${CY-R1}H${XB}V${CY-R2}H${XC}V${CY+R2}H${XB}V${CY+R1}Z"/>
<line id="h-sh" class="ou" x1="${XB}" x2="${XB}"/>
<circle id="h-pe" r="5" fill="#fff"/>
<g id="h-d1">${ln(XA-6,CY-R1,98,CY-R1)}${ln(XA-6,CY+R1,98,CY+R1)}${ln(106,CY-R1,106,CY+R1,'th',AR)}<text transform="translate(97 ${CY}) rotate(-90)" text-anchor="middle">φ30</text></g>
<g id="h-d2">${ln(XC+6,CY-R2,598,CY-R2)}${ln(XC+6,CY+R2,598,CY+R2)}${ln(590,CY-R2,590,CY+R2,'th',AR)}<text transform="translate(581 ${CY}) rotate(-90)" text-anchor="middle">φ20</text></g>
<g id="h-d3">${ln(XB,CY+R1+6,XB,325)}${ln(XC,CY+R2+6,XC,367)}${ln(XA,CY+R1+6,XA,367)}${ln(XB,317,XC,317,'th',AR)}${ln(XA,359,XC,359,'th',AR)}${tx(420,309,'48')}${tx(345,351,'78')}</g>
<g id="h-cp" fill="none" stroke="#ffb547" stroke-width="2.6" stroke-linecap="round">${'<path d="M0,0q5,-8 10,-1q5,7 10,0"/>'.repeat(16)}</g>
<g id="h-to"><rect x="10" y="-104" width="36" height="84" rx="3" fill="#2f6bff"/><path d="M0,0L10,-23H46L32,0Z" fill="#ffb547"/><path d="M98,-62H62M70,-67L61,-62L70,-57" fill="none" stroke="#ffb547" stroke-width="2.6"/></g>
<g id="h-ra"><path class="sy" d="M312,${CY-R2-17}L322,${CY-R2}L344,${CY-R2-38}H408M312,${CY-R2-17}H332"/>${tx(348,CY-R2-18,'Ra 1.6','sm','start')}</g>
<g id="h-le"><g><circle cx="${RX}" cy="${CY-R2}" r="11" class="sy"/><path class="th" d="M${RX+3},${CY-R2-11}L${LX-62},${LY-44}M${RX+10},${CY-R2+4}L${LX-28},${LY+71}"/>
<g clip-path="url(#hl)"><circle cx="${LX}" cy="${LY}" r="${LR}" fill="#0a1c47"/><g transform="translate(${LX-LR} ${LY+22}) scale(1 1.9)"><g id="h-pr"><path d="${pf}V60H-90Z" fill="#aebccd"/><path d="${pf}" fill="none" stroke="#ff8a66" stroke-width="3" vector-effect="non-scaling-stroke"/></g></g><g id="h-sty"><path d="M-9,-30L0,0L9,-30V-74H-9Z" fill="#fff"/></g></g>
<circle cx="${LX}" cy="${LY}" r="${LR}" fill="none" stroke="#fff" stroke-width="3"/></g></g>
<g id="h-tl"><rect class="zo" x="${XB}" y="${CY-R2-10}" width="${XC-XB}" height="20"/><rect class="zo" x="${XB}" y="${CY+R2-10}" width="${XC-XB}" height="20"/><path id="h-ac" fill="none" stroke-width="4" stroke-linecap="round"/>
<g id="h-ok"><rect x="562" y="${CY-23}" width="104" height="46" rx="23"/>${tx(614,CY+7,'合格','vd')}</g></g>
<g id="h-fr"><g fill="#0a1c47" stroke="#fff" stroke-width="2"><rect x="390" y="50" width="42" height="34"/><rect x="432" y="50" width="66" height="34"/></g><path transform="translate(398 54) scale(1.08)" fill="none" stroke="#fff" stroke-width="1.8" d="M6.5,12a5.5,5.5 0 1,0 11,0a5.5,5.5 0 1,0 -11,0M3 21L11 3M13 21L21 3"/>${tx(465,73,'0.02','sm')}<path id="h-fa" stroke="#fff" stroke-width="2" marker-end="url(#hz)"/></g>`;

const stripes=[...$('h-st').children],chips=[...$('h-cp').children];
// 削る動き：1回目 r75→62、戻る、2回目 62→50
const A=6.3,B=7.8,C=8.2,D=9.8;
const tool=t=>t<A?[XC+46-34*es(pr(t,5.5,A)),CY-RM,0]:t<B?[XC+12-(XC+12-XB)*pr(t,A,B),CY-RM,1]:t<C?[XB+(XC+12-XB)*es(pr(t,B,C)),CY-RM-20*Math.sin(Math.PI*pr(t,B,C))+(RM-R2)*es(pr(t,B+.2,C)),0]:t<D?[XC+12-(XC+12-XB)*pr(t,C,D),CY-R2,1]:[XB+70*es(pr(t,D,D+.5)),CY-R2-90*es(pr(t,D,D+.5)),0];
const wave=(x,a)=>a*(.62*Math.sin((x-XB)*.034+.6)+.38*Math.sin((x-XB)*.081+2));

function draw(t){
  const op=(id,v)=>$(id).setAttribute('opacity',v.toFixed(3)),out=1-es(pr(t,T[4]-.6,T[4]-.05));
  // 1 図面
  const p=es(pr(t,.5,2.2)),me=es(pr(t,T[1],T[1]+.6));
  set('h-cl',{x2:126+440*es(pr(t,0,.6))});op('h-cl',out);
  set('h-ou',{'stroke-dashoffset':(1-p).toFixed(4)});
  op('h-ou',out*(1-.55*win(t,T[1],D+.5)-.6*es(pr(t,T[3],T[3]+.5))));
  set('h-sh',{y1:CY-R2,y2:CY-R2+2*R2*es(pr(t,1.9,2.3))});op('h-sh',t<1.9?0:out*(1-.55*win(t,T[1],D+.5)-.6*es(pr(t,T[3],T[3]+.5))));
  const l=$('h-ou').getTotalLength(),pt=$('h-ou').getPointAtLength(l*p);set('h-pe',{cx:pt.x,cy:pt.y});op('h-pe',p>0&&p<1?1:0);
  [2,2.3,2.6].forEach((a,i)=>op('h-d'+(i+1),es(pr(t,a,a+.4))*(1-es(pr(t,T[1]-.1,T[1]+.3)))));
  // 2 加工
  const [x,y,cut]=tool(t),x1=t<A?XC:t<B?cl(x,XB,XC):XB,x2=t<C?XC:t<D?cl(x,XB,XC):XB;
  const segs=[[78,x1,R1],[x1,x2,RM],[x2,XC,R2]],ch=1-es(pr(t,T[2]-.5,T[2]));if(ch<=0)segs[0]=[XA,XB,R1];
  segs.forEach(([a,b,r],i)=>{const w=Math.max(0,b-a);set('h-s'+(i+1),{x:a,y:CY-r,width:w,height:2*r});
    const spin=t*7*ch;for(let k=0;k<6;k++){const th=(spin+k*Math.PI/3)%(2*Math.PI),v=Math.cos(th),s=stripes[i*6+k],yy=CY-r*Math.sin(th);
      s.setAttribute('x1',a);s.setAttribute('x2',b);s.setAttribute('y1',yy);s.setAttribute('y2',yy);s.setAttribute('opacity',v>0&&w>1&&ch>0?(.5*v*ch).toFixed(2):0)}});
  op('h-me',me*out*(1-.72*es(pr(t,T[3],T[3]+.5))));op('h-ch',me*ch);
  set('h-to',{transform:`translate(${x.toFixed(1)} ${y.toFixed(1)})`});op('h-to',win(t,T[1]+.1,T[2]));
  chips.forEach((c,i)=>{const n=16,per=.07,k=Math.floor((t-i*per)/(n*per)),s=k*n*per+i*per,a=t-s,q=tool(s),vis=s>=A&&q[2]&&q[0]<XC;
    const h=((i*37+k*53)%100)/100,h2=((i*61+k*29)%100)/100;
    c.setAttribute('transform',`translate(${(q[0]+6+(50+110*h)*a).toFixed(1)} ${(q[1]-3-(120+120*h2)*a+260*a*a).toFixed(1)}) rotate(${((h-.5)*700*a).toFixed(0)})`);
    c.setAttribute('opacity',vis?(1-a/(n*per)).toFixed(2):0)});
  op('h-cp',1-es(pr(t,D,T[2]-.1)));
  // 3 粗さ
  // Ra と公差の枠は図面で指示し、削る間は隠して、確かめる場面でまた出す（主役でないほうは薄く）
  const dr=a=>es(pr(t,a,a+.4))*(1-es(pr(t,T[1]-.1,T[1]+.3))),bk=es(pr(t,T[2]+.1,T[2]+.6))*out,to4=es(pr(t,T[3],T[3]+.5));
  op('h-ra',Math.max(dr(3),bk*(1-.6*to4)));op('h-fr',Math.max(dr(3.4),bk*(.4+.6*to4)));
  set('h-fa',{d:`M420,84V${(CY-R2-1-10*to4).toFixed(1)}`});
  op('h-le',win(t,T[2]+.4,T[3]+.2,.5));
  const sx=-es(pr(t,T[2]+.6,T[3]))*120;set('h-pr',{transform:`translate(${sx.toFixed(1)} 0)`});
  set('h-sty',{transform:`translate(${LX} ${(LY+22-1.9*prof(LR-sx)-1).toFixed(1)})`});
  // 4 公差：はじめは公差域からはみ出し、小さくなって収まる
  op('h-tl',es(pr(t,T[3]+.2,T[3]+.8))*out);
  const am=24-17*es(pr(t,16,17.2)),ok=am<9.9;let d='',d2='';
  for(let i=XB;i<=XC;i+=6){d+=`${d?'L':'M'}${i},${(CY-R2-wave(i,am)).toFixed(1)}`;d2+=`${d2?'L':'M'}${i},${(CY+R2+wave(i+90,am)).toFixed(1)}`}
  set('h-ac',{d:d+d2,stroke:ok?'#fff':'#ff6c6c'});
  const g=$('h-ok');g.setAttribute('class',ok?'ok':'ng');g.lastElementChild.textContent=ok?'合格':'不合格';
}

const bt=[...document.querySelectorAll('.vh-st button:not(#hp)')],cp=[...document.querySelectorAll('.vh-cp p')],pl=$('hp');
let t=0,last=0,raf=0,on=!matchMedia('(prefers-reduced-motion:reduce)').matches,seen=true,cur=-1;
function show(){draw(t);const i=t<T[1]?0:t<T[2]?1:t<T[3]?2:3;
  bt[i].style.setProperty('--p',on?pr(t,T[i],T[i+1]).toFixed(3):1);
  if(i!==cur){cur=i;bt.forEach((b,k)=>{b.setAttribute('aria-current',k===i?'step':'false');if(k!==i)b.style.setProperty('--p',0)});cp.forEach((c,k)=>c.classList.toggle('on',k===i))}}
function tick(now){if(!on||!seen){last=0;return}if(last)t=(t+Math.min(now-last,60)/1000)%T[4];last=now;show();raf=requestAnimationFrame(tick)}
const go=()=>{cancelAnimationFrame(raf);last=0;raf=requestAnimationFrame(tick)};
function label(){pl.textContent=on?'❚❚':'▶';pl.setAttribute('aria-label',on?'図を止める':'図を動かす')}
pl.onclick=()=>{on=!on;label();if(on)go();else show()};
bt.forEach((b,i)=>b.onclick=()=>{t=on?T[i]+.01:STILL[i];show()});
new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!seen){seen=true;if(on)go()}seen=v}).observe(svg);
if(!on)t=STILL[3];
label();show();if(on)go();

// カードの図：指で使う画面では、見えたときに1回だけ動かす（マウスでは乗せたときに CSS で動く）
if(matchMedia('(hover:none)').matches){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('play');o.unobserve(e.target)}}),{threshold:.6});document.querySelectorAll('.vm-feat').forEach(c=>o.observe(c))}
}
