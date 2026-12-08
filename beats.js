/* Beats calés sur la parole : window.TIMINGS[beat].cues[id] = [début, fin] (secondes). */
function cueOf(b){const T=window.TIMINGS[b];return {c:id=>T.cues[id][0],e:id=>T.cues[id][1],end:T.end}}

function miniUI(parent,x,y,w){
  const box=el(`<div class="abs" style="left:${x}px;top:${y}px;width:${w}px"></div>`,parent);
  const f=el(`<div style="height:34px;border-radius:9px;background:#f1f4fa;border:1.5px solid #d5dcea;display:flex;align-items:center;padding:0 12px;font-family:Mono;font-size:20px;color:#004CB2;letter-spacing:3px"></div>`,box);
  const dots=[...Array(11)].map(()=>el('<span>•</span>',f));
  const bars=[.92,.55,.3].map(v=>{const r=el(`<div style="height:10px;border-radius:5px;background:#e8edf6;overflow:hidden;margin-top:12px"><div style="height:100%;border-radius:5px;background:linear-gradient(90deg,#004CB2,#5f8be0);width:0"></div></div>`,box);return [r.firstChild,v]});
  return t=>{dots.forEach((d,i)=>d.style.opacity=P(t,i*.04,i*.04+.1));bars.forEach(([b,v],i)=>b.style.width=(100*v*P(t,.4+i*.12,1.2+i*.12,E.out5))+'%')}
}

/* ============================== BEAT 1 ============================== */
function beat1(){
  const Q=cueOf(1),c=Q.c,e=Q.e;
  const C=common(1,'Une promesse');
  const cx=852, cy=300;
  const frame=el(`<div class="abs" style="left:${cx-400}px;top:${cy-140}px;width:800px;height:280px"></div>`);
  const fsvg=svgEl('svg',{width:800,height:280},frame);
  const fr=svgEl('rect',{x:3,y:3,width:794,height:274,rx:30,fill:'rgba(255,255,255,.55)',stroke:'#004CB2','stroke-width':3,'stroke-dasharray':2200,'stroke-dashoffset':2200},fsvg);
  const flab=el(`<div class="chip" style="left:${cx-62}px;top:${cy-162}px"><svg width='18' height='16' viewBox='0 0 18 16' style='position:static;vertical-align:-2px;margin-right:6px'><rect x='1' y='1' width='16' height='10' rx='2' fill='none' stroke='#004CB2' stroke-width='2'/><path d='M6 15h6M9 11v4' stroke='#004CB2' stroke-width='2' stroke-linecap='round'/></svg>Votre PC</div>`);
  const field=el(`<div class="card" style="left:${cx-300}px;top:${cy-48}px;width:600px;height:96px;display:flex;align-items:center;padding:0 34px"></div>`);
  const pw='Soleil2024!';
  const chars=[...pw].map(ch=>el(`<span class="mono" style="position:relative;display:none;width:30px;font-size:44px;font-weight:600;color:#0b1630;text-align:center"><b style="font-weight:600">${ch}</b><b style="position:absolute;left:0;right:0;top:0;opacity:0;color:#004CB2">•</b></span>`,field));
  const caret=el('<span style="display:inline-block;width:3px;height:48px;background:#004CB2;margin-left:4px;border-radius:2px"></span>',field);
  const ov=svgEl('svg',{width:W,height:H},S);
  const defs=svgEl('defs',{},ov);defs.innerHTML='<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#004CB2" stop-opacity="0"/><stop offset=".5" stop-color="#004CB2"/><stop offset="1" stop-color="#004CB2" stop-opacity="0"/></linearGradient>';
  function side(s,icon,label,t0,ix,ly){
    const ic=el(`<div class="abs" style="left:${ix}px;top:${cy-60}px">${icon}</div>`);
    const lb=el(`<div class="lbl" style="left:${ix}px;top:${ly}px;width:${s>0?150:120}px;text-align:center">${label}</div>`);
    const wall=svgEl('path',{d:`M${cx+s*478} ${cy-110} Q ${cx+s*512} ${cy} ${cx+s*478} ${cy+110}`,fill:'none',stroke:'url(#sh)','stroke-width':7,'stroke-linecap':'round',opacity:0},ov);
    const hits=[0,1,2].map(i=>({t:t0+.55+i*.22,c:svgEl('circle',{r:7,fill:'#004CB2',opacity:0},ov),r:svgEl('circle',{r:4,fill:'none',stroke:'#004CB2','stroke-width':3,opacity:0},ov)}));
    const xs=s>0?`M${ix+38} ${cy-36}l74 74M${ix+112} ${cy-36}l-74 74`:`M${ix+26} ${cy-30}l68 68M${ix+94} ${cy-30}l-68 68`;
    const X=svgEl('path',{d:xs,stroke:'#e0343a','stroke-width':9,'stroke-linecap':'round','stroke-dasharray':120,'stroke-dashoffset':120},ov);
    return t=>{
      const a=P(t,t0,t0+.5);show(ic,a,(1-a)*12);lb.style.opacity=a;
      const w=P(t,t0+.35,t0+.75,E.back);wall.setAttribute('opacity',w);wall.style.transformBox='fill-box';wall.style.transformOrigin='center';wall.style.transform=`scaleY(${w})`;
      const fl=hits.reduce((q,h)=>q+Math.exp(-Math.pow((t-h.t-.3)*7,2)),0);wall.style.filter=`drop-shadow(0 0 ${5+16*fl}px rgba(0,76,178,.9))`;wall.setAttribute('stroke-width',6+4*fl);
      hits.forEach(h=>{const p=P(t,h.t,h.t+.3,E.in3);h.c.setAttribute('cx',cx+s*lerp(300,486,p));h.c.setAttribute('cy',cy);h.c.setAttribute('opacity',t>h.t&&t<h.t+.31?1:0);
        const b=P(t,h.t+.3,h.t+.9);h.r.setAttribute('cx',cx+s*490);h.r.setAttribute('cy',cy);h.r.setAttribute('r',4+46*b);h.r.setAttribute('opacity',t>h.t+.3?1-b:0)});
      const x=P(t,t0+1.2,t0+1.6);X.setAttribute('stroke-dashoffset',120*(1-x));ic.style.filter=`grayscale(${x}) opacity(${1-.45*x})`;
    }
  }
  const NET=side(1,ICON.cloud,'Internet',c('net'),1440,cy+50);
  const DSK=side(-1,ICON.disk,'Disque',c('disk'),150,cy+56);
  const tType0=c('type')+.15, tType1=e('type')-.2, step=(tType1-tType0)/pw.length;
  return {dur:Q.end,R(t){
    C(t);
    {const p=P(t,.05,.8,E.back);show(field,P(t,.05,.45),(1-p)*40,.92+.08*p)}
    chars.forEach((ch,i)=>{const t0=tType0+i*step;const p=P(t,t0,t0+.22,E.back);ch.style.display=t<t0?'none':'inline-block';ch.style.transform=`translateY(${(1-p)*-14}px) scale(${.6+.4*p})`;
      const m=P(t,c('promise')+.2+i*.06,c('promise')+.45+i*.06);ch.children[0].style.opacity=1-m;ch.children[1].style.opacity=m;ch.children[1].style.transform=`scale(${1.6-.6*m})`});
    caret.style.opacity=t<c('promise')+.6?((Math.floor(t*2.2)%2)?0.15:1):Math.max(0,1-(t-c('promise')-.6)*3);
    {const p=P(t,c('pc')+.1,c('pc')+1.2,E.io3);fr.setAttribute('stroke-dashoffset',2200*(1-p));fsvg.style.opacity=P(t,c('pc')+.1,c('pc')+.3);const q=P(t,c('pc')+.8,c('pc')+1.3);show(flab,q,(1-q)*12)}
    NET(t);DSK(t);
    {const g=Math.exp(-Math.pow((t-(e('disk')+.6))*2.2,2));fr.style.filter=g>.02?`drop-shadow(0 0 ${18*g}px rgba(0,76,178,${.8*g}))`:'none'}
  }};
}

