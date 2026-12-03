{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const P=window.P||[],N=window.N||[];
const page=document.body.dataset.page||'';
const html=document.documentElement;
const G=window.gsap,ST=window.ScrollTrigger;
let lenis=null;
const roll=t=>`<span class="roll"><span data-t="${t}">${t}</span></span>`;
const setRoll=(b,t)=>{const s=b.querySelector('.roll>span');s.textContent=t;s.dataset.t=t};
const LINKS=[['index.html','Home','home'],['work.html','Work','work'],['studio.html','Studio','studio'],['news.html','News','news'],['contact.html','Contact','contact']];

/* ---------- shared chrome ---------- */
document.body.insertAdjacentHTML('afterbegin',`
<div class="progress" aria-hidden="true"></div>
<header class="nav wrap g6" aria-label="Main">
  <a class="logo" href="index.html">${roll('27b.')}</a>
  ${LINKS.slice(1).map(l=>`<a href="${l[0]}"${l[2]===page?' aria-current="page"':''}>${roll(l[1])}</a>`).join('')}
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">${roll('Menu')}</button>
</header>
<nav class="menu wrap" id="menu" aria-label="Menu">${LINKS.map(l=>`<a href="${l[0]}"><span>${l[1]}</span></a>`).join('')}
  <div class="mfoot"><span>hello@studio27b.in</span><span data-clock></span></div></nav>
<div class="pt" aria-hidden="true"><b>27b.</b></div>`);
const foot=$('[data-foot]');
if(foot)foot.innerHTML=`<span class="dim">New business and general enquiries</span><br>
<a class="mail" href="mailto:hello@studio27b.in">hello@studio27b.in</a><br>
<button class="copy" type="button" data-copy="hello@studio27b.in">Copy email address</button>
<div class="cols g6">
  <div><span class="dim">Studio</span><span>India</span><span data-clock></span></div>
  <div><span class="dim">Pages</span>${LINKS.map(l=>`<a href="${l[0]}">${roll(l[1])}</a>`).join('')}</div>
  <div><span class="dim">Social</span><a href="https://www.instagram.com/" target="_blank" rel="noopener">${roll('Instagram')}</a><a href="https://www.behance.net/" target="_blank" rel="noopener">${roll('Behance')}</a><a href="https://www.linkedin.com/" target="_blank" rel="noopener">${roll('LinkedIn')}</a></div>
  <div><span class="dim">Careers</span><span>jobs@studio27b.in</span></div>
  <div class="end"><a href="#top">${roll('Back to top')}</a><span class="dim">© 2026 Studio 27B</span></div>
</div>
<div class="fw vw" data-min="200" data-max="800" aria-hidden="true">${[...'27b.'].map((c,i)=>`<span class="ch" style="--k:${i}">${c}</span>`).join('')}</div>
<p class="note">Sample projects. Photography from Unsplash, used as placeholders.</p>`;

/* ---------- page content ---------- */
const card=(p,cls,extra='')=>`<a class="${cls} press" href="project.html#${p.id}" data-tilt data-cursor="View" ${extra}>
  <div class="ph tilt" data-par><img src="${p.img}" alt="${p.n}" loading="lazy"></div>
  <div class="meta"><span class="n">${p.n}</span><span class="dim">${p.t}</span></div></a>`;
const row=(p)=>`<li data-c="${p.c}"><a href="project.html#${p.id}" data-img="${p.img}"><span class="dim">${p.y}</span><span class="t">${p.n}</span><span class="dim e">${p.t}</span></a></li>`;

const rail=$('[data-rail]');
if(rail)rail.innerHTML=P.map(p=>card(p,'rcard')).join('');
const newsRows=$('[data-news-rows]');
if(newsRows)newsRows.innerHTML=N.slice(0,3).map(n=>`<li><a href="news.html" data-img="${n.img}"><span class="dim">${n.d}</span><span class="t">${n.t}</span><span class="dim e">${n.c}</span></a></li>`).join('');
const ngrid=$('[data-ngrid]');
if(ngrid)ngrid.innerHTML=N.map(n=>`<article class="ncard rv" data-tilt><div class="ph tilt" data-par><img src="${n.img}" alt="" loading="lazy"></div><span class="dim">${n.c}, ${n.d}</span><p>${n.t}</p></article>`).join('');

const wg=$('[data-wgrid]'),wr=$('[data-wrows]');
if(wg){
  wg.innerHTML=P.map(p=>card(p,'wc',`data-c="${p.c}"`)).join('');
  wr.innerHTML=P.map(row).join('');
  const cnt=$('[data-count]');
  $$('[data-f]').forEach(b=>b.addEventListener('click',()=>{
    const f=b.dataset.f;let n=0;
    $$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    $$('.wc',wg).forEach((c,i)=>{
      const show=f==='All'||c.dataset.c===f;
      if(show){n++;c.hidden=false;requestAnimationFrame(()=>setTimeout(()=>c.classList.remove('out'),i*60))}
      else{c.classList.add('out');setTimeout(()=>{if(c.classList.contains('out'))c.hidden=true},450)}
    });
    $$('li',wr).forEach(li=>li.hidden=!(f==='All'||li.dataset.c===f));
    if(cnt)cnt.textContent=`(${String(n).padStart(2,'0')})`;
  }));
  const setView=v=>{wg.hidden=v!=='grid';wr.hidden=v!=='list';$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.view===v));try{localStorage.setItem('27b-view',v)}catch(e){}};
  $$('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
  try{if(localStorage.getItem('27b-view')==='list')setView('list')}catch(e){}
}

