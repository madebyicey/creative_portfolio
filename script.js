(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
document.documentElement.classList.add('js');
$('#yr').textContent=new Date().getFullYear();

/* =====================================================================
   EDIT HERE — add real image paths to each project's "imgs" array,
   e.g. imgs:['img/klued-1.jpg','img/klued-2.jpg']. Empty slots show
   clearly labeled placeholders. "role" is shown in the gallery header.
   ===================================================================== */
/* =====================================================================
   SOCIAL LINKS — EDIT HERE. Paste the full https:// address in "url"
   (for email, just the address, e.g. hello@yourdomain.com). While "url"
   is empty the link stays inactive and shows "add link". "handle" is
   the label shown next to each link.
   ===================================================================== */
const SOCIALS={
 instagram:{url:'https://instagram.com/iceycraftsph',handle:'@iceycraftsph'},
 facebook:{url:'https://facebook.com/iceycraftsph',handle:'iceycraftsph'},
 tiktok:{url:'https://tiktok.com/@iceycraftsph',handle:'@iceycraftsph'},
 threads:{url:'https://threads.com/iceycraftsph',handle:'@iceycraftsph'},
 twitter:{url:'https://twitter.com/iceycraftsph',handle:'@iceycraftsph'},
 telegram:{url:'https://t.me/iceyaaaaah',handle:'@iceyaaaaah'},
 email:{url:'',handle:'you@yourdomain.com'}
};
/* =====================================================================
   ABOUT PHOTOS — EDIT HERE. Put your picture paths between the quotes,
   e.g. portrait:'img/icey-portrait.jpg'. Leave '' to keep the placeholder.
   portrait = tall photo, 4:5 (about 1200x1500px) · detail = square, 1:1
   ===================================================================== */
const ABOUT={portrait:'img/main.png',detail:'img/submain.png'};
$$('[data-about]').forEach(f=>{const s=ABOUT[f.dataset.about];if(s)f.innerHTML=`<img src="${s}" alt="Icey — ${f.dataset.about}">`});
const AR=['4/5','1/1','16/9','4/5','1/1','16/9'];
/* VIDEO EDITING: imgs = landscape thumbnails (16:9), links = the video link for each thumbnail, in the same order, e.g. links:['https://...','https://...']
   ---- EDIT HERE: each project's text + images ----
   name = title · cat = small pink label in the gallery popup · desc = description (shows on the row AND in the popup)
   role = your role · count = number of pieces · imgs = ['img/file-1.jpg', ...] (Design 01, 02, ...) */
const PR={
 icey:{name:'Icey Crafts PH',cat:'Social Media Design',desc:'Icey Crafts PH is my own creative brand, where I design marketing materials and social media content with a playful, personal touch. From concept to final visuals, each piece is built to tell a story, show the brand’s personality and keep the feed consistent and engaging.',role:'Founder · Creative direction · Graphic design',count:6,imgs:['img/1.png','img/2.png','img/3.png','img/4.png','img/5.png','img/6.png']},
 fnm:{name:'FNM Beyond Essential',cat:'Social Media Design · Scale with Cy',desc:'Working with FNM allowed me to explore creative storytelling in the skincare and beauty industry. I handled content planning, creative direction, and graphic design to develop engaging materials that showcased the brand’s products and connected with its target audience.',role:'Content planning · Creative direction · Graphic design',count:6,imgs:['img/fnm1.png','img/fnm2.png','img/fnm3.png','img/fnm4.png','img/fnm5.png','img/fnm6.png']},
 one:{name:'One Tolentino East Residences',cat:'Social Media Design · Scale with Cy',desc:'Working with One Tolentino East Residences introduced me to the creative side of real estate marketing. I handled content planning, creative direction, and graphic design, developing promotional materials that highlighted the property’s features and presented its value to potential buyers.',role:'Content planning · Creative direction · Graphic design',count:6,imgs:['img/ot1.png','img/ot2.png','img/ot3.png','img/ot4.png','img/ot5.png','img/ot6.png']},
 klued:{name:'Klued',cat:'Social Media Design · Klued',desc:'Working with Klued gave me the opportunity to create visual content for the skincare and beauty industry. I focused on graphic design and creative development, transforming product features and promotional ideas into engaging materials that supported the brand’s marketing and online presence.',role:'Graphic design · Creative development',count:6,imgs:['img/klued1.jpg','img/klued2.jpg','img/klued3.jpg','img/klued4.jpg','img/klued5.jpg','img/klued6.jpg'],y:true},
 dent:{name:'Dentaesthetics',cat:'Social Media Design · Scale with Cy',desc:'For Dentaesthetics, I focused on making dental-related content more engaging, approachable, and informative. Through content planning, creative direction, and graphic design, I helped communicate the clinic’s services while maintaining a professional and trustworthy visual identity.',role:'Content planning · Creative direction · Graphic design',count:6,imgs:['img/denta1.png','img/denta2.png','img/denta3.png','img/denta4.png','img/denta5.png','img/denta6.png']},
 gd:{name:'Graphic Design',cat:'Freelance & Creative Work',desc:'Posters, infographics and promotional layouts covering food, travel, health, sports and brand stories.',role:'Graphic design · Layout',count:9,ar:'4/5',imgs:['img/gd1.jpg','img/gd2.jpg','img/gd3.jpg','img/gd4.jpg','img/gd5.jpg','img/gd6.jpg','img/gd7.jpg','img/gd8.jpg','img/gd9.jpg']},
 video:{name:'Video Editing',cat:'Freelance & Creative Work',desc:'A mix of short-form and long-form edits: an advertisement, a product prototype video, a video presentation, a 2D animation, Reels and a spoken poetry piece. Tap a thumbnail to watch.',role:'Video editing',count:6,ar:'16/9',
  imgs:['img/vid1.png','img/vid2.png','img/vid3.png','img/vid4.png','img/vid5.png','img/vid6.png'],
  titles:['Advertisement','Prototype','Video Presentation','2D Animation','Reels','Spoken Poetry'],
  links:[
   'https://drive.google.com/file/d/1-19FsDs6y0ajbCYVOPGVj4Urs2hQPVWO/view?usp=sharing',
   'https://drive.google.com/file/d/15FeDcZli4BbYolJbeIa0iMOTZBFmUWC9/view?usp=sharing',
   'https://drive.google.com/file/d/1k3TpTQQKqotfTRjLufUlRDYW7Ud_61Xu/view?usp=sharing',
   'https://drive.google.com/file/d/1gTwjY4yGALpnPAzj7i_ZkFQl8li0ENza/view?usp=sharing',
   'https://drive.google.com/file/d/1hPysrBeIG-QiT3fVcSLbTLn2gwLWdpwF/view?usp=sharing',
   'https://drive.google.com/file/d/1TKD3g1p5hhpYysl44OkEI_ANs47Bp9Gz/view?usp=sharing'
  ]},
 motion:{name:'Motion Graphics',cat:'Freelance & Creative Work',desc:'Simple motion graphics, animated typography and moving visual elements made to catch attention on the feed.',role:'Motion graphics',count:6,ar:'4/5',direct:true,
  imgs:['img/gif1.png','img/gif2.png','img/gif3.png','img/gif4.png','img/gif5.png','img/gif6.png'],
  links:[
   'https://drive.google.com/file/d/1LkoULMtNsmSiTj7l6BqbWGpHaq5x032V/view?usp=sharing',
   'https://drive.google.com/file/d/1l6Dxg2AIvtmz43JYvy_rhDjdqJdG1IzR/view?usp=sharing',
   'https://drive.google.com/file/d/1YBa692QWevYL9aoOxKIURAAG94CADa-x/view?usp=sharing',
   'https://drive.google.com/file/d/18MPzljq9KTLOIXPBihuozYd08tC3bGkt/view?usp=sharing',
   'https://drive.google.com/file/d/1AYYsk7gNcvUyneuFfLGhJBXYwqPYC2V4/view?usp=sharing',
   'https://drive.google.com/file/d/1eO7bNgm5uwH2jXO0t9og77NE9Nc4jHJ3/view?usp=sharing'
  ]}
};
const FREELANCE=['gd','video','motion'];
const BRANDS=['fnm','one'];

/* ---------- helpers ---------- */
const ar=(p,i)=>p.ar||AR[i%AR.length];
const lab=(p,i)=>`${p.name}<small>Design ${String(i+1).padStart(2,'0')} · add image</small>`;
const ph=(p,i,y)=>`<div class="ph${y?' y':''}" style="--ar:${ar(p,i)}"><span>${lab(p,i)}</span></div>`;
const img=(p,i)=>`<img src="${p.imgs[i]}" alt="${p.titles&&p.titles[i]?p.titles[i]:p.name+' — design '+(i+1)}" loading="lazy" decoding="async">`;
const item=(id,p,i,y)=>{const has=!!p.imgs[i];return `<button class="item${has?' has':''}" style="--ar:${ar(p,i)}" data-open="${id}" data-i="${i}" data-cur="View" aria-label="Open ${p.name}, design ${i+1}">${has?img(p,i):ph(p,i,y)}</button>`};
const rail=(id,p,y)=>Array.from({length:p.count},(_,i)=>item(id,p,i,y)).join('');

/* ---------- render ---------- */
const slide=(k,p,i)=>`<div class="sl" data-brand="${k}">${item(k,p,i,p.y)}<p class="cap">${p.name} · ${String(i+1).padStart(2,'0')}</p></div>`;
const SETS={icey:['icey'],scy:BRANDS,klued:['klued'],dent:['dent']};
$$('[data-car]').forEach(c=>{const ks=SETS[c.dataset.car];if(ks)$('.track',c).innerHTML=ks.map(k=>Array.from({length:PR[k].count},(_,i)=>slide(k,PR[k],i)).join('')).join('')});
const SOCIAL=['icey','klued'];
const SCY={title:'Scale with <b>Cy</b>',tag:'ongoing collaboration',desc:'Being part of Scale with Cy allowed me to work with different brands and explore how creativity supports their marketing goals. My role involved content planning, creative direction, and graphic design, translating marketing strategies into engaging content tailored to each brand’s identity and audience. From developing concepts to bringing ideas to life through visual materials, I contributed to shaping each brand’s online presence.',items:['fnm','dent','one']};
const TAG={gd:'Graphic design · portrait posts',video:'Video editing · watch the edits',motion:'Motion graphics · animated posts',icey:'Brand · Marketing creative',fnm:'Scale with Cy · ongoing collaboration',one:'Scale with Cy · ongoing collaboration',klued:'Brand · Social media design',dent:'Scale with Cy · ongoing collaboration'};
const thumbs=p=>[0,1,2].map(i=>p.imgs[i]?`<img src="${p.imgs[i]}" alt="" loading="lazy" decoding="async">`:`<em></em>`).join('');
const idxRow=(k,n,soon)=>{const p=PR[k];return `<li><button class="ix" data-open="${k}" data-cur="Open"><i>0${n+1}</i><span class="ix-t"><b>${p.name}</b><small>${soon?'Projects to be added':TAG[k]}</small></span><span class="ix-th" aria-hidden="true">${thumbs(p)}</span><span class="ix-c">${soon?'coming soon':p.count+' pieces'}</span><u aria-hidden="true">↗</u></button></li>`};
const gc=(k,j)=>{const p=PR[k];return `<button class="gc" data-open="${k}" data-cur="Open"><span class="gc-top"><i>03.${j+1}</i><span class="ix-c">${p.count} pieces</span></span><span class="gc-th" aria-hidden="true">${thumbs(p)}</span><b>${p.name}</b><small>${TAG[k]}</small><u aria-hidden="true">↗</u></button>`};
const grpRow=()=>{const tot=SCY.items.reduce((a,k)=>a+PR[k].count,0);return `<li class="grp"><div class="grp-in"><span class="grp-st">${SCY.tag} ✦</span><div class="grp-h"><i>03</i><div><h4>${SCY.title}</h4><p>${SCY.desc}</p><small>${SCY.items.length} brands · ${tot} pieces</small></div></div><div class="grp-g">${SCY.items.map(gc).join('')}</div></div></li>`};
$('#idx1').innerHTML=SOCIAL.map((k,n)=>idxRow(k,n,false)).join('')+grpRow();
$('#idx').innerHTML=FREELANCE.map((k,n)=>idxRow(k,n,!PR[k].imgs.length)).join('');

/* ---------- split text ---------- */
$$('[data-split]').forEach(el=>{const t=el.textContent.trim();let n=0;
 const words=t.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<span class="ch" style="--i:${n++}">${c}</span>`).join('')}</span>`).join(' ');
 el.innerHTML=`<span class="sr">${t}</span><span aria-hidden="true">${words}</span>`});