/* ============================== BEAT 2 ============================== */
function beat2(){
  const Q=cueOf(2),c=Q.c,e=Q.e;
  const C=common(2,'Un code, deux applis');
  const ov=svgEl('svg',{width:W,height:H},S);
  svgEl('defs',{},ov).innerHTML='<linearGradient id="beam" x1="0" x2="1"><stop offset="0" stop-color="#004CB2"/><stop offset="1" stop-color="#7f9fe6"/></linearGradient>';
  const bx=300, by=320;
  const p1=svgEl('path',{d:`M${bx+95} ${by} C ${bx+330} ${by}, ${bx+380} 212, 930 212`,fill:'none',stroke:'url(#beam)','stroke-width':5,'stroke-linecap':'round'},ov);
  const p2=svgEl('path',{d:`M${bx+95} ${by} C ${bx+330} ${by}, ${bx+380} 432, 930 432`,fill:'none',stroke:'url(#beam)','stroke-width':5,'stroke-linecap':'round'},ov);
  const L1=p1.getTotalLength(),L2=p2.getTotalLength();p1.setAttribute('stroke-dasharray',L1);p2.setAttribute('stroke-dasharray',L2);
  const parts=[...Array(28)].map(()=>svgEl('circle',{r:3.6,fill:'#004CB2'},ov));
  const block=el(`<div class="abs metal" style="left:${bx-95}px;top:${by-95}px;width:190px;height:190px;border-radius:34px;display:flex;flex-direction:column;align-items:center;justify-content:center"></div>`);
  el(`<svg width="74" height="74" viewBox="0 0 74 74" style="position:static"><g fill="none" stroke="#004CB2" stroke-width="5" stroke-linejoin="round"><path d="M37 6l27 15v32L37 68 10 53V21z"/><path d="M10 21l27 15 27-15M37 36v32"/></g></svg>`,block);
  const rlab=el(`<div style="font-family:Unb;font-weight:700;font-size:26px;color:#004CB2;margin-top:8px">Rust</div>`,block);
  const shield=el(`<div class="abs" style="left:${bx+48}px;top:${by-122}px;width:64px;height:64px;border-radius:20px;background:#004CB2;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 30px -8px rgba(0,76,178,.8)"><svg width="30" height="34" viewBox="0 0 16 18" style="position:static"><path d="M8 1l6 2.5v5c0 4-2.7 6.8-6 8-3.3-1.2-6-4-6-8v-5z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 9l2 2 4-4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`);
  const snips=['fn temps(m: Methode)','let rang = estimer(&mdp);','match effet {','impl Moteur for Hashcat','#[forbid(unsafe_code)]'].map(s=>el(`<div class="abs mono" style="font-size:15px;font-weight:600;color:#004CB2;white-space:nowrap;left:0;top:0;opacity:0">${s}</div>`));
  function win(x,y,kind){
    const w=el(`<div class="card" style="left:${x}px;top:${y}px;width:420px;height:178px;overflow:hidden;opacity:0"></div>`);
    kind==='nat'
      ?el(`<div style="height:34px;background:linear-gradient(#eef1f6,#e3e8f1);display:flex;align-items:center;gap:7px;padding:0 14px"><i style="width:11px;height:11px;border-radius:6px;background:#e0343a"></i><i style="width:11px;height:11px;border-radius:6px;background:#f2b33d"></i><i style="width:11px;height:11px;border-radius:6px;background:#3cbf6a"></i><span style="margin-left:12px;font-size:13px;font-weight:700;color:#5b6b8c">Linux · Windows</span></div>`,w)
      :el(`<div style="height:34px;background:linear-gradient(#eef1f6,#e3e8f1);display:flex;align-items:flex-end;padding:0 10px"><span style="background:#fff;border-radius:9px 9px 0 0;padding:6px 16px;font-size:13px;font-weight:700;color:#5b6b8c">Navigateur</span></div>`,w);
    return {w,ui:miniUI(w,24,52,372)};
  }
  const A=win(930,123,'nat'), B=win(930,343,'web');
  const brace=svgEl('path',{d:'M1366 150 q 18 0 18 18 v 120 q 0 12 12 12 q -12 0 -12 12 v 120 q 0 18 -18 18',fill:'none',stroke:'#004CB2','stroke-width':3,'stroke-linecap':'round','stroke-dasharray':330,'stroke-dashoffset':330},ov);
  const eq=el(`<div class="big" style="left:1408px;top:264px;font-size:40px;opacity:0">=</div>`);
  return {dur:Q.end,R(t){
    C(t);
    const r0=c('rust');
    {const p=P(t,r0+.2,r0+1.0,E.back);show(block,P(t,r0+.2,r0+.6),(1-p)*50,.8+.2*p)}
    const sEnd=e('rust')-.4;
    snips.forEach((s,i)=>{const t0=r0+.8+i*((sEnd-r0-1.6)/5),p=P(t,t0,t0+.8,E.in3);const sy=[150,230,330,420,500][i];
      s.style.left=lerp(-260+i*30,bx-40,p)+'px';s.style.top=lerp(sy,by-8,p)+'px';s.style.opacity=t<t0?0:(1-P(t,t0+.6,t0+.8));s.style.transform=`scale(${1-.6*p})`});
    {const g=Math.exp(-Math.pow((t-(e('rust')-.45))*4,2));rlab.style.transform=`scale(${1+.25*g})`;rlab.style.textShadow=`0 0 ${20*g}px rgba(0,76,178,.8)`}
    {const p=P(t,e('safe')-1.3,e('safe')-.6,E.back);shield.style.opacity=P(t,e('safe')-1.3,e('safe')-1.0);shield.style.transform=`scale(${p}) rotate(${(1-p)*-20}deg)`}
    [[p1,L1],[p2,L2]].forEach(([p,L])=>{const d=P(t,c('fork')+.2,c('fork')+1.3,E.io3);p.setAttribute('stroke-dashoffset',L*(1-d));p.style.opacity=t>c('fork')+.2?1:0});
    parts.forEach((ci,i)=>{const which=i%2,L=which?L2:L1,pth=which?p2:p1;const on=P(t,c('fork')+1.2,c('fork')+1.6);const s=((t*.42+i/28*2)%1);const pt=pth.getPointAtLength(s*L);ci.setAttribute('cx',pt.x);ci.setAttribute('cy',pt.y);ci.style.opacity=on*(0.25+.75*Math.sin(Math.PI*s))});
    [[A,c('native')],[B,c('web')]].forEach(([{w,ui},t0])=>{const p=P(t,t0+.1,t0+.9,E.back);show(w,P(t,t0+.1,t0+.5),(1-p)*30,.9+.1*p);ui(t-t0-.7)});
    {const d=P(t,e('web')-.5,e('web')+.3,E.io3);brace.setAttribute('stroke-dashoffset',330*(1-d));brace.setAttribute('opacity',d>0?1:0)}
    {const p=P(t,e('web'),e('web')+.6,E.back);eq.style.opacity=P(t,e('web'),e('web')+.3);eq.style.transform=`scale(${p})`}
  }};
}