const pj=$('[data-pj]');
if(pj){
  let i=P.findIndex(p=>p.id===location.hash.slice(1));if(i<0)i=0;
  const p=P[i],nx=P[(i+1)%P.length];
  document.title=p.n+' · Studio 27B';
  pj.innerHTML=`<section class="pj-hero" data-expand><div class="sticky"><div class="media"><img src="${p.img}" alt="${p.n}"></div>
    <div class="ttl wrap"><span>${p.t} · ${p.y}</span><h1><span>${p.n}</span></h1></div></div></section>
  <section class="band wrap">
    <div class="facts g6"><div><span class="dim">Client</span><span>${p.n}</span></div><div><span class="dim">Year</span><span>${p.y}</span></div><p class="intro rv">${p.d}</p></div>
    <div class="facts g6" style="margin-top:56px"><div style="grid-column:3 / 5"><span class="dim">Services</span>${p.s.map(s=>`<span>${s}</span>`).join('')}</div><div style="grid-column:5 / 7"><span class="dim">Discipline</span><span>${p.t}</span></div></div>
  </section>
  <section class="wrap"><div class="gal">${p.g.map(g=>`<div class="ph" data-par><img src="${g}" alt="${p.n}, detail" loading="lazy"></div>`).join('')}</div></section>
  <section class="band wrap"><p class="scrub">${p.d}</p></section>
  <a class="next wrap" href="project.html#${nx.id}" data-img="${nx.img}" data-cursor="Next"><span class="dim">Next project</span><span class="h">${nx.n}</span></a>`;
}

/* ---------- loader (home, once per visit) ---------- */
const ld=$('.loader');
if(ld){
  const b=$('[data-count]',ld),t0=performance.now();
  if(!html.classList.contains('seen')&&!rm){
    const tick=t=>{const k=Math.min(1,(t-t0)/1400);b.textContent=String(Math.round(k*k*(3-2*k)*100)).padStart(3,'0');if(k<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  }
  try{sessionStorage.setItem('27b-seen','1')}catch(e){}
}

/* ---------- smooth scroll ---------- */
if(G&&ST)G.registerPlugin(ST);
if(!rm&&window.Lenis){
  lenis=new Lenis({lerp:.09,smoothWheel:true});
  if(G&&ST){lenis.on('scroll',ST.update);G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0)}
  else{const r=t=>{lenis.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}
}
const toY=y=>lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:rm?'auto':'smooth'});
const toEl=el=>lenis?lenis.scrollTo(el,{offset:-70,duration:1.4}):el.scrollIntoView({behavior:rm?'auto':'smooth'});