const ld=$('#ldr'),t0=performance.now();let started=false;
const start=()=>{if(started)return;started=true;ld.classList.add('done');
 setTimeout(()=>{$$('.hero [data-split]').forEach(e=>e.classList.add('in'));document.body.classList.add('ready')},rm?0:450);
 setTimeout(()=>document.documentElement.classList.add('settled'),2800);setTimeout(()=>ld.remove(),1600)};
const go=()=>setTimeout(start,rm?0:Math.max(0,800-(performance.now()-t0)));
document.readyState==='complete'?go():addEventListener('load',go);setTimeout(start,2400);

/* ---------- reveal on scroll (position-based, no IntersectionObserver clipping bug) ---------- */
const count=el=>{const n=+el.dataset.count,f=v=>Math.round(v).toLocaleString('en-US');if(rm){el.textContent=f(n);return}const t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/1300);el.textContent=f(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const rv=$$('[data-split]:not(.hero [data-split]),.rv,.rvc');
const chk=()=>rv.forEach(e=>{if(!e.classList.contains('in')&&e.getBoundingClientRect().top<innerHeight*.9){e.classList.add('in');$$('[data-count]',e).forEach(count)}});

/* ---------- scroll: progress, header, active nav ---------- */
const hd=$('#hd'),bar=$('#bar'),links=$$('nav a:not(.navcta)'),secs=$$('main section[id]');
let tick=false;
const onScroll=()=>{tick=false;chk();
 bar.style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+'%';
 hd.classList.toggle('solid',scrollY>innerHeight*.7);
 let cur='';secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
 links.forEach(a=>a.classList.toggle('on',a.hash==='#'+cur));v4Scroll(cur)};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);onScroll();