/* ============================ BEAT 3 & 4 ============================ */
function vaultScene(Q3,Q4){
  const c=Q3.c,e=Q3.e;
  const ov=svgEl('svg',{width:W,height:H},S);
  const ix=70, iy=140, iw=380, ih=320;
  const ui=el(`<div class="card" style="left:${ix}px;top:${iy}px;width:${iw}px;height:${ih}px;overflow:hidden"></div>`);
  el(`<div style="height:38px;background:linear-gradient(#eef1f6,#e3e8f1);display:flex;align-items:center;gap:7px;padding:0 14px"><i style="width:11px;height:11px;border-radius:6px;background:#c9d1e3"></i><i style="width:11px;height:11px;border-radius:6px;background:#c9d1e3"></i><i style="width:11px;height:11px;border-radius:6px;background:#c9d1e3"></i><span style="margin-left:10px;font-size:13px;font-weight:700;color:#5b6b8c">Interface</span></div>`,ui);
  const mu=miniUI(ui,26,60,328);
  const pwLock=el(`<div class="abs" style="left:${ix+316}px;top:${iy+58}px;width:38px;height:38px;border-radius:12px;background:#004CB2;display:flex;align-items:center;justify-content:center;opacity:0;box-shadow:0 8px 20px -6px rgba(0,76,178,.8)">${ICON.lock(.3).replace(/#fff"\/><stop offset=".45" stop-color="#b9bfc8"/,'#fff"/><stop offset=".45" stop-color="#fff"')}</div>`);
  const btn=el(`<div class="abs" style="left:${ix+26}px;top:${iy+196}px;width:328px;height:48px;border-radius:12px;background:#004CB2;color:#fff;font-weight:700;font-size:17px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px -8px rgba(0,76,178,.7)">Étalonner</div>`);
  const stat=el(`<div class="abs" style="left:${ix+26}px;top:${iy+262}px;font-size:15px;font-weight:700;color:#5b6b8c;display:flex;align-items:center;gap:8px"><i style="width:9px;height:9px;border-radius:5px;background:#3cbf6a;box-shadow:0 0 8px #3cbf6a"></i><span>OK</span></div>`);
  const ripple=el(`<div class="abs" style="width:40px;height:40px;border-radius:50%;border:3px solid #fff;left:${ix+190-20}px;top:${iy+220-20}px;opacity:0"></div>`);
  const cursor=el(`<svg width="30" height="40" viewBox="0 0 30 40" style="position:absolute;opacity:0"><path d="M3 2v30l8-7 6 13 6-3-6-12h11z" fill="#0b1630" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>`);
  const ax=565;
  const lockTop=el(`<div class="abs metal" style="left:${ax-12}px;top:180px;width:24px;height:120px;border-radius:12px;opacity:0"></div>`);
  const lockBot=el(`<div class="abs metal" style="left:${ax-12}px;top:320px;width:24px;height:120px;border-radius:12px;opacity:0"></div>`);
  const rail=svgEl('line',{x1:ix+iw,y1:310,x2:690,y2:310,stroke:'#7f92c3','stroke-width':2.5,'stroke-dasharray':'4 8',opacity:0},ov);
  const vx=690, vy=118, vw=520, vh=380;
  const vault=el(`<div class="abs metal" style="left:${vx}px;top:${vy}px;width:${vw}px;height:${vh}px;border-radius:34px;opacity:0"></div>`);
  const inner=el(`<div style="position:absolute;left:22px;top:22px;right:22px;bottom:22px;border-radius:22px;background:radial-gradient(ellipse at 50% 0%,#1c2c55,#0b1630 70%);box-shadow:inset 0 6px 20px rgba(0,0,0,.6);overflow:hidden"></div>`,vault);
  const power=el(`<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(95,139,224,.45),rgba(95,139,224,0) 70%);opacity:0"></div>`,inner);
  const bolts=[[18,18],[vw-34,18],[18,vh-34],[vw-34,vh-34]].map(([x,y])=>el(`<div style="position:absolute;left:${x}px;top:${y}px;width:16px;height:16px;border-radius:8px;background:radial-gradient(circle at 35% 30%,#fff,#9aa1ab 60%,#6b727d)"></div>`,vault));
  const lockI=el(`<div style="position:absolute;left:${vw/2-26}px;top:-48px;opacity:0">${ICON.lock(.75)}</div>`,vault);
  const hazard=el(`<div style="position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(224,52,58,0) 0 22px,rgba(224,52,58,.22) 22px 44px);opacity:0"></div>`,inner);
  // engines are free-floating first, then end up inside the vault
  const engines=['hashcat','John the Ripper'].map((n,i)=>el(`<div class="abs" style="left:${vx+62}px;top:${vy+92+i*96}px;width:300px;height:70px;border-radius:16px;border:1.5px solid rgba(127,159,230,.55);background:linear-gradient(135deg,#123067,#0d1d44);display:flex;align-items:center;padding:0 22px;opacity:0;box-shadow:0 18px 40px -14px rgba(0,20,70,.6)"><div style="font-family:Mono;font-weight:700;font-size:23px;color:#fff">${n}</div><div style="margin-left:auto;font-family:Mono;font-weight:800;font-size:14px;color:#ffb3b3;opacity:0">C</div></div>`));
  const hashTxt=el(`<div class="abs mono" style="left:${vx+62}px;top:${vy+300}px;font-size:17px;font-weight:600;color:#9fb6ea;opacity:0;white-space:nowrap"></div>`);
  const gx=1305, gy=190, gs=230;
  const gpu=el(`<div class="abs" style="left:${gx}px;top:${gy}px;width:${gs}px;height:${gs}px;opacity:0"></div>`);
  const gsv=svgEl('svg',{width:gs,height:gs},gpu);
  const pins=[];
  for(let i=0;i<9;i++){for(const sd of [0,1,2,3]){const o=34+i*20;const r=sd===0?{x:o-3,y:0,w:6,h:22}:sd===1?{x:o-3,y:gs-22,w:6,h:22}:sd===2?{x:0,y:o-3,w:22,h:6}:{x:gs-22,y:o-3,w:22,h:6};pins.push(svgEl('rect',{x:r.x,y:r.y,width:r.w,height:r.h,rx:2,fill:'#9aa1ab'},gsv))}}
  svgEl('rect',{x:22,y:22,width:gs-44,height:gs-44,rx:18,fill:'#1a2440'},gsv);
  svgEl('rect',{x:62,y:62,width:gs-124,height:gs-124,rx:10,fill:'#2b3a66'},gsv);
  const dieGlow=svgEl('rect',{x:62,y:62,width:gs-124,height:gs-124,rx:10,fill:'#5f8be0',opacity:0},gsv);
  const glab=el(`<div class="lbl" style="left:${gx}px;top:${gy+gs+12}px;width:${gs}px;text-align:center;opacity:0">GPU</div>`);
  const busY=[252,280,308,336,364];
  const bus=busY.map(y=>svgEl('line',{x1:vx+vw,y1:y,x2:gx+22,y2:y,stroke:'#7f92c3','stroke-width':3,'stroke-linecap':'round',opacity:0},ov));
  const bp=[...Array(40)].map(()=>svgEl('rect',{width:12,height:3,rx:1.5,fill:'#004CB2',opacity:0},ov));
  const pk1=el(`<div class="chip" style="font-size:14px;padding:7px 14px;opacity:0">mesure</div>`);
  const pk2=el(`<div class="chip" style="font-size:14px;padding:7px 14px;opacity:0;background:#004CB2;color:#fff">débit</div>`);
  const r=rng(7);
  const shards=[...Array(46)].map(()=>{const x=vx+r()*vw,y=vy+r()*vh;const pts=[...Array(3+Math.floor(r()*2))].map(()=>[(r()-.5)*70,(r()-.5)*70]);
    const n=svgEl('polygon',{points:pts.map(p=>p.join(',')).join(' '),fill:r()<.5?'#c7ccd4':'#eef0f3',stroke:'#8f96a1','stroke-width':1,opacity:0},ov);
    return {n,x,y,vx:(x-(vx+vw/2))*(2+r()*3),vy:(y-(vy+vh/2))*(2+r()*3)-300*r(),rot:(r()-.5)*720}});
  const sparks=[...Array(60)].map(()=>({n:svgEl('circle',{r:2+r()*3,fill:r()<.5?'#e0343a':'#f2a03d',opacity:0},ov),a:r()*6.283,v:300+r()*700}));
  const ring=svgEl('circle',{cx:vx+vw/2,cy:vy+vh/2,r:10,fill:'none',stroke:'#e0343a','stroke-width':6,opacity:0},ov);
  const flash=el(`<div class="abs" style="inset:0;background:radial-gradient(circle at ${vx+vw/2}px ${vy+vh/2}px,#fff,rgba(255,255,255,0) 60%);opacity:0;pointer-events:none"></div>`);
  const halo=el(`<div class="abs" style="left:${ix-14}px;top:${iy-14}px;width:${iw+28}px;height:${ih+28}px;border-radius:30px;border:3px solid #3cbf6a;opacity:0"></div>`);
  const toast=el(`<div class="abs card" style="left:${ix+120}px;top:${iy+ih+22}px;padding:10px 18px;display:flex;gap:10px;align-items:center;border-radius:14px;opacity:0"><div style="width:26px;height:26px;border-radius:13px;background:#3cbf6a;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800">✓</div><div style="font-size:15px;font-weight:700">intacte</div></div>`);
  const HASH='7f3a9c01e4b2d85f…';

  return function R(t,s){ // t: beat-3 time ; s: beat-4 time (-1 if beat 3)
    const T=s>=0?999:t;
    {const p=P(T,.05,.8,E.back);show(ui,P(T,.05,.45),(1-p)*30,.95+.05*p);mu(T-.4)}
    // engines appear free, named in the sentence
    const eA=[e('engines')-1.9,e('engines')-.9];
    engines.forEach((en,i)=>{const p=P(T,eA[i],eA[i]+.6,E.back);en.style.opacity=P(T,eA[i],eA[i]+.3);
      const fl=Math.sin(T*1.7+i)*6*(1-P(T,c('vault')+.4,c('vault')+1.2));en.style.transform=`translateY(${(1-p)*30+fl}px) scale(${.9+.1*p})`;
      // risky: red tint
      const rk=P(T,c('risky')+.8,e('risky')-.2)*(1-P(T,c('vault')+.8,c('vault')+1.6));
      en.style.borderColor=`rgba(${Math.round(lerp(127,255,rk))},${Math.round(lerp(159,110,rk))},${Math.round(lerp(230,110,rk))},.75)`;
      en.style.boxShadow=`0 18px 40px -14px rgba(0,20,70,.6),0 0 ${28*rk*(.7+.3*Math.sin(T*9))}px rgba(224,52,58,.75)`;
      en.lastChild.style.opacity=P(T,c('risky')+.3,c('risky')+.7)});
    // vault closes around them
    {const v0=c('vault')+.5;const p=P(T,v0,v0+.9,E.back);vault.style.opacity=P(T,v0,v0+.35);vault.style.transform=`scale(${1.12-.12*p})`;
      bolts.forEach((b,i)=>{const q=P(T,v0+.7+i*.08,v0+1.0+i*.08,E.back);b.style.transform=`scale(${q})`});
      const l=P(T,e('vault')-.6,e('vault')-.1,E.back);lockI.style.opacity=l;lockI.style.transform=`translateY(${(1-l)*-20}px)`;
      lockI.querySelector('.shackle').style.transform=`translateY(${-8*(1-P(T,e('vault')-.15,e('vault')+.15,E.back))}px)`}
    // spawn: click, power on, airlock
    {const s0=c('spawn');const a=P(T,s0-.2,s0+.6,E.io3);cursor.style.left=lerp(ix+420,ix+200,a)+'px';cursor.style.top=lerp(iy+380,iy+226,a)+'px';cursor.style.opacity=T<s0-.2?0:(1-P(T,s0+1.4,s0+1.8));
      const ck=s0+.65;const cc=P(T,ck,ck+.5);ripple.style.opacity=(T>ck&&T<ck+.5)?1-cc:0;ripple.style.transform=`scale(${1+5*cc})`;btn.style.transform=`scale(${1-.04*Math.exp(-Math.pow((T-ck)*9,2))})`;
      power.style.opacity=P(T,ck+.1,ck+.8)*(.75+.25*Math.sin(T*3))*(s>=0?Math.max(0,1-s*.5):1);
      [lockTop,lockBot].forEach(n=>n.style.opacity=P(T,ck+.3,ck+.8));rail.setAttribute('opacity',P(T,ck+.4,ck+.9));rail.setAttribute('stroke-dashoffset',-T*30);
      stat.lastChild.textContent=s>=0?(s>=c4('boom')+.55?'OK':'…'):(T<ck?'OK':T<e('back')?'…':'débit ✓')}
    // GPU
    {const g0=c('gpu');const p=P(T,g0+.2,g0+.9,E.back);gpu.style.opacity=P(T,g0+.2,g0+.5);gpu.style.transform=`scale(${.85+.15*p})`;glab.style.opacity=P(T,g0+.5,g0+.9);
      const on=P(T,g0+.9,g0+1.8);pins.forEach((pn,i)=>pn.setAttribute('fill',on>((i*7)%36)/36?'#004CB2':'#9aa1ab'));
      const dim=s>=0?Math.max(0,1-Math.max(0,s-c4('boom'))*1.2):1;
      dieGlow.setAttribute('opacity',(T>g0+1?(.35+.25*Math.sin(T*9)):0)*on*dim);
      bus.forEach((l,i)=>l.setAttribute('opacity',P(T,g0+.6+i*.06,g0+1+i*.06)*(s>=0?Math.max(.2,dim):1)));
      bp.forEach((q,i)=>{const lane=busY[i%5];const dir=(i%2)?1:-1;const u=((T*0.9+i*.137)%1);q.setAttribute('x',(dir>0?lerp(vx+vw,gx+10,u):lerp(gx+10,vx+vw,u))-6);q.setAttribute('y',lane-1.5);q.setAttribute('opacity',(T>g0+1.2?.9:0)*Math.sin(Math.PI*u)*dim)})}
    // packets
    {const a0=c('send')+.6,a1=e('send')-.2;const a=P(T,a0,a1,E.io3);pk1.style.left=lerp(ix+iw-60,vx+60,a)+'px';pk1.style.top='290px';pk1.style.opacity=(T>a0&&T<a1+.15)?Math.min(1,(a1+.15-T)*6):0;
      const b0=e('back')-1.6,b1=e('back')-.1;const b=P(T,b0,b1,E.io3);pk2.style.left=lerp(vx+40,ix+iw-110,b)+'px';pk2.style.top='318px';pk2.style.opacity=(T>b0&&T<b1)?Math.min(1,(b1-T)*6):0;pk2.style.transform=`scale(${1-.5*P(T,b1-.25,b1)})`;
      const g1=Math.exp(-Math.pow((T-lerp(a0,a1,.42))*4,2))+Math.exp(-Math.pow((T-lerp(b0,b1,.6))*4,2));
      if(s<0){lockTop.style.transform=`translateY(${-34*g1}px)`;lockBot.style.transform=`translateY(${34*g1}px)`}}
    // random hash, never the password
    {const h0=c('hash')+1.2;const n=Math.floor(clamp((T-h0)/1.2)*HASH.length);hashTxt.textContent=T<h0?'':HASH.slice(0,n)+(n<HASH.length?String.fromCharCode(97+Math.floor((T*37)%26)):'');hashTxt.style.opacity=T>h0?1:0;
      const l=P(T,e('hash')-1.6,e('hash')-1.0,E.back);pwLock.style.opacity=P(T,e('hash')-1.6,e('hash')-1.3);pwLock.style.transform=`scale(${l})`}
    if(s<0){ring.setAttribute('opacity',0);return}
    // ===== beat 4 =====
    const boom=c4('boom')+.55, ask=c4('ask');
    const warn=P(s,ask+.5,boom-.3);
    inner.style.boxShadow=`inset 0 6px 20px rgba(0,0,0,.6), inset 0 0 ${40*warn}px rgba(224,52,58,${.8*warn})`;
    hazard.style.opacity=warn*(.6+.4*Math.sin(s*14));
    const shake=s<boom?Math.pow(P(s,ask+.8,boom),2)*9:0;
    const blown=s>=boom, k=Math.max(0,s-boom);
    [vault,...engines,hashTxt].forEach(n=>n.style.visibility=blown?'hidden':'visible');
    vault.style.transform=`translate(${Math.sin(s*83)*shake}px,${Math.cos(s*71)*shake}px)`;
    engines.forEach(en=>{en.style.transform=`translate(${Math.sin(s*83)*shake}px,${Math.cos(s*71)*shake}px)`});
    shards.forEach(o=>{if(!blown){o.n.setAttribute('opacity',0);return}o.n.setAttribute('transform',`translate(${o.x+o.vx*k*.45} ${o.y+o.vy*k*.45+600*k*k}) rotate(${o.rot*k})`);o.n.setAttribute('opacity',Math.max(0,1-k*.75))});
    sparks.forEach(o=>{if(!blown){o.n.setAttribute('opacity',0);return}const d=o.v*E.out3(clamp(k/1.2))*.6;o.n.setAttribute('cx',vx+vw/2+Math.cos(o.a)*d);o.n.setAttribute('cy',vy+vh/2+Math.sin(o.a)*d+200*k*k);o.n.setAttribute('opacity',Math.max(0,1-k*1.1))});
    ring.setAttribute('opacity',blown?Math.max(0,1-k*1.6):0);ring.setAttribute('r',10+900*E.out3(clamp(k)));ring.setAttribute('stroke-width',8*(1-clamp(k)));
    flash.style.opacity=blown?Math.max(0,1-k*4)*.9:0;
    const sl=P(s,boom-.1,boom+.15,E.back);lockTop.style.transform=`translateY(${20*sl}px)`;lockBot.style.transform=`translateY(${-20*sl}px)`;
    [lockTop,lockBot].forEach(l=>l.style.boxShadow=`0 0 ${blown?Math.max(0,24-k*14):0}px rgba(224,52,58,.9),0 30px 60px -16px rgba(0,25,80,.35)`);
    pk1.style.opacity=pk2.style.opacity=0;
    const cm=c4('calm');const h=P(s,cm+.7,cm+1.2);halo.style.opacity=h*(.55+.45*Math.sin(s*3));
    {const q=P(s,c4('kept')+.3,c4('kept')+.8,E.back);toast.style.opacity=P(s,c4('kept')+.3,c4('kept')+.6);toast.style.transform=`translateY(${(1-q)*16}px)`}
    gpu.style.opacity=Math.max(.35,1-k*.5);glab.style.opacity=Math.max(.35,1-k*.5);
  };
}
let c4=()=>0;
function beat3(){const Q=cueOf(3);const C=common(3,'La chambre forte');const R=vaultScene(Q);return {dur:Q.end,R(t){C(t);R(t,-1)}}}
function beat4(){const Q3=cueOf(3),Q=cueOf(4);c4=Q.c;const C=common(4,'Crash test');const R=vaultScene(Q3);return {dur:Q.end,R(t){C(t);R(999,t)}}}