/* ---------- menu + page transitions ---------- */
const mb=$('.menu-btn');
function closeMenu(){html.classList.remove('menu-open');mb.setAttribute('aria-expanded','false');setRoll(mb,'Menu');if(lenis)lenis.start()}
mb.addEventListener('click',()=>{
  const o=!html.classList.contains('menu-open');
  html.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);setRoll(mb,o?'Close':'Menu');
  if(lenis)o?lenis.stop():lenis.start();
});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const here=(location.pathname.split('/').pop()||'index.html');
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a)return;
  const h=a.getAttribute('href');
  if(h==='#top'){e.preventDefault();toY(0);return}
  if(h.startsWith('#')){const t=document.getElementById(h.slice(1));if(t){e.preventDefault();toEl(t)}return}
  if(/^(https?:|mailto:|tel:)/.test(h)||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  const [file,hash]=h.split('#');
  if(rm){location.href=h;if(file===here)location.reload();return}
  closeMenu();html.classList.add('leaving');
  setTimeout(()=>{if(file===here&&hash!==undefined){location.hash=hash;location.reload()}else location.href=h},620);
});
addEventListener('pageshow',e=>{if(e.persisted)html.classList.remove('leaving')});

/* ---------- cursor + floating preview ---------- */
const cur=document.createElement('div');cur.className='cursor';cur.innerHTML='<b></b>';document.body.append(cur);
const fl=document.createElement('div');fl.className='float';fl.innerHTML='<img alt="">';document.body.append(fl);
if(fine){
  let mx=-200,my=-200,cx=-200,cy=-200,fx=0,fy=0;const fimg=fl.firstChild;
  addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
  const loop=()=>{
    cx+=(mx-cx)*.22;cy+=(my-cy)*.22;cur.style.transform=`translate3d(${cx}px,${cy}px,0)`;
    const vx=mx-fx;fx+=(mx-fx)*.12;fy+=(my-fy)*.12;
    fl.style.left=fx+'px';fl.style.top=fy+'px';fl.style.rotate=Math.max(-14,Math.min(14,vx*.06))+'deg';
    requestAnimationFrame(loop)};loop();
  document.addEventListener('pointerover',e=>{
    const t=e.target.closest('[data-cursor]');
    if(t){cur.firstChild.textContent=t.dataset.cursor;cur.classList.add('big')}else cur.classList.remove('big');
    const f=e.target.closest('[data-img]');
    if(f&&!f.closest('[hidden]')){if(fimg.getAttribute('src')!==f.dataset.img)fimg.src=f.dataset.img;fl.classList.add('on')}else fl.classList.remove('on');
  });
}

/* ---------- tilt, magnetic, variable-weight letters ---------- */
if(fine&&!rm){
  $$('[data-tilt]').forEach(el=>{
    const inner=el.querySelector('.tilt')||el;
    el.addEventListener('pointermove',e=>{const r=inner.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;inner.style.transform=`rotateY(${x*9}deg) rotateX(${-y*9}deg)`});
    el.addEventListener('pointerleave',()=>inner.style.transform='');
  });
  $$('[data-mag]').forEach(el=>{
    const s=el.firstElementChild;el.style.transition='transform .7s cubic-bezier(.16,1,.3,1)';if(s)s.style.transition='transform .7s cubic-bezier(.16,1,.3,1)';
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;el.style.transform=`translate(${x*.35}px,${y*.35}px)`;if(s)s.style.transform=`translate(${x*.18}px,${y*.18}px)`});
    el.addEventListener('pointerleave',()=>{el.style.transform='';if(s)s.style.transform=''});
  });
  const vws=$$('.vw').map(el=>({min:+el.dataset.min||300,max:+el.dataset.max||800,cs:$$('.ch',el)}));
  let px=-1e4,py=-1e4,q=false;
  addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(q)return;q=true;requestAnimationFrame(()=>{q=false;
    vws.forEach(v=>v.cs.forEach(c=>{const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
      const d=Math.hypot(px-(r.left+r.width/2),py-(r.top+r.height/2)),k=Math.max(0,1-d/(r.width*1.8));
      c.style.fontWeight=Math.round(v.min+(v.max-v.min)*k)}))})},{passive:true});
}