/* ---------- nav ---------- */
const nv=$('#nv'),bg=$('#bg');
const nav=o=>{nv.classList.toggle('open',o);hd.classList.toggle('menu',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
bg.onclick=()=>nav(!nv.classList.contains('open'));$$('nav a').forEach(a=>a.addEventListener('click',()=>nav(false)));

/* ---------- cursor, tilt, hero parallax (fine pointers only) ---------- */
if(fine&&!rm){
 document.body.classList.add('fine');const cur=$('#cur'),cl=$('span',cur);
 let tx=0,ty=0,cx=0,cy=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY});
 const loopC=()=>{cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loopC)};loopC();
 document.addEventListener('pointerover',e=>{const t=e.target.closest('[data-cur]');cur.classList.toggle('big',!!t);if(t)cl.textContent=t.dataset.cur});
 $$('.tilt,.item').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--rx',(-y*10)+'deg');el.style.setProperty('--mx',((x+.5)*100)+'%');el.style.setProperty('--my',((y+.5)*100)+'%');el.style.setProperty('--ry',(x*12)+'deg')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})});
 const hero=$('.hero');hero.addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$('[data-depth]',hero).forEach(d=>{const k=+d.dataset.depth;d.style.translate=`${x*k}px ${y*k}px`})});
}