/* ============================== BEAT 5 ============================== */
function beat5(){
  const Q=cueOf(5),c=Q.c,e=Q.e;
  const C=common(5,'12 modules');
  const ov=svgEl('svg',{width:W,height:H},S);
  const L=[ ['Lanceurs',[['M-8','desktop'],['M-9','web']]], ['Interface',[['M-7','ui']]], ['Adaptateurs',[['M-3','ranks'],['M-4','hashes'],['M-6','webcrack'],['M-5','engine']]], ['Domaine',[['M-1','core'],['M-2','content']]] ];
  const x0=230, y0=120, rowH=92, slabW=820;
  const slabs=[],labels=[],tiles=[];
  L.forEach(([name,mods],r)=>{const y=y0+r*rowH;
    slabs.push(el(`<div class="abs" style="left:${x0}px;top:${y}px;width:${slabW}px;height:76px;border-radius:18px;background:linear-gradient(90deg,rgba(0,76,178,.10),rgba(0,76,178,.03));border:1.5px solid rgba(0,76,178,.18);opacity:0"></div>`));
    labels.push(el(`<div class="abs" style="left:40px;top:${y+24}px;width:170px;text-align:right;font-family:Unb;font-weight:600;font-size:16px;color:#004CB2;opacity:0">${name}</div>`));
    const tw=(slabW-30-(mods.length-1)*14)/mods.length;
    mods.forEach(([id,n],i)=>tiles.push(el(`<div class="abs metal" style="left:${x0+15+i*(tw+14)}px;top:${y+10}px;width:${tw}px;height:56px;border-radius:13px;display:flex;align-items:center;justify-content:center;opacity:0"><span class="mono" style="font-weight:700;font-size:19px;color:#0b1630">${n}</span></div>`)));});
  const arrows=[0,1,2].map(r=>{const y=y0+r*rowH+76;return svgEl('path',{d:`M${x0+slabW+30} ${y-30} v ${rowH-10} m -7 -10 l 7 10 l 7 -10`,fill:'none',stroke:'#004CB2','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':140,'stroke-dashoffset':140},ov)});
  const wx=1200, wy=122, ww=440, wh=350;
  const vault=el(`<div class="abs metal" style="left:${wx}px;top:${wy}px;width:${ww}px;height:${wh}px;border-radius:30px;opacity:0"></div>`);
  const vin=el(`<div style="position:absolute;inset:18px;border-radius:20px;background:radial-gradient(ellipse at 50% 0%,#1c2c55,#0b1630 70%)"></div>`,vault);
  const wt=[['worker',false],['hashcat-sys',true],['john-sys',true]].map(([n,red],i)=>{const d=el(`<div class="abs" style="left:${wx+40}px;top:${wy+56+i*90}px;width:360px;height:66px;border-radius:14px;display:flex;align-items:center;padding:0 20px;opacity:0;${red?'background:linear-gradient(135deg,#5a1f2f,#3a1424);border:1.5px solid rgba(255,120,120,.7)':'background:#173a7a;border:1.5px solid rgba(127,159,230,.55)'}"><span class="mono" style="font-weight:700;font-size:20px;color:#fff">${n}</span></div>`);return d});
  const cage=svgEl('rect',{x:wx+28,y:wy+56+90-12,width:ww-56,height:90*2+6,rx:18,fill:'none',stroke:'#e0343a','stroke-width':4,'stroke-dasharray':'14 8',opacity:0},ov);
  const all=[...slabs,...labels,...tiles,vault,...wt];
  const veil=el(`<div class="abs" style="inset:0;background:rgba(244,246,249,0)"></div>`);
  const halo=el(`<div class="abs" style="left:${W/2-190}px;top:60px;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(0,76,178,.28),rgba(0,76,178,0) 65%);opacity:0"></div>`);
  const pad=el(`<div class="abs" style="left:${W/2-105}px;top:105px;opacity:0">${ICON.lock(3).replace(/#fff"\/><stop offset=".45" stop-color="#b9bfc8"/,'#f4f6fa"/><stop offset=".45" stop-color="#8b93a1"').replace('#8f96a1','#4d5563')}</div>`);
  return {dur:Q.end,R(t){
    C(t);
    const m0=c('mods')+.15;
    tiles.concat(wt).forEach((n,k)=>{const t0=m0+k*.1;const p=P(t,t0,t0+.7,E.spring);n.style.opacity=t<t0?0:1;n.style.transform=`translateY(${(1-p)*-240}px) rotate(${(1-p)*(k%2?6:-6)}deg)`});
    {const p=P(t,m0+.6,m0+1.3,E.back);vault.style.opacity=P(t,m0+.6,m0+.9);vault.style.transform=`scale(${.88+.12*p})`}
    slabs.forEach((s,i)=>{const p=P(t,c('layers')+.1+i*.12,c('layers')+.7+i*.12,E.out5);s.style.opacity=p;s.style.transformOrigin='left center';s.style.transform=`scaleX(${.6+.4*p})`});
    labels.forEach((s,i)=>{const p=P(t,c('layers')+.3+i*.12,c('layers')+.8+i*.12);show(s,p,0)});
    arrows.forEach((a,i)=>a.setAttribute('stroke-dashoffset',140*(1-P(t,c('deps')+1.0+i*.25,c('deps')+1.6+i*.25,E.io3))));
    {const k0=c('cage')+1.0;const q=P(t,k0,k0+.6,E.back);cage.setAttribute('opacity',q);cage.setAttribute('stroke-dashoffset',-t*20);cage.style.transformBox='fill-box';cage.style.transformOrigin='center';cage.style.transform=`scale(${1.15-.15*q})`;
      wt.slice(1).forEach(w=>w.style.boxShadow=`0 0 ${18*q*(.6+.4*Math.sin(t*6))}px rgba(224,52,58,.8)`)}
    const f=P(t,c('lock'),c('lock')+.8,E.io3);
    all.forEach(n=>n.style.filter=`blur(${f*6}px)`);ov.style.filter=`blur(${f*6}px)`;veil.style.background=`rgba(244,246,249,${.72*f})`;
    {halo.style.opacity=P(t,c('lock')+.2,c('lock')+1);const p=P(t,c('lock')+.3,c('lock')+1.1,E.back);pad.style.opacity=P(t,c('lock')+.3,c('lock')+.6);pad.style.transform=`translateY(${(1-p)*-80}px) scale(${.8+.2*p})`;
      const ck=e('lock')-.35;pad.querySelector('.shackle').style.transform=`translateY(${-14*(1-P(t,ck,ck+.22,E.back))}px)`;
      pad.style.filter=`drop-shadow(0 30px 40px rgba(0,30,90,.35)) drop-shadow(0 0 ${t>ck+.2?Math.max(0,30-(t-ck-.2)*40):0}px rgba(0,76,178,.9))`}
  }};
}

const BEATS={1:beat1,2:beat2,3:beat3,4:beat4,5:beat5};
const params=new URLSearchParams(location.search);
const B=BEATS[window.BEAT||params.get('beat')||1]();
window.DUR=B.dur+0.4;
window.R=t=>B.R(t);
document.fonts.ready.then(()=>{window.READY=true;B.R(+(params.get('t')||0))});