/* ---------- image trail ---------- */
const trail=$('[data-trail]');
if(trail){
  const srcs=['img/01.jpg','img/05.jpg','img/02.jpg','img/07.jpg','img/03.jpg','img/12.jpg','img/06.jpg','img/04.jpg','img/10.jpg','img/08.jpg'];
  srcs.forEach(s=>{const i=new Image();i.src=s});
  let n=0,lx=null,ly=null,cleared=false;
  const spawn=(x,y)=>{
    if(!cleared){cleared=true;$$('.ti.static',trail).forEach(s=>s.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'}).onfinish=()=>s.remove())}
    const im=new Image();im.src=srcs[n++%srcs.length];im.className='ti';im.alt='';
    im.style.left=x+'px';im.style.top=y+'px';im.style.zIndex=n;trail.append(im);
    const rot=Math.random()*14-7;
    im.animate([
      {transform:`translate(-50%,-50%) scale(.3) rotate(${rot}deg)`,opacity:0},
      {transform:'translate(-50%,-50%) scale(1) rotate(0deg)',opacity:1,offset:.2},
      {transform:'translate(-50%,-50%) scale(.95)',opacity:1,offset:.7},
      {transform:'translate(-50%,-30%) scale(.7)',opacity:0}],{duration:rm?600:1500,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=()=>im.remove();
  };
  const pos=e=>{const r=trail.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  trail.addEventListener('pointermove',e=>{const[x,y]=pos(e);if(lx===null||Math.hypot(x-lx,y-ly)>(fine?80:40)){spawn(x,y);lx=x;ly=y}});
  trail.addEventListener('pointerdown',e=>{const[x,y]=pos(e);spawn(x,y);lx=x;ly=y});
  trail.addEventListener('pointerleave',()=>{lx=null});
}

/* ---------- showreel crossfade ---------- */
$$('[data-reel]').forEach(m=>{
  const ims=$$('img',m),cap=$('[data-reel-name]');let k=0;
  if(rm||ims.length<2)return;
  setInterval(()=>{ims[k].classList.remove('on');k=(k+1)%ims.length;ims[k].classList.add('on');if(cap)cap.textContent=ims[k].dataset.n||''},2600);
});

/* ---------- horizontal pinned rail ---------- */
const hs=$('.hs');
if(hs){
  const tr=$('.hs-track',hs);
  $$('[data-hs]',hs).forEach(b=>b.addEventListener('click',()=>{const c=tr.querySelector('.rcard');tr.scrollBy({left:(c?c.offsetWidth+16:300)*(+b.dataset.hs),behavior:rm?'auto':'smooth'})}));
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();tr.scrollBy({left:(e.key==='ArrowRight'?1:-1)*320,behavior:'smooth'})}});
  if(G&&ST&&!rm){
    G.matchMedia().add('(min-width: 900px)',()=>{
      hs.classList.add('pinned');
      const dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
      const tw=G.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:hs,start:'top top',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true}});
      return()=>{tw.scrollTrigger&&tw.scrollTrigger.kill();tw.kill();G.set(tr,{clearProps:'transform'});hs.classList.remove('pinned')};
    });
  }
}

/* ---------- scroll-linked frame loop ---------- */
const nav=$('.nav'),prog=$('.progress');
const pars=$$('[data-par] img');
const scrubs=$$('.scrub').map(el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');return{el,ws:$$('.w',el)}});
const expands=$$('[data-expand]').map(ex=>({ex,m:$('.media',ex)}));
const stacks=$$('.scard');
const mqs=$$('.mq-t').map(t=>{t.innerHTML+=t.innerHTML;return{t,x:0}});
let lastY=scrollY,vel=0,dir=1;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function frame(){
  const y=scrollY,vh=innerHeight,dy=y-lastY;lastY=y;
  vel+=(dy-vel)*.12;if(Math.abs(dy)>.5)dir=dy>0?1:-1;
  const max=document.documentElement.scrollHeight-vh;
  prog.style.transform=`scaleX(${max>0?clamp(y/max,0,1):0})`;
  if(!html.classList.contains('menu-open')){if(y>160&&dy>3)nav.classList.add('hide');else if(dy<-3||y<160)nav.classList.remove('hide')}
  if(!rm){
    mqs.forEach(m=>{const half=m.t.scrollWidth/2;if(!half)return;m.x-=(.7+Math.min(Math.abs(vel)*.7,34))*dir;if(m.x<=-half)m.x+=half;if(m.x>0)m.x-=half;
      m.t.style.transform=`translate3d(${m.x}px,0,0) skewX(${clamp(-vel*.3,-14,14)}deg)`});
    pars.forEach(img=>{const r=img.parentElement.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;
      img.style.transform=`translate3d(0,${((r.top+r.height/2-vh/2)/vh)*-8}%,0) scale(1.18)`});
    scrubs.forEach(s=>{const r=s.el.getBoundingClientRect();const k=clamp((vh*.85-r.top)/(r.height+vh*.35),0,1)*s.ws.length;
      s.ws.forEach((w,i)=>{const o=i<k?1:.2;if(w._o!==o){w._o=o;w.style.opacity=o}})});
    expands.forEach(({ex,m})=>{const r=ex.getBoundingClientRect();m.style.setProperty('--p',clamp(-r.top/Math.max(1,r.height-vh),0,1).toFixed(4))});
    stacks.forEach((c,i)=>{const nx=stacks[i+1];if(!nx)return;const top=84+i*18;const t=clamp(1-(nx.getBoundingClientRect().top-top)/vh,0,1);
      c.style.transform=`scale(${1-t*.07})`;c.style.filter=`brightness(${1-t*.5})`});
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- reveals, clock, copy, form ---------- */
if('IntersectionObserver' in window&&!rm){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
  $$('.rv').forEach(el=>io.observe(el));
}else $$('.rv').forEach(el=>el.classList.add('in'));

const clocks=$$('[data-clock]');
const tick=()=>{try{const t=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST';clocks.forEach(c=>c.textContent=t)}catch(e){}};
tick();setInterval(tick,20000);

$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.copy,txt=b.textContent;
  const ok=()=>{b.textContent='Copied';setTimeout(()=>b.textContent=txt,1600)};
  try{navigator.clipboard.writeText(v).then(ok,()=>{b.textContent=v})}catch(e){b.textContent=v}
}));

const form=$('[data-form]');
if(form){
  const chips=$$('[data-bud] .chip',form);
  chips.forEach(c=>c.addEventListener('click',()=>chips.forEach(x=>x.setAttribute('aria-pressed',x===c))));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=$('#cf-name').value.trim()||'there',ok=$('[data-ok]');
    ok.hidden=false;
    ok.textContent=`Thanks, ${name}. This preview site cannot send messages yet, so please write to hello@studio27b.in with the same details.`;
    ok.focus();
  });
}

addEventListener('load',()=>{if(ST)ST.refresh()});
}