/* ---------- services ---------- */
$$('.srv .row').forEach(b=>b.onclick=()=>{const open=b.getAttribute('aria-expanded')==='true';
 $$('.srv .row').forEach(r=>{r.setAttribute('aria-expanded','false');r.nextElementSibling.classList.remove('open')});
 if(!open){b.setAttribute('aria-expanded','true');b.nextElementSibling.classList.add('open')}});

/* ---------- category tabs ---------- */
const cats=$$('.cat');
/* smooth panel switch: old rows slide out, container eases to new height, new rows slide in (staggered) */
const wps=document.createElement('div');wps.className='wps';
$('.wp').before(wps);$$('.wp').forEach(p=>wps.appendChild(p));
let tabAnims=[],tk=0;
const rows=p=>[...p.querySelectorAll('.note2,.idx>li')];
const showCat=c=>{
 const prev=cats.find(x=>x.classList.contains('on'));
 cats.forEach(x=>{const on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});
 const pf=prev&&$('#'+prev.getAttribute('aria-controls')),pt=$('#'+c.getAttribute('aria-controls'));
 tk++;tabAnims.forEach(a=>a.cancel());tabAnims=[];wps.style.height='';
 const from=prev&&prev!==c?pf:pt;
 $$('.wp').forEach(p=>p.hidden=p!==from);
 if(from===pt)return;
 if(rm||!pt.animate){from.hidden=true;pt.hidden=false;return}
 const my=tk,dir=cats.indexOf(c)>cats.indexOf(prev)?1:-1,h0=wps.offsetHeight,E='cubic-bezier(.2,.8,.2,1)';
 wps.style.height=h0+'px';
 const out=rows(from).map((r,i)=>r.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-36*dir}px)`}],{duration:240,delay:i*35,easing:'cubic-bezier(.5,0,.8,.4)',fill:'both'}));
 tabAnims=out;
 Promise.all(out.map(a=>a.finished)).then(()=>{
  if(my!==tk)return;
  from.hidden=true;out.forEach(a=>a.cancel());pt.hidden=false;
  wps.style.height='auto';const h1=wps.offsetHeight;wps.style.height=h0+'px';
  const ha=wps.animate([{height:h0+'px'},{height:h1+'px'}],{duration:480,easing:E});
  const ins=rows(pt).map((r,i)=>r.animate([{opacity:0,transform:`translateX(${36*dir}px)`},{opacity:1,transform:'none'}],{duration:560,delay:60+i*70,easing:E,fill:'both'}));
  tabAnims=[ha,...ins];wps.style.height=h1+'px';
  Promise.all(tabAnims.map(a=>a.finished)).then(()=>{if(my!==tk)return;tabAnims.forEach(a=>a.cancel());tabAnims=[];wps.style.height=''}).catch(()=>{});
 }).catch(()=>{});
};
cats.forEach((c,i)=>{c.onclick=()=>showCat(c);c.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=cats[1-i];showCat(n);n.focus()}}});

/* ---------- lightbox (with View Transitions: shared-element morph) ---------- */
const vt=(fn,kind)=>{if(!document.startViewTransition||rm){fn();return null}
 const R=document.documentElement;if(kind)R.dataset.vt=kind;const t=document.startViewTransition(fn);t.finished.finally(()=>{delete R.dataset.vt});return t};
const lb=$('#lb'),vw=$('#vw');let cur=null,idx=0,opener=null;
const big=(p,i)=>p.imgs[i]?(!p.links?`<div class="vfr" style="--ar:4/5">${img(p,i)}</div>`:img(p,i)):ph(p,i,p.y);
/* portrait viewer: wide/square images are cropped to 4:5; images already taller than 4:5 keep their full shape */
const fitFrame=f=>{const im=f&&f.querySelector('img');if(!im)return;const set=()=>{if(im.naturalWidth&&im.naturalHeight/im.naturalWidth>1.25)f.style.setProperty('--ar',im.naturalWidth+'/'+im.naturalHeight)};im.complete?set():im.addEventListener('load',set)};
const draw=()=>{const vl=$('#vl'),l=cur.links&&cur.links[idx];vl.hidden=!cur.links;if(cur.links){vl.classList.toggle('off',!l);if(l){vl.href=l;vl.textContent='▶ Watch video ↗'}else{vl.removeAttribute('href');vl.textContent='Link coming soon'}}
 const tt=cur.titles&&cur.titles[idx];
 $('#vi').innerHTML=big(cur,idx);fitFrame($('#vi .vfr'));$('#vn').textContent=`${idx+1} / ${cur.count}`+(tt?` · ${tt}`:'')};
const open=(id,i,o)=>{cur=PR[id];opener=o||document.activeElement;
 $('#lc').textContent=cur.cat;$('#lt').textContent=cur.name;$('#ld').textContent=cur.desc;
 $('#lm').innerHTML=`<span><small>My role</small>${cur.role||'to be added'}</span>`;
$('#lg').className='lgrid'+(cur.direct?' direct':cur.links?' land':'');
 $('#lg').innerHTML=Array.from({length:cur.count},(_,k)=>{const t=`<button data-v="${k}" aria-label="View design ${k+1}">${cur.imgs[k]?img(cur,k):ph(cur,k,cur.y)}${cur.links?'<span class="pl" aria-hidden="true">▶</span>':''}</button>`;
  if(cur.direct)return `<a class="go" href="${cur.links[k]}" target="_blank" rel="noopener" data-cur="Play" aria-label="Play motion ${k+1}">${img(cur,k)}<span class="pl" aria-hidden="true">▶</span></a>`;
  if(cur.direct)return `<a class="go" href="${cur.links[k]}" target="_blank" rel="noopener" data-cur="Play" aria-label="Play motion ${k+1}">${img(cur,k)}<span class="pl" aria-hidden="true">▶</span></a>`;
  if(!cur.links)return t;const l=cur.links[k];
  const tt=cur.titles&&cur.titles[k];
  return `<div class="vt">${t}<a class="vl${l?'':' off'}"${l?` href="${l}" target="_blank" rel="noopener"`:''}>${l?'▶ '+(tt?tt+' ↗':'Watch video ↗'):'Link coming soon'}</a></div>`}).join('');
 vw.hidden=true;lb.hidden=false;document.body.style.overflow='hidden';
 if(i>=0){view(i)}else $('#lx').focus()};
const bx=$('.box');let gTop=0;
const view=i=>{if(vw.hidden){gTop=bx.scrollTop;bx.scrollTop=0}idx=(i+cur.count)%cur.count;draw();vw.hidden=false;$('#vc').focus()};
const close=()=>{const m=!vw.hidden&&$('#vi').firstElementChild,o=opener&&document.contains(opener)&&opener.classList.contains('item')?opener:null;
 if(m&&o)m.style.viewTransitionName='proj';
 const t=vt(()=>{if(m&&o){m.style.viewTransitionName='';o.style.viewTransitionName='proj'}lb.hidden=true;document.body.style.overflow=''});
 const fin=()=>{if(o)o.style.viewTransitionName='';opener&&opener.focus&&opener.focus()};t?t.finished.finally(fin):fin()};
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');
 if(o){const i=o.dataset.i!==undefined?+o.dataset.i:-1,isItem=o.classList.contains('item');if(isItem)o.style.viewTransitionName='proj';
  const t=vt(()=>{if(isItem)o.style.viewTransitionName='';open(o.dataset.open,i,o);const m=$('#vi').firstElementChild;if(isItem&&m)m.style.viewTransitionName='proj'});
  const fin=()=>{const m=$('#vi').firstElementChild;if(m)m.style.viewTransitionName='';o.style.viewTransitionName=''};t?t.finished.finally(fin):fin()}
 const v=e.target.closest('[data-v]');if(v)view(+v.dataset.v)});
$('#lx').onclick=close;lb.onclick=e=>{if(e.target===lb)close()};
$('#vc').onclick=()=>{vw.hidden=true;bx.scrollTop=gTop;$('#lx').focus()};$('#vp').onclick=()=>view(idx-1);$('#vx').onclick=()=>view(idx+1);
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!lb.hidden)vw.hidden?close():(vw.hidden=true);else nav(false);return}
 if(!lb.hidden&&!vw.hidden){if(e.key==='ArrowRight')view(idx+1);if(e.key==='ArrowLeft')view(idx-1)}});

/* ---------- social links (config at top of file) ---------- */
$$('[data-social]').forEach(a=>{const s=SOCIALS[a.dataset.social];if(!s)return;
 const u=(s.url||'').trim(),h=$('small',a);
 if(u){a.href=a.dataset.social==='email'?'mailto:'+u:u;if(!a.href.startsWith('mailto')){a.target='_blank';a.rel='noopener noreferrer'}if(h)h.textContent=s.handle}
 else{(a.closest('li')||a).hidden=true}});

/* ======================= v4 enhancements ======================= */
var dotsEl,ghosts,heroEl;
heroEl=$('.hero');ghosts=$$('.ghost');
dotsEl=document.createElement('nav');dotsEl.className='dots';dotsEl.setAttribute('aria-label','Sections');
[['top','Home'],['about','About'],['services','Services'],['work','Work'],['packages','Packages'],['process','Process'],['contact','Contact']].forEach(([id,t])=>{const a=document.createElement('a');a.href='#'+id;a.dataset.t=t;a.setAttribute('aria-label',t);dotsEl.appendChild(a)});
document.body.appendChild(dotsEl);
function v4Scroll(cur){if(!dotsEl)return;
 $$('a',dotsEl).forEach(a=>a.classList.toggle('on',a.hash==='#'+cur));
 heroEl.style.setProperty('--hp',Math.min(1,scrollY/innerHeight).toFixed(3));
 ghosts.forEach(g=>{const r=g.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)g.style.setProperty('--gy',((r.top+r.height/2-innerHeight/2)*-.1).toFixed(1)+'px')})}
if(!rm){/* scroll-velocity marquee */
 const mq=$('.marq div');let mx=0,ly=scrollY,vel=0;
 const loop=()=>{const dy=scrollY-ly;ly=scrollY;vel+=(dy-vel)*.1;mx-=1+Math.abs(vel)*.6;const w=mq.scrollWidth/3;if(-mx>=w)mx+=w;mq.style.transform=`translateX(${mx}px)`;requestAnimationFrame(loop)};loop()}
if(fine&&!rm){
 $$('.btn,.navcta,.rbtn button,.vnav button').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.translate=`${(e.clientX-r.left-r.width/2)*.28}px ${(e.clientY-r.top-r.height/2)*.4}px`});el.addEventListener('pointerleave',()=>{el.style.translate=''})});
 heroEl.addEventListener('pointermove',e=>{const r=heroEl.getBoundingClientRect();heroEl.style.setProperty('--mx',(e.clientX-r.left)+'px');heroEl.style.setProperty('--my',(e.clientY-r.top)+'px')});
}
/* ---------- carousels: arrows, drag, swipe, keyboard, progress ---------- */
$$('[data-car]').forEach(c=>{
 const tr=$('.track',c),sl=$$('.sl,.pk',tr),mid=c.dataset.align==='center',chips=$$('[data-jump]',c.closest('.proj')||c),cc=document.createElement('div');
 cc.className='cc';cc.innerHTML='<button class="ar" data-d="-1" aria-label="Previous">←</button><div class="cp" aria-hidden="true"><i></i></div><span class="cn" aria-live="polite"></span><button class="ar" data-d="1" aria-label="Next">→</button>';c.appendChild(cc);
 const bar=$('i',cc),cn=$('.cn',cc),[pv,nx]=$$('.ar',cc),pad=()=>parseFloat(getComputedStyle(tr).paddingLeft)||0,beh=()=>rm?'auto':'smooth',p2=n=>String(n).padStart(2,'0');
 const near=()=>{const m=tr.scrollLeft+tr.clientWidth/2;let k=0,d=1e9;sl.forEach((s,i)=>{const x=Math.abs(s.offsetLeft+s.offsetWidth/2-m);if(x<d){d=x;k=i}});return k};
 const first=()=>{if(tr.scrollLeft>=tr.scrollWidth-tr.clientWidth-4)return sl.length-1;const l=tr.scrollLeft+pad()+4;return Math.max(0,sl.findIndex(s=>s.offsetLeft+s.offsetWidth>l))};
 const cur=()=>mid?near():first();
 const to=(i,now)=>{const s=sl[Math.max(0,Math.min(sl.length-1,i))];tr.scrollTo({left:mid?s.offsetLeft-(tr.clientWidth-s.offsetWidth)/2:s.offsetLeft-pad(),behavior:now?'auto':beh()})};
 const stepBy=d=>mid?to(near()+d):tr.scrollBy({left:d*tr.clientWidth*.8,behavior:beh()});
 const upd=()=>{const max=tr.scrollWidth-tr.clientWidth,w=Math.min(1,tr.clientWidth/tr.scrollWidth),k=cur();
  bar.style.width=(w*100)+'%';bar.style.left=(max>0?tr.scrollLeft/max*(1-w)*100:0)+'%';
  pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft>max-4;cn.textContent=`${p2(k+1)} / ${p2(sl.length)}`;
  if(mid)sl.forEach((s,i)=>s.classList.toggle('act',i===k));
  else{const r=tr.getBoundingClientRect(),m=r.left+r.width/2;$$('.item',tr).forEach(it=>{const b=it.getBoundingClientRect();it.style.scale=(1-Math.min(1,Math.abs(b.left+b.width/2-m)/(r.width*.7))*.09).toFixed(3)})}
  chips.forEach(ch=>ch.classList.toggle('on',!!sl[k]&&ch.dataset.jump===sl[k].dataset.brand))};
 let pend=false,down=false,sx=0,s0=0,lx=0,v=0,moved=0;
 [pv,nx].forEach(b=>b.onclick=()=>stepBy(+b.dataset.d));
 chips.forEach(ch=>ch.onclick=()=>to(sl.findIndex(s=>s.dataset.brand===ch.dataset.jump)));
 tr.addEventListener('scroll',()=>{if(!pend){pend=true;requestAnimationFrame(()=>{pend=false;upd()})}},{passive:true});
 addEventListener('resize',upd);
 tr.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d&&e.target===tr){e.preventDefault();stepBy(d)}});
 tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||e.target.closest('[contenteditable]'))return;down=true;moved=0;sx=lx=e.clientX;s0=tr.scrollLeft;v=0;tr.classList.add('drag')});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));v=e.clientX-lx;lx=e.clientX;tr.scrollLeft=s0-dx});
 addEventListener('pointerup',()=>{if(!down)return;down=false;tr.classList.remove('drag');if(moved>6){if(mid)to(near());else tr.scrollTo({left:tr.scrollLeft-v*8,behavior:beh()})}});
 tr.addEventListener('click',e=>{if(moved>6){e.stopPropagation();e.preventDefault();moved=0;return}const s=mid&&e.target.closest('.pk');if(s&&!s.classList.contains('act')){e.preventDefault();to(sl.indexOf(s))}},true);
 tr.addEventListener('dragstart',e=>e.preventDefault());
 if(c.dataset.start!==undefined){const init=()=>{to(+c.dataset.start,true);upd()};requestAnimationFrame(init);addEventListener('load',init)}
 upd();
});
onScroll();
})();
/* ---------- v6: staggered pop-in for service cards, process steps, testimonials ---------- */
(()=>{const els=[...document.querySelectorAll('.sv,.tl5 li,.tm blockquote')];
 if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('pop'));return}
 els.forEach(e=>{const sib=[...e.parentElement.children];e.style.setProperty('--pd',(sib.indexOf(e)%4)*.09+'s')});
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('pop');io.unobserve(x.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 els.forEach(e=>io.observe(e));setTimeout(()=>els.forEach(e=>e.classList.add('pop')),6000)})();