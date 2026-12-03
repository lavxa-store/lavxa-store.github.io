const WA='201515353615';
const IPN='mo.afsha@instapay',IPNLINK='https://ipn.eg/S/mo.afsha/instapay/2KRkgh';
const DACTS='<div class="acts"><button class="btn" id="dbuy" style="background:#e20f27">📥 اشتري وحمل فورًا</button></div>';
const dg0=x=>String(x).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');
let CATS=[['all','الكل'],['home','أدوات منزلية'],['acc','إكسسوارات وإلكترونيات'],['med','منتجات طبية ورياضية'],['kids','الأطفال'],['cars','السيارات'],['care','العناية والتجميل']];
const DCATS=(window.DSEC||[]).map(s=>[s.k,s.n,s.e,s.g]);
const isDigi=p=>p&&p.c&&p.c[0]==='d';
let P=[],cart=JSON.parse(localStorage.getItem('lv_cart')||'[]');
const $=s=>document.querySelector(s),app=$('#app');
const fmt=n=>n.toLocaleString('ar-EG')+' ج.م';
(function(){try{const m=location.search.match(/[?&]ref=([a-z0-9]{3,12})/i);if(m){const c=m[1].toLowerCase();localStorage.setItem('lv_ref',JSON.stringify({c,t:Date.now()}));if(!sessionStorage.getItem('lv_hit_'+c)){sessionStorage.setItem('lv_hit_'+c,'1');fetch(LV.url+'/rest/v1/rpc/aff_hit',{method:'POST',headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_code:c})}).catch(()=>{})}}}catch(e){}})();
function refCode(){try{const o=JSON.parse(localStorage.getItem('lv_ref')||'null');if(o&&o.c&&Date.now()-o.t<2592e6)return o.c}catch(e){}return null}

const price=p=>p.s||p.p;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1800)}
let favs=[];try{favs=JSON.parse(localStorage.getItem('lv_fav')||'[]')}catch(e){}
function paintTabs(){const n=cart.reduce((a,i)=>a+i.q,0),c=document.getElementById('tcn'),f=document.getElementById('tfn');if(c){c.textContent=n;c.hidden=!n}if(f){f.textContent=favs.length;f.hidden=!favs.length}document.querySelectorAll('[data-fv]').forEach(e=>e.classList.toggle('on',favs.includes(e.dataset.fv)))}
function save(){localStorage.setItem('lv_cart',JSON.stringify(cart));$('#cartN').textContent=cart.reduce((a,i)=>a+i.q,0);paintTabs()}
const BUNS={"d72796a4-1e2f-464c-92d1-af3b0425a998":{"2":[420,1],"3":[580,1]},"4dd07c11-85e5-42fe-a213-e07995cbc0ff":{"2":[1340,0]},"25899ce0-76e8-4c74-be86-bf4e5800914a":{"2":[750,0]},"a6618a5f-4a89-4c48-98c7-87714cc41d86":{"2":[530,0]},"64385a9d-7dbc-4e76-8324-3c69c1e470a1":{"2":[480,0]},"c4b9df96-d6ac-40b0-bdee-29b13b896d21":{"2":[760,0]},"7c9fb960-1f20-4cd2-8dbf-0d5894c8c248":{"2":[650,0],"3":[945,0]},"d7d48b3f-2a86-43cf-84f0-afb94599d2f3":{"2":[650,0]},"b9e32488-d118-4f6c-b280-3e1dfe6aa555":{"2":[540,0],"3":[780,0]},"dbb49b79-9047-4357-8aec-8ed720c28704":{"2":[550,0],"3":[795,0]},"528d169c-da87-418d-a7b4-aa86dfbad39e":{"2":[1100,1],"3":[1550,1]},"dc286959-d65f-42bf-8956-abba36e42ef8":{"2":[1130,1],"3":[1560,1]},"d2ec930a-153b-4f4f-8eb4-88e7b7bc64ef":{"2":[800,1],"3":[1050,1]},"9897b93b-5c23-405d-973e-a9bd7ce95a1d":{"2":[1400,1],"3":[2000,1]},"2afcf753-96e0-4635-b288-73637b5df706":{"2":[1400,1],"3":[2000,1]},"2696b71f-5202-4b97-8df5-ecd59e9e908c":{"2":[1520,1],"3":[2180,1]},"e019fcd0-3e22-453c-9d09-8e570e51420a":{"2":[520,0],"3":[765,0]},"9c34a731-2aad-4679-9b22-4736c5dd5a7e":{"2":[660,0]},"ec20c0ad-8c17-4e46-880b-da49de29b3dc":{"2":[520,0]},"c9fde834-647c-4197-9f55-2f357c53eb63":{"2":[580,0]},"b981cd85-762c-45ba-8dbf-8ca7022dccc0":{"2":[760,0]},"7c784409-14f7-472d-85a5-721aeb5494aa":{"2":[950,0],"3":[1395,0]},"bbc44ae2-52ca-44ee-9878-1c76cff02551":{"2":[1360,0],"3":[2010,0]},"02e3dd12-c1df-4d6b-960f-5c3716d1e2a0":{"2":[3200,0],"3":[4600,0]},"ec7978fa-d45c-4872-9ea1-e7d4ea3d474c":{"2":[870,0],"3":[1260,0]},"a46739be-9d9e-43dc-b12d-fa376290ec1a":{"2":[570,0],"3":[840,0]},"d02c73ac-dee5-48a7-8718-1c29d3d111cf":{"2":[750,0]}};
const BUN={2:420,3:580};
const tierCost=(id,u,q)=>{const b=BUNS[id];if(!b)return u*q;const t={1:u};if(b[2])t[2]=b[2][0];if(b[3])t[3]=b[3][0];const dp=[0];for(let n=1;n<=q;n++){let m=Infinity;for(const k in t)if(n>=+k)m=Math.min(m,dp[n-+k]+t[k]);dp[n]=m}return dp[q]};
const lineTotal=i=>tierCost(i.id,i.price,i.q);
const FEAT='d72796a4-1e2f-464c-92d1-af3b0425a998';
const mk=p=>{if(!isDigi(p)||!(+p.m>0))return null;const u=price(p),m=+p.m;if(m<=u)return null;return{m,sv:m-u,pc:Math.round((1-u/m)*100)}};
const mkH=p=>{const k=mk(p);return k?`<s>${fmt(k.m)}</s><span class="msv">وفّرت ${fmt(k.sv)} (${k.pc}%)</span>`:''};
function card(p){const off=p.s?Math.round((1-p.s/p.p)*100):0;
 return `<a class="card rv${p.id===FEAT?' fcard':''}" href="#/p/${p.id}">${p.id===FEAT?'<span class="star">⭐ المنتج المميز</span>':''}${off?`<span class="off">-${off}%</span>`:''}${isDigi(p)?'<span class="dgb">📥 تحميل فوري</span>':''}<span class="fv${favs.includes(p.id)?' on':''}" data-fv="${p.id}" role="button" aria-label="المفضلة"></span><div class="im"><img loading="lazy" src="${p.img[0]}" alt="${esc(p.n)}"></div>${p.out?'<span class="sold">نفدت الكمية</span>':''}${p.free&&!p.out?'<span class="fs">شحن مجاني</span>':''}<div class="in"><h3>${esc(p.n)}</h3><div class="pr"><b>${fmt(price(p))}</b>${p.s?`<s>${fmt(p.p)}</s>`:''}${mkH(p)}</div></div></a>`}
const STRIPS=new Set();let stripRaf=0;
function stripWrap(r,half,rtl){let s=r.scrollLeft;if(rtl){if(s<=-half)r.scrollLeft=s+half;else if(s>0)r.scrollLeft=s-half}else{if(s>=half)r.scrollLeft=s-half;else if(s<0)r.scrollLeft=s+half}}
function initStrips(){document.querySelectorAll('.row.auto').forEach(r=>{if(r._strip)return;
 const st=r._strip={dir:r.classList.contains('rev')?-1:1,pauseUntil:Date.now()+1200,dragging:false,moved:0};
 STRIPS.add(r);
 r.addEventListener('pointerdown',e=>{st.pauseUntil=Date.now()+3e4;if(e.pointerType==='mouse'){st.dragging=true;st.lx=e.clientX;st.moved=0;r.classList.add('grabbing');try{r.setPointerCapture(e.pointerId)}catch(x){}}});
 r.addEventListener('pointermove',e=>{if(st.dragging){const dx=e.clientX-st.lx;st.lx=e.clientX;r.scrollLeft-=dx;st.moved+=Math.abs(dx)}});
 const end=()=>{st.dragging=false;r.classList.remove('grabbing');st.pauseUntil=Date.now()+2500};
 r.addEventListener('pointerup',end);r.addEventListener('pointercancel',end);
 r.addEventListener('wheel',()=>{st.pauseUntil=Date.now()+2500},{passive:true});
 r.addEventListener('touchstart',()=>{st.pauseUntil=Date.now()+3e4},{passive:true});
 r.addEventListener('touchend',()=>{st.pauseUntil=Date.now()+2500},{passive:true});
 r.addEventListener('click',e=>{if(st.moved>8){e.preventDefault();e.stopPropagation();st.moved=0}},true)});
 if(!stripRaf){let last=performance.now();const tick=t=>{const dt=Math.min(50,t-last);last=t;
  STRIPS.forEach(r=>{if(!document.contains(r)){STRIPS.delete(r);return}
   const st=r._strip;if(!st)return;const trk=r.querySelector('.trk');if(!trk)return;const half=trk.scrollWidth/2;if(half<10)return;
   const rtl=getComputedStyle(r).direction==='rtl';
   if(Date.now()<st.pauseUntil){stripWrap(r,half,rtl);return}
   r.scrollLeft+=st.dir*dt*0.05*(rtl?-1:1);stripWrap(r,half,rtl)});
  stripRaf=requestAnimationFrame(tick)};stripRaf=requestAnimationFrame(tick)}}
function reveal(){setTimeout(()=>document.querySelectorAll('.rv').forEach(e=>e.classList.add('in')),2500);if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 initStrips();document.querySelectorAll('.card').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});c.addEventListener('mouseleave',()=>c.style.transform='')})}

/* site config (managed from the admin assistant) */
let SITE={};try{SITE=JSON.parse(localStorage.getItem('lv_site')||'{}')}catch(e){}
function lighten(h){const n=parseInt(h.slice(1),16),f=x=>Math.round(x+(255-x)*.25);return '#'+[n>>16&255,n>>8&255,n&255].map(f).map(x=>x.toString(16).padStart(2,'0')).join('')}
function applySite(c){SITE=c||{};
 if(Array.isArray(SITE.cats)&&SITE.cats.length)CATS=[['all','الكل'],...SITE.cats.map(x=>[x.k,x.n,x.img||''])];
 const rs=document.documentElement.style;if(/^#[0-9a-f]{6}$/i.test(SITE.color||'')){rs.setProperty('--r',SITE.color);rs.setProperty('--r2',lighten(SITE.color))}else{rs.removeProperty('--r');rs.removeProperty('--r2')}
 const m=document.querySelector('.marquee');if(m&&Array.isArray(SITE.bar)&&SITE.bar.length){const s=SITE.bar.map(t=>`<span>${esc(t)}</span>`).join('');m.innerHTML=s+s}
 const lg=document.querySelectorAll('.logo img,.ftr img');if(SITE.logo)lg.forEach(i=>i.src=SITE.logo);const fd=document.querySelector('.ftr div:nth-child(2)');if(fd){fd.querySelectorAll('.ipg').forEach(x=>x.remove());(SITE.pages||[]).forEach(pg=>{const e=document.createElement('a');e.className='tlink ipg';e.href='#/i/'+encodeURIComponent(pg.k);e.textContent=pg.t;e.style.display='block';fd.insertBefore(e,fd.querySelector('b'))})}const f=document.querySelector('.ftr p');if(f&&SITE.foot)f.textContent=SITE.foot;
 const t=document.querySelector('.ftr .small');if(t&&SITE.note!==undefined&&SITE.note!==null)t.textContent=SITE.note}
applySite(SITE);
(async()=>{try{const r=await fetch(LV.url+'/rest/v1/site?key=eq.cfg&select=value',{headers:{apikey:LV.key}});if(r.ok){const j=await r.json();if(j[0]){const s=JSON.stringify(j[0].value);if(s!==JSON.stringify(SITE)){localStorage.setItem('lv_site',s);applySite(j[0].value);try{route()}catch(e){}}}}}catch(e){}})();
function catsBar(cur){$('#cats').innerHTML=CATS.map(([k,n])=>`<a href="#/${k==='all'?'':'c/'+k}" class="${cur===k?'on':''}">${n}</a>`).join('')}
const ART={
shoes:'<i class="sl s1"></i><i class="sl s2"></i><i class="sl s3"></i><svg class="shoe" viewBox="0 0 140 60"><path d="M4 44c0-8 4-10 10-12l18-6 10-14c3-4 8-3 11 0l6 8c8 6 22 8 40 10 12 2 36 4 36 14v6H4z" fill="#fff"/><path d="M4 50h132" stroke="#e20f27" stroke-width="6"/><path d="M52 18l8 8M60 14l8 8M68 14l8 8" stroke="#e20f27" stroke-width="3" stroke-linecap="round"/></svg>',
home:'<b class="bb b1"></b><b class="bb b2"></b><b class="bb b3"></b><b class="bb b4"></b><svg class="lamp" viewBox="0 0 60 90"><path d="M10 40L20 6h20l10 34z" fill="#f5a524"/><rect x="28" y="40" width="4" height="36" fill="#7a4a10"/><ellipse cx="30" cy="80" rx="16" ry="5" fill="#7a4a10"/></svg>',
acc:'<i class="scan"></i><i class="ring r1"></i><i class="ring r2"></i><svg class="ph" viewBox="0 0 50 90"><rect x="3" y="3" width="44" height="84" rx="9" fill="#0b1230" stroke="#4de1ff" stroke-width="3"/><rect x="9" y="12" width="32" height="60" rx="3" fill="#13306b"/><circle cx="25" cy="80" r="3" fill="#4de1ff"/></svg>',
kids:'<svg class="bl l1" viewBox="0 0 40 70"><ellipse cx="20" cy="22" rx="16" ry="20" fill="#ff6b9a"/><path d="M20 42v26" stroke="#888"/></svg><svg class="bl l2" viewBox="0 0 40 70"><ellipse cx="20" cy="22" rx="16" ry="20" fill="#4dd0e1"/><path d="M20 42v26" stroke="#888"/></svg><svg class="bl l3" viewBox="0 0 40 70"><ellipse cx="20" cy="22" rx="16" ry="20" fill="#ffd54f"/><path d="M20 42v26" stroke="#888"/></svg><b class="st t1">★</b><b class="st t2">★</b><b class="st t3">★</b>',
med:'<svg class="ecg" viewBox="0 0 400 60" preserveAspectRatio="none"><polyline points="0,30 90,30 110,30 125,6 140,54 155,30 230,30 250,30 265,10 280,50 295,30 400,30" fill="none" stroke="#14b8a6" stroke-width="3"/></svg><b class="cr c1">+</b><b class="cr c2">+</b><b class="cr c3">+</b>',
cars:'<i class="road"></i><svg class="car" viewBox="0 0 120 50"><path d="M6 34c0-6 4-9 10-10l14-12c3-3 7-4 12-4h26c6 0 10 2 14 6l10 9c8 1 14 3 14 10v3H6z" fill="#e20f27"/><path d="M34 14h20v10H26zM60 14h14l10 10H60z" fill="#cfe9ff"/><circle cx="32" cy="38" r="8" fill="#111"/><circle cx="92" cy="38" r="8" fill="#111"/><circle cx="32" cy="38" r="3" fill="#ccc"/><circle cx="92" cy="38" r="3" fill="#ccc"/></svg><i class="sp sp1"></i><i class="sp sp2"></i><i class="sp sp3"></i>',
care:'<b class="sq q1">✦</b><b class="sq q2">✦</b><b class="sq q3">✧</b><b class="sq q4">✦</b><b class="sq q5">✧</b>'};
function home(){catsBar('all');
 const row=(l,cls)=>`<div class="row ${cls}"><div class="trk">${l.map(card).join('')}${cls.includes('auto')?l.map(card).join(''):''}</div></div>`.replace(/loading="lazy"/g,cls.includes('auto')?'loading="eager" decoding="async"':'loading="lazy"');
 const th=(k,t,sub,body)=>`<section class="th th-${k}"><div class="art" aria-hidden="true">${ART[k]}</div><div class="sec"><div class="bn rv"><h2>${t}</h2><p>${sub}</p></div>${body}</div></section>`;
 const by=(k,n)=>P.filter(p=>p.c===k).slice(0,n||14);
 const sec=(k,t,sub,cls)=>{const l=by(k);if(!l.length)return '';return th(k,t,sub,cls==='grid'?`<div class="grid stag">${l.slice(0,10).map(card).join('')}</div>`:row(l,cls))};
 const KN=['home','acc','med','kids','cars','care'];const tiles=CATS.slice(1).map(([k,n,im],i)=>`<a href="#/c/${k}" class="tile ${KN.includes(k)&&!im?'tl-'+k:'tlx'} rv"${im?` style="background-image:linear-gradient(#0006,#000a),url('${esc(im)}');background-size:cover;background-position:center"`:''}><span>${im?'':(KN.includes(k)?['🏠','🎧','🩺','🧸','🚗','✨'][KN.indexOf(k)]:'🛍️')}</span><b>${esc(n)}</b></a>`).join('');
 const fl=`<div class="orbit" id="wander">${CATS.slice(1).map(([k,n],i)=>{const p=P.find(x=>x.c===k&&x.img&&x.img[0]);return p?`<a class="ob" style="--i:${i}" href="#/c/${k}" aria-label="${n}"><img src="${p.img[0]}" alt="" loading="lazy" decoding="async"><em>${n}</em></a>`:''}).join('')}</div>`;
 const fp=P.find(x=>x.id===FEAT);const hot0=P.filter(p=>p.s).map(p=>({p,o:Math.round((1-p.s/p.p)*100)})).sort((a,b)=>b.o-a.o).slice(0,10).map(x=>x.p);const maxOff=hot0.length?Math.round((1-hot0[0].s/hot0[0].p)*100):0;const hot=fp?[fp,...hot0.filter(x=>x.id!==FEAT)]:hot0;
const featS=fp?`<section class="feat"><div class="fglow"></div><a class="fimg" href="#/p/${fp.id}"><img src="${fp.img[0]}" alt="${esc(fp.n)}" decoding="async"></a><div class="ftx"><span class="fbadge">⭐ المنتج المميز</span><h2>${esc(fp.n)}</h2><div class="fpr"><b>${fmt(price(fp))}</b>${fp.s?`<s>${fmt(fp.p)}</s>`:''}</div><div class="fchips"><span>🚚 شحن مجاني</span><span>💵 الدفع عند الاستلام</span><span>🔍 معاينة قبل الاستلام</span></div><a class="btn fbtn" href="#/p/${fp.id}">اطلب الآن</a></div></section>`:'';
const bunS=(()=>{const ids=Object.keys(BUNS).map(id=>P.find(x=>x.id===id)).filter(Boolean);if(!ids.length)return'';ids.sort((a,b)=>(b.id===FEAT)-(a.id===FEAT));
const blk=p=>{const u=price(p),b=BUNS[p.id];const ns=[1,2,3].filter(n=>n===1||b[n]);const cards=ns.map(n=>{const tot=n===1?u:b[n][0],sv=u*n-tot,fr=n===1?p.free:b[n][1];const sm=[n>1?`القطعة بـ ${fmt(Math.round(tot/n))}`:'',fr?'شحن مجاني':''].filter(Boolean).join(' · ');return `<div class="bq bq${n} rv"><div class="bst">${Array.from({length:n},(_,j)=>`<img src="${p.img[0]}" alt="" loading="lazy" style="--j:${j};--r:${(j-(n-1)/2)*9}">`).join('')}</div><h3>${n===1?'قطعة واحدة':n===2?'قطعتين':'3 قطع'}</h3><div class="bpr"><b>${fmt(tot)}</b></div><small>${sm||'&nbsp;'}</small>${sv>0?`<span class="bsv">وفّر ${fmt(sv)}</span>`:''}<button type="button" data-bq="${n}" data-bp="${p.id}">أضف للسلة 🛒</button></div>`}).join('');return `<div class="bgrp"><h3 class="bgn">${esc(p.n)}</h3><div class="bqs n${ns.length}">${cards}</div></div>`};
return `<section class="th th-bun"><div class="art" aria-hidden="true"><i class="bk b1"></i><i class="bk b2"></i><i class="bk b3"></i></div><div class="sec"><div class="bn rv"><h2>🎁 عروض الكمية</h2><p>كل ما زادت الكمية، وفّرت أكتر. دفع عند الاستلام</p></div><div class="bcar"><div class="btk">${ids.map(blk).join('')}</div><div class="bmeta"><button type="button" class="bar bprev" aria-label="السابق">›</button><div class="bmid"><div class="bdots">${ids.map(()=>'<i></i>').join('')}</div><span class="bcnt"></span></div><button type="button" class="bar bnext" aria-label="التالي">‹</button></div></div></div></section>`})();
 const promos=`<div class="promos"><div class="pm pm1 rv"><div class="coins"><i>💵</i><i>💵</i><i>💵</i></div><b>الدفع عند الاستلام</b><span>ادفع للمندوب لما الطلب يوصلك</span></div><div class="pm pm2 rv"><svg class="truck" viewBox="0 0 120 56"><rect x="4" y="10" width="68" height="30" rx="4" fill="#fff"/><path d="M72 18h24l14 14v8H72z" fill="#e20f27"/><circle cx="28" cy="44" r="8" fill="#111" stroke="#fff" stroke-width="2"/><circle cx="92" cy="44" r="8" fill="#111" stroke="#fff" stroke-width="2"/></svg><b>شحن مجاني</b><span>على منتجات لافكسا للتوفير</span></div><div class="pm pm3 rv"><div class="lens">🔍</div><b>معاينة قبل الاستلام</b><span>افتح الطلب وشوفه وانت مرتاح</span></div></div>`;
 const hotS=hot.length?`<section class="th th-hot"><div class="art" aria-hidden="true"><i class="fire f1"></i><i class="fire f2"></i><i class="fire f3"></i></div><div class="sec"><div class="bn rv"><h2>🔥 أقوى الخصومات</h2><p>خصم يصل إلى ${maxOff}% على منتجات مختارة</p></div>${row(hot,'bob')}</div></section>`:'';
 const ban=`<div class="mqb"><div class="mqt"><span>✦ شحن مجاني على لافكسا للتوفير</span><span>✦ الدفع عند الاستلام</span><span>✦ معاينة المنتج قبل الاستلام</span><span>✦ أسعار مميزة كل يوم</span><span>✦ شحن مجاني على لافكسا للتوفير</span><span>✦ الدفع عند الاستلام</span><span>✦ معاينة المنتج قبل الاستلام</span><span>✦ أسعار مميزة كل يوم</span></div></div>`;
 const steps=['اختار منتجك','ابعت الطلب على واتساب','بنأكد معاك','استلم وعاين وادفع'].map((s,i)=>`<div class="stp rv"><em>${i+1}</em><span>${s}</span></div>`).join('<i class="lnk"></i>');
 const dgs=P.filter(isDigi);
 const dsecN=DCATS.filter(([k])=>dgs.some(p=>p.c===k)||DKEEP.includes(k)).length;
 const digiTop=dgs.length?`<a class="dbn rv" href="#/d" aria-label="المنتجات الرقمية"><span class="dsh"></span><span class="dfl" aria-hidden="true"><i>📚</i><i>📊</i><i>📄</i><i>🎨</i><i>📑</i><i>⬇️</i></span><span class="dbt"><span class="dtag">جديد</span><b>المنتجات الرقمية</b><span class="dt2">${dsecN} قسم · ${dgs.length} منتج · ملفات جاهزة للتحميل بعد تأكيد الدفع</span><span class="dct">تصفح الأقسام ←</span></span><span class="dmq" aria-hidden="true"><span>PDF</span><span>Excel</span><span>Word</span><span>PowerPoint</span><span>صور وتصميمات</span><span>PDF</span><span>Excel</span><span>Word</span><span>PowerPoint</span><span>صور وتصميمات</span></span></a>`:'';
 const digiS=dgs.length?`<section class="th th-digi"><div class="art" aria-hidden="true"><i class="dst s1"></i><i class="dst s2"></i><i class="dst s3"></i></div><div class="sec"><div class="bn rv"><h2>📥 المنتجات الرقمية</h2><p>ادفع وحمل ملفك على طول — من غير شحن ولا استلام</p></div><div class="dtiles">${DCATS.map(([k,n,e,g])=>{const c=dgs.filter(p=>p.c===k).length;return c?`<a class="dtl dtl-${k} dtg${g||0} rv" href="#/c/${k}"><span class="de">${e}</span><b>${n}</b><em>${c} منتج</em></a>`:''}).join('')}</div>${row(dgs.slice(0,10),'auto')}</div></section>`:'';
 app.innerHTML=`<section class="hero"><div class="beam b1"></div><div class="beam b2"></div><div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div><div class="grid3d"></div><i class="pt p1"></i><i class="pt p2"></i><i class="pt p3"></i><i class="pt p4"></i><i class="pt p5"></i><i class="pt p6"></i>${fl}
 <div class="word"><span>L</span><span>A</span><span>V</span><span>X</span><span>A</span></div><h1>${esc((SITE.hero&&SITE.hero.t)||'كل احتياجاتك في مكان واحد')}</h1><p>${esc((SITE.hero&&SITE.hero.s)||'أسعار مميزة · دفع عند الاستلام · معاينة قبل الاستلام')}</p><a class="btn" href="#/c/all">تسوق الآن</a></section>
 ${digiTop}${SITE.banner&&SITE.banner.img?`<a class="sbn" href="${esc(SITE.banner.link||'#/c/all')}"><img src="${esc(SITE.banner.img)}" alt="${esc(SITE.banner.alt||'عرض')}"></a>`:''}${featS}${promos}
 <section class="sec"><h2 class="rv">تسوق حسب القسم</h2><div class="tiles">${tiles}</div></section>

 ${hotS}${bunS}<section class="sec offers"><h2 class="rv">🔥 أحدث العروض</h2>${row(P.filter(p=>p.s).slice(0,16),'auto')}</section>
 ${ban}${sec('home','أدوات منزلية','بيتك أحلى وأسهل','auto rev')}${sec('acc','إكسسوارات وإلكترونيات','تكنولوجيا في إيدك','bob')}${sec('kids','الأطفال','لعب وتعليم وفرحة','wave')}${sec('med','منتجات طبية ورياضية','صحتك أولا','glow')}${sec('cars','السيارات','عربيتك تستاهل الأفضل','auto slow')}${sec('care','العناية والتجميل','لمسة جمال كل يوم','shim')}
 <section class="sec how"><h2 class="rv">إزاي تطلب؟</h2><div class="stps">${steps}</div></section>`;
 reveal()}
let SORT='def',FFREE=false,FSALE=false;
function list(k,q){catsBar(k);let base=P;if(k&&k!=='all')base=base.filter(p=>p.c===k);if(q)base=base.filter(p=>p.n.toLowerCase().includes(q.toLowerCase()));
 const draw=()=>{let l=base.slice();if(FFREE)l=l.filter(p=>p.free);if(FSALE)l=l.filter(p=>p.s);
  if(SORT==='lo')l.sort((a,b)=>price(a)-price(b));else if(SORT==='hi')l.sort((a,b)=>price(b)-price(a));else if(SORT==='off')l.sort((a,b)=>(b.s?1-b.s/b.p:0)-(a.s?1-a.s/a.p:0));
  $('#lg').innerHTML=l.length?l.map(card).join(''):'<div class="empty" style="grid-column:1/-1">لا توجد منتجات بهذا الفلتر.<br><button class="btn" id="clr" style="margin-top:12px">إزالة الفلتر</button></div>';$('#lc').textContent=l.length;
  const c=$('#clr');if(c)c.onclick=()=>{FFREE=FSALE=false;SORT='def';tb();draw()};document.querySelectorAll('#lg .rv').forEach(e=>e.classList.add('in'))};
 const tb=()=>{$('#tbar').innerHTML=`<select id="srt" aria-label="ترتيب"><option value="def">الترتيب: الافتراضي</option><option value="lo">السعر: الأقل أولا</option><option value="hi">السعر: الأعلى أولا</option><option value="off">أكبر خصم</option></select><button class="fch${FFREE?' on':''}" id="ff">🚚 شحن مجاني</button><button class="fch${FSALE?' on':''}" id="fs">🏷 عروض</button>`;$('#srt').value=SORT;$('#srt').onchange=e=>{SORT=e.target.value;draw()};$('#ff').onclick=()=>{FFREE=!FFREE;tb();draw()};$('#fs').onclick=()=>{FSALE=!FSALE;tb();draw()}};
 const ttl=q?'نتائج البحث: '+esc(q):(CATS.find(c=>c[0]===k)||DCATS.find(c=>c[0]===k)||[0,'المنتجات'])[1];document.title=ttl+' | لافكسا';
 app.innerHTML=`<section class="sec"><h2>${ttl} (<span id="lc">${base.length}</span>)</h2><div class="tbar" id="tbar"></div><div class="grid" id="lg"></div></section>`;tb();draw();reveal();scrollTo(0,0)}
function product(id){const p=P.find(x=>x.id===id);if(!p){location.hash='#/';return}catsBar(p.c);let sel=p.o.map(()=>0),qty=1,cur=(p.o[0]&&p.o[0].imgs[0])||p.img[0];if(!p.img.includes(cur))p.img.push(cur);
 const off=p.s?Math.round((1-p.s/p.p)*100):0;document.title=p.n+' | لافكسا';
 const rel=P.filter(x=>x.c===p.c&&x.id!==p.id).slice(0,10);const relH=rel.length?`<section class="sec relw"><h2>منتجات مشابهة</h2><div class="row"><div class="trk">${rel.map(card).join('').split('card rv').join('card')}</div></div></section>`:'';
 const render=()=>{const rel=relH;app.innerHTML=`<div class="pg"><div class="gal"><div class="main"><img id="mi" src="${cur}" alt=""></div><div class="thumbs">${p.img.map(i=>`<img src="${i}" alt="صورة المنتج" class="${i===cur?'on':''}" data-i="${i}">`).join('')}</div></div>
 <div><h1>${esc(p.n)} <span class="fv pf${favs.includes(p.id)?' on':''}" data-fv="${p.id}" role="button" aria-label="المفضلة"></span></h1><div class="pr" style="margin:10px 0"><b>${fmt(price(p))}</b>${p.s?`<s>${fmt(p.p)}</s><span class="off" style="position:static">-${off}%</span>`:''}${mkH(p)}</div>
 ${p.desc?`<p class="pdesc">${esc(p.desc)}</p>`:''}${isDigi(p)?'':p.o.map((o,i)=>`<div class="opt"><h4>${esc(o.name)}</h4><div class="chips">${o.values.map((v,j)=>`<button data-o="${i}" data-v="${j}" class="${sel[i]===j?'on':''}">${esc(v)}</button>`).join('')}</div></div>`).join('')}
 ${isDigi(p)?'':`<div class="opt"><h4>الكمية</h4><div class="qty"><button id="mn">−</button><b id="qn">${qty}</b><button id="pl">+</button></div></div>`}
 ${p.out?'<div class="acts"><button class="btn soldb" disabled>نفدت الكمية حاليا</button></div><p class="small" style="margin-top:8px">المنتج غير متاح دلوقتي. تصفح منتجات مشابهة تحت.</p>':(isDigi(p)?DACTS:'<div class="acts"><button class="btn" id="add">أضف إلى السلة 🛒</button><button class="btn2" id="buy">اطلب الآن</button></div>')}
 <div class="perks">${isDigi(p)?'<div>📥 تحميل فوري بعد تأكيد الدفع</div><div>💳 الدفع بانستاباي بسهولة وأمان</div><div>🚫 بدون شحن ولا استلام</div>':''}${BUNS[p.id]?`<div>🎁 عروض الكمية: ${[2,3].filter(n=>BUNS[p.id][n]).map(n=>(n===2?'قطعتين ':'3 قطع ')+fmt(BUNS[p.id][n][0])).join(' · ')}</div>`:''}${isDigi(p)?'':'<div>💵 الدفع عند الاستلام</div><div>🔍 معاينة المنتج قبل الاستلام وإرجاعه للمندوب إن لم يعجبك</div><div>🚚 '+(p.free?'شحن مجاني':'التوصيل خلال 3 إلى 5 أيام')+'</div>'}</div></div></div>${rel}${p.out?'':`<div class="sbar"><div class="pr"><b>${fmt(price(p))}</b></div><button class="btn" id="sbuy">${isDigi(p)?'📥 اشتري وحمل':'اطلب الآن'}</button></div>`}`;
 document.querySelectorAll('.thumbs img').forEach(e=>e.onclick=()=>{cur=e.dataset.i;render()});
 document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{const i=+b.dataset.o,j=+b.dataset.v;sel[i]=j;const im=p.o[i].imgs[j];if(im){cur=im;if(!p.img.includes(im))p.img.push(im)}render()});
 const _mn=$('#mn');if(_mn){_mn.onclick=()=>{qty=Math.max(1,qty-1);$('#qn').textContent=qty};$('#pl').onclick=()=>{qty++;$('#qn').textContent=qty}}
 const put=()=>{const opts=p.o.map((o,i)=>o.name+': '+o.values[sel[i]]).join(' | ');const k=p.id+'|'+opts;const ex=cart.find(c=>c.k===k);if(ex)ex.q+=qty;else cart.push({k,id:p.id,n:p.n,opts,price:price(p),img:cur,q:qty,free:p.free});save()};
 if(!p.out){if(isDigi(p)){const _db=()=>digiPay(p);const _b1=$('#dbuy');if(_b1)_b1.onclick=_db;const _sb=$('#sbuy');if(_sb)_sb.onclick=_db}else{$('#add').onclick=()=>{put();toast('تمت الإضافة للسلة ✅')};$('#buy').onclick=()=>{put();openCart()};$('#sbuy').onclick=()=>{put();openCart()}}}};
 render();reveal();scrollTo(0,0)}
function digiPay(p){const old=document.querySelector('.dco');if(old)old.remove();
 const ov=document.createElement('div');ov.className='dco';ov.innerHTML=`<div class="dcob"><button class="dcx" aria-label="إغلاق">✕</button><div id="dc1">
 <h3 style="margin:0 0 4px">📥 ${esc(p.n)}</h3><div style="font-size:22px;font-weight:900;color:#e20f27;margin-bottom:12px">${fmt(price(p))}</div>
 <form id="dpf" class="form" autocomplete="off"><input id="dn" placeholder="الاسم" maxlength="80"><input id="dp" inputmode="numeric" placeholder="رقم الموبايل (11 رقم يبدأ بـ 01)" maxlength="14"><button class="btn" id="dps" style="background:#e20f27">متابعة للدفع ←</button></form></div></div>`;
 document.body.appendChild(ov);ov.querySelector('.dcx').onclick=()=>ov.remove();ov.addEventListener('click',e=>{if(e.target===ov)ov.remove()});
 $('#dpf').onsubmit=async e=>{e.preventDefault();const nm=$('#dn').value.trim(),ph=dg0($('#dp').value);
  if(nm.length<2){toast('اكتب اسمك');return}
  if(!/^01[0125]\d{8}$/.test(ph)){toast('رقم الموبايل غير صحيح (11 رقم يبدأ بـ 01)');return}
  const b=$('#dps');b.disabled=true;b.textContent='جاري تجهيز طلبك...';
  try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),9000);const r=await fetch(LV.url+'/rest/v1/rpc/place_digital_order',{method:'POST',signal:ac.signal,headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_name:nm,p_phone:ph,p_items:[{id:p.id}],p_total:price(p),p_ref:refCode()})});clearTimeout(tm);
   if(!r.ok){const t=await r.text();throw new Error(t)}
   const jr=await r.json();const no=jr.no,amt=jr.amount;
   try{const cust=JSON.parse(localStorage.getItem('lv_cust')||'{}');cust.n=nm;cust.p=ph;localStorage.setItem('lv_cust',JSON.stringify(cust))}catch(e){}
   payStep(ov,no,p,ph,amt);
  }catch(e){b.disabled=false;b.textContent='متابعة للدفع ←';toast(e.message&&e.message.includes('too_many')?'طلبات كتير في وقت قصير. جرّب بعد شوية':'حصلت مشكلة. جرّب تاني')}}}
function payStep(ov,no,p,ph,amt){amt=amt||price(p);$('#dc1').innerHTML=`<div class="pdone">
 <h3 style="margin:0 0 6px">تم تجهيز طلبك ✅</h3>
 <div class="ono">رقم طلبك<b>LV-${no}</b></div>
 <div class="pbox">
  <p style="margin:0 0 8px">حوّل <b style="color:#e20f27;font-size:18px">${fmt(amt)}</b> بالضبط على انستاباي:</p>
  <div class="ipn"><b dir="ltr">${IPN}</b><button class="cpb" id="cpipn">نسخ</button></div>
  <a class="btn" style="background:#e20f27;display:block;margin:10px 0" href="${IPNLINK}" target="_blank" rel="noopener">💳 الدفع من لينك انستاباي</a>
  <p class="small" style="margin:0">⚡ الدفع بيتأكد تلقائيًا خلال دقيقة من وصول المبلغ — مش محتاج تبعت أي إثبات. مهم تحوّل المبلغ بالضبط بالقروش زي ما هو مكتوب.</p>
  <p class="small" style="margin:8px 0 0">الحالة: <b id="dpayst">بانتظار الدفع ⏳</b></p>
 </div></div>`;
 const cp=$('#cpipn');cp.onclick=()=>{try{navigator.clipboard.writeText(IPN)}catch(e){}cp.textContent='تم ✅'};
 let tries=0;const iv=setInterval(async()=>{tries++;if(tries>30){clearInterval(iv);return}
  try{const rr=await fetch(LV.url+'/rest/v1/rpc/track_order',{method:'POST',headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_no:no,p_phone:ph})});const jj=await rr.json();
  if(jj&&jj.found&&jj.pd){clearInterval(iv);digiPaidBox(document.getElementById('dc1'),no,ph)}}catch(e){}},20000)}
function digiPaidBox(el,no,ph){if(!el)return;el.innerHTML=`<div class="pdone"><h3 style="margin:0 0 6px">تم تأكيد الدفع ✅</h3><div class="ono">طلب رقم<b>LV-${no}</b></div><button class="btn" id="ddl" style="background:#e20f27;font-size:17px">⬇️ تحميل الملف</button><p class="small" style="margin-top:8px">الرابط شغال 10 دقايق — لو خلص، افتح صفحة تتبع الطلب واطلب رابط جديد.</p></div>`;const b=$('#ddl');if(b)b.onclick=()=>digiDownload(no,ph,b)}
async function digiDownload(no,ph,btn){btn.disabled=true;btn.textContent='جاري تجهيز رابط التحميل...';
 try{const r=await fetch(LV.url+'/functions/v1/digital-download',{method:'POST',headers:{apikey:LV.key,Authorization:'Bearer '+LV.key,'Content-Type':'application/json'},body:JSON.stringify({no:no,phone:ph})});const j=await r.json();
  if(j&&j.url){window.open(j.url,'_blank');btn.disabled=false;btn.textContent='⬇️ تحميل الملف'}else{btn.disabled=false;btn.textContent=j&&j.error==='unpaid'?'الدفع لم يتأكد بعد ⏳':'حصلت مشكلة. جرّب تاني'}}catch(e){btn.disabled=false;btn.textContent='حصلت مشكلة. جرّب تاني'}}
function openCart(){$('#drawer').classList.add('open');drawCart()}
let COUP=null;function cust(){try{return JSON.parse(localStorage.getItem('lv_cust')||'{}')}catch(e){return {}}}
function drawCart(step){const b=$('#dbody');const cu=cust();
 if(!cart.length){b.innerHTML='<div class="empty">السلة فارغة</div>';return}
 const sub=cart.reduce((a,i)=>a+lineTotal(i),0),allFree=cart.every(i=>i.free);
 b.innerHTML=cart.map((i,x)=>`<div class="ci"><img src="${i.img}" alt="" loading="lazy"><div><b>${esc(i.n)}</b><br><small>${esc(i.opts)}</small><br>${BUNS[i.id]&&lineTotal(i)!==i.price*i.q?`<s>${fmt(i.price*i.q)}</s> `:''}${fmt(i.price)} × <span class="cq"><button data-m="${x}" aria-label="تقليل">−</button><b>${i.q}</b><button data-a="${x}" aria-label="زيادة">+</button></span>${BUNS[i.id]&&lineTotal(i)!==i.price*i.q?`<br><b class="bno">عرض الكمية: ${fmt(lineTotal(i))}</b>`:''}</div><button data-x="${x}" class="rm">🗑</button></div>`).join('')+
 `<div class="cpn"><input id="cc" placeholder="كود خصم (لو معاك)" aria-label="كود خصم" value="${COUP?esc(COUP.code):''}" autocomplete="off"><button type="button" id="ca">تطبيق</button></div><div id="cm" class="small cmsg"></div><div class="sum" id="cdr" style="display:none"><span>خصم <b id="ccn"></b></span><span id="cdv"></span></div><div class="sum"><span>المجموع</span><span id="ctot">${fmt(sub)}</span></div><p class="small">💵 الدفع عند الاستلام · 🔍 معاينة قبل الاستلام<br>${allFree?'الشحن مجاني 🚚':'سيتم تأكيد تكلفة الشحن مع خدمة العملاء قبل التوصيل'}</p>
 <div class="form"><input id="fn" placeholder="الاسم بالكامل" autocomplete="name" value="${esc(cu.n||'')}"><input id="fp" type="tel" placeholder="رقم الموبايل" autocomplete="tel" value="${esc(cu.p||'')}"><input id="fg" placeholder="المحافظة" value="${esc(cu.g||'')}"><textarea id="fa" rows="2" placeholder="العنوان بالتفصيل">${esc(cu.a||'')}</textarea></div>
 <button class="wab" id="send">إرسال الطلب عبر واتساب 💬</button><p class="small" style="text-align:center;margin-top:10px"><a class="tlink" href="#/t" onclick="this.closest('.drawer').classList.remove('open')">📦 عندك طلب؟ تتبعه من هنا</a></p>`;
 b.querySelectorAll('[data-m]').forEach(e=>e.onclick=()=>{const c=cart[+e.dataset.m];c.q>1?c.q--:cart.splice(+e.dataset.m,1);save();drawCart()});b.querySelectorAll('[data-a]').forEach(e=>e.onclick=()=>{cart[+e.dataset.a].q++;save();drawCart()});
 b.querySelectorAll('.rm').forEach(e=>e.onclick=()=>{cart.splice(+e.dataset.x,1);save();drawCart()});
 const cpShow=(r,quiet)=>{const m=$('#cm');if(r&&r.ok){COUP={code:r.code,discount:r.discount};$('#cdr').style.display='';$('#ccn').textContent=r.code;$('#cdv').textContent='-'+fmt(r.discount);$('#ctot').textContent=fmt(sub-r.discount);m.style.color='#1a7f37';m.textContent='تم تطبيق الكود ✅'}else{COUP=null;$('#cdr').style.display='none';$('#ctot').textContent=fmt(sub);if(!quiet){m.style.color='#b00020';m.textContent=(r&&r.msg)||'تعذر التحقق من الكود'}else m.textContent=''}};
 const cpApply=async quiet=>{const code=$('#cc').value.trim();if(!code){COUP=null;cpShow(null,true);return}try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),8000);const r=await fetch(LV.url+'/rest/v1/rpc/check_coupon',{method:'POST',signal:ac.signal,headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_code:code,p_sub:sub})});clearTimeout(tm);cpShow(r.ok?await r.json():null,quiet)}catch(e){cpShow(null,quiet)}};
 $('#ca').onclick=()=>cpApply(false);$('#cc').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();cpApply(false)}};if(COUP)cpApply(true);
 $('#send').onclick=async()=>{const v=id=>$(id).value.trim();if(!v('#fn')||!v('#fp')||!v('#fg')||!v('#fa')){toast('من فضلك أكمل البيانات');return}
  const ph=v('#fp').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');if(!/^01[0125]\d{8}$/.test(ph)){toast('رقم الموبايل غير صحيح (11 رقم يبدأ بـ 01)');$('#fp').focus();return}
  const btn=$('#send');if(btn.disabled)return;btn.disabled=true;btn.textContent='جاري تسجيل طلبك...';
  const w=window.open('about:blank','_blank');let no=null;
  if(window.LV&&LV.url){try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),8000);const r=await fetch(LV.url+'/rest/v1/rpc/place_order',{method:'POST',signal:ac.signal,headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_name:v('#fn'),p_phone:ph,p_gov:v('#fg'),p_address:v('#fa'),p_items:cart.map(i=>({n:i.n,opts:i.opts,q:i.q,price:i.price,line:lineTotal(i),id:i.id})),p_total:sub,p_coupon:COUP?COUP.code:null,p_ref:refCode()})});clearTimeout(tm);if(r.ok){const j=await r.json();if(typeof j==='number')no=j}else{const t=await r.text();if(t.includes('out_of_stock')){if(w)w.close();btn.disabled=false;btn.textContent='إرسال الطلب عبر واتساب 💬';toast('للأسف الكمية المطلوبة من أحد المنتجات خلصت. حدّث الصفحة وعدّل الكمية');return}if(t.includes('bad_coupon')){if(w)w.close();btn.disabled=false;btn.textContent='إرسال الطلب عبر واتساب 💬';COUP=null;cpShow(null,false);toast('كود الخصم لم يعد صالحا');return}}}catch(e){}}
  const msg=`طلب جديد من متجر لافكسا 🛍\n`+(no?`رقم الطلب: LV-${no}\n`:'')+cart.map(i=>`• ${i.n}${i.opts?' ('+i.opts+')':''} × ${i.q} = ${lineTotal(i)} ج.م`).join('\n')+(COUP?`\nكود الخصم: ${COUP.code} (-${COUP.discount} ج.م)`:'')+`\nالمجموع: ${sub-(COUP?COUP.discount:0)} ج.م\nالدفع عند الاستلام\n\nالاسم: ${v('#fn')}\nالموبايل: ${v('#fp')}\nالمحافظة: ${v('#fg')}\nالعنوان: ${v('#fa')}`;
  const url='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
  if(w){w.location.href=url}else{location.href=url}
  try{localStorage.setItem('lv_cust',JSON.stringify({n:v('#fn'),p:v('#fp'),g:v('#fg'),a:v('#fa')}))}catch(e){}if(no)try{localStorage.setItem('lv_last',String(no))}catch(e){}COUP=null;
  cart=[];save();b.innerHTML=`<div class="done"><h3>تم تجهيز طلبك ✅</h3>${no?`<div class="ono">رقم طلبك<b>LV-${no}</b><small>احتفظ بالرقم، هتستخدمه مع رقم موبايلك لتتبع الطلب</small></div>`:'<p>لم يتم إنشاء رقم تتبع هذه المرة، لكن طلبك هيوصلنا على واتساب.</p>'}${no?`<div style="margin:12px 0"><button class="btn" id="cfmBtn" style="background:#2a9d4a;font-size:17px">✅ تأكيد الطلب</button><small style="display:block;margin-top:5px;color:#777">اضغط تأكيد عشان نبدأ تجهيز طلبك فورًا</small></div>`:''}<p>اضغط إرسال في واتساب عشان يوصلنا إشعار بطلبك فورًا.</p><a class="btn" href="${url}" target="_blank" rel="noopener" style="display:inline-block;margin:8px 0">فتح واتساب وإرسال الطلب</a>${no?`<br><a class="tlink" href="#/t/${no}" onclick="this.closest('.drawer').classList.remove('open')">📦 تتبع طلبك</a>`:''}<br><a class="tlink" href="#/" onclick="this.closest('.drawer').classList.remove('open')">متابعة التسوق</a></div>`;const cb=$('#cfmBtn');if(cb)cb.onclick=async()=>{cb.disabled=true;cb.textContent='جاري تأكيد طلبك...';try{const rr=await fetch(LV.url+'/rest/v1/rpc/confirm_order',{method:'POST',headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_no:no,p_phone:ph})});const jj=await rr.json();if(jj&&(jj.confirmed||jj.already)){cb.textContent='تم تأكيد طلبك ✅ شكرًا!'}else{cb.disabled=false;cb.textContent='✅ تأكيد الطلب';toast(jj&&jj.locked?'محاولات كتير. جرّب بعد ربع ساعة':'حصلت مشكلة في التأكيد. جرّب تاني')}}catch(e){cb.disabled=false;cb.textContent='✅ تأكيد الطلب';toast('تعذر الاتصال. جرّب تاني')}}}}
$('#cartBtn').onclick=openCart;$('#closeD').onclick=()=>$('#drawer').classList.remove('open');$('#drawer').onclick=e=>{if(e.target.id==='drawer')e.target.classList.remove('open')};
let st;$('#q').oninput=e=>{clearTimeout(st);st=setTimeout(()=>{const v=e.target.value.trim();location.hash=v?'#/s/'+encodeURIComponent(v):'#/'},250)};
const DKEEP=['daudio','dsub'];
function digiPage(){catsBar('none');document.title='المنتجات الرقمية | لافكسا';
 const dgs=P.filter(isDigi);
 const chip=([k,n,e])=>{const l=dgs.filter(p=>p.c===k);if(!l.length&&!DKEEP.includes(k))return '';const mn=l.length?Math.min(...l.map(p=>+p.p||0).filter(x=>x>0)):0;return `<a class="dcp" href="#/c/${k}"><span class="de">${e}</span><span class="dtx"><b>${n}</b><em>${l.length?l.length+' منتج'+(mn?' · من '+mn+' ج.م':''):'قريبًا'}</em></span></a>`};
 const groups=(window.DGRP||[]).map((gn,gi)=>{const cs=DCATS.filter(c=>(c[3]||0)===gi).map(chip).join('');return cs?`<h3 class="dgh">${gn}</h3><div class="dcps">${cs}</div>`:''}).join('');
 app.innerHTML=`<section class="dhero"><span class="dsh"></span><span class="dic"><i>📚</i><i>📊</i><i>📄</i><i>⬇️</i></span><h1>المنتجات الرقمية</h1><p>اختار القسم، حمّل ملفك بعد تأكيد الدفع — من غير شحن ولا انتظار</p></section><section class="sec dgrid">${groups}</section>`;
 reveal();scrollTo(0,0)}
function route(){const h=location.hash.replace('#/','').split('/');SORT='def';FFREE=FSALE=false;document.body.classList.toggle('onp',h[0]==='p');document.title='لافكسا | LAVXA';
 if(h[0]==='p')product(h[1]);else if(h[0]==='c')list(h[1]);else if(h[0]==='s')list('all',decodeURIComponent(h[1]||''));else if(h[0]==='d')digiPage();else if(h[0]==='f')favList();else if(h[0]==='t')trackPage(h[1]);else if(h[0]==='aff')affPage();else if(h[0]==='i')infoPage(decodeURIComponent(h[1]||''));else home();tabOn(h[0]);extras(h[0])}
function infoPage(k){catsBar('none');const pg=(SITE.pages||[]).find(x=>x.k===k);if(!pg){app.innerHTML='<div class="empty">الصفحة غير موجودة</div>';return}document.title=pg.t+' | لافكسا';app.innerHTML=`<section class="sec" style="max-width:760px"><h2>${esc(pg.t)}</h2><div class="pdesc" style="font-size:16px">${esc(pg.b)}</div></section>`;scrollTo(0,0)}
function favList(){catsBar('none');const l=favs.map(id=>P.find(p=>p.id===id)).filter(Boolean);app.innerHTML=`<section class="sec"><h2>❤️ المفضلة (${l.length})</h2>${l.length?`<div class="grid">${l.map(card).join('')}</div>`:'<div class="empty">لسه مفيش منتجات في المفضلة.<br>اضغط على القلب فوق أي منتج عشان تحفظه هنا.<br><a class="btn" href="#/s/" style="display:inline-block;margin-top:14px">تصفح المنتجات</a></div>'}</section>`;reveal();scrollTo(0,0)}
const TSTEPS=[['new','تم استلام الطلب','📥'],['confirmed','تم تأكيد الطلب','✅'],['ship','جاري الشحن','🚚'],['done','تم التسليم','🎉']];
function trackPage(pre){catsBar('none');document.title='تتبع طلبك | لافكسا';let last='';try{last=localStorage.getItem('lv_last')||''}catch(e){}
 const no0=/^\d+$/.test(pre||'')?pre:last;
 app.innerHTML=`<section class="sec trk"><h2>📦 تتبع طلبك</h2><p class="small" style="margin-bottom:10px">اكتب رقم الطلب ورقم الموبايل اللي طلبت بيه.</p><form id="tf" class="form" autocomplete="off"><input id="tn" inputmode="numeric" placeholder="رقم الطلب (مثال: LV-1001)" aria-label="رقم الطلب" value="${no0?'LV-'+esc(no0):''}"><input id="tp" type="tel" inputmode="numeric" placeholder="رقم الموبايل" aria-label="رقم الموبايل"><button class="wab" id="tb" type="submit">تتبع الطلب</button></form><div id="tr" aria-live="polite"></div></section>`;
 const R=$('#tr'),dg=x=>String(x).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');
 $('#tf').onsubmit=async e=>{e.preventDefault();const n=dg($('#tn').value),ph=dg($('#tp').value);
  if(!n){toast('اكتب رقم الطلب');$('#tn').focus();return}
  if(!/^01[0125]\d{8}$/.test(ph)){toast('رقم الموبايل غير صحيح (11 رقم يبدأ بـ 01)');$('#tp').focus();return}
  const b=$('#tb');b.disabled=true;b.textContent='جاري البحث...';R.innerHTML='';
  try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),9000);const r=await fetch(LV.url+'/rest/v1/rpc/track_order',{method:'POST',signal:ac.signal,headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_no:+n,p_phone:ph})});clearTimeout(tm);if(!r.ok)throw 0;const j=await r.json();
   if(!j.found){R.innerHTML=`<div class="tmsg">${j.locked?'محاولات كتير. جرّب تاني بعد ربع ساعة.':'مفيش طلب بالبيانات دي. اتأكد من رقم الطلب ورقم الموبايل وحاول تاني.'}</div>`}
   else if(j.k==='digital'){const fd=x=>x?new Date(x).toLocaleString('ar-EG',{timeZone:'Africa/Cairo',dateStyle:'medium',timeStyle:'short'}):'';
    R.innerHTML=`<div class="tcard"><div class="th"><b>طلب LV-${j.no}</b><small>${fd(j.created_at)}</small></div><div style="margin:8px 0">${(j.items||[]).map(i=>`<div>📥 ${esc(i.n)}</div>`).join('')}</div>`+(j.pd?`<div class="tmsg" style="background:#e8f9ee;color:#1e7e34">تم تأكيد الدفع ✅</div><button class="btn" id="ddl" style="background:#e20f27;display:block;margin:12px 0;font-size:17px">⬇️ تحميل الملف</button>`:`<div class="tmsg" style="background:#fff8e1;color:#8a6d00">بانتظار تأكيد الدفع ⏳</div><div class="pbox" style="margin-top:10px"><p style="margin:0 0 8px">حوّل <b>${fmt(j.pa||j.total)}</b> بالضبط على انستاباي:</p><div class="ipn"><b dir="ltr">${IPN}</b><button class="cpb" id="cpipn2">نسخ</button></div><a class="btn" style="background:#e20f27;display:block;margin:10px 0" href="${IPNLINK}" target="_blank" rel="noopener">💳 الدفع من لينك انستاباي</a><p class="small" style="margin:0">⚡ الدفع بيتأكد تلقائيًا خلال دقيقة من وصول المبلغ — مهم تحوّل المبلغ بالضبط بالقروش زي ما هو مكتوب.</p></div>`)+`</div>`;
    const c2=$('#cpipn2');if(c2)c2.onclick=()=>{try{navigator.clipboard.writeText(IPN)}catch(e){}c2.textContent='تم ✅'};
    const dl=$('#ddl');if(dl)dl.onclick=()=>digiDownload(j.no,ph,dl)}
   else{const at={};(j.log||[]).forEach(x=>at[x.s]=x.at);const fd=x=>x?new Date(x).toLocaleString('ar-EG',{timeZone:'Africa/Cairo',dateStyle:'medium',timeStyle:'short'}):'';
    const cur=TSTEPS.findIndex(x=>x[0]===j.status);
    R.innerHTML=`<div class="tcard"><div class="th"><b>طلب LV-${j.no}</b><small>${fd(j.created_at)}</small></div>`+(j.status==='cancel'?`<div class="tmsg">تم إلغاء الطلب${at.cancel?' · '+fd(at.cancel):''}. لو ده غلط كلمنا على واتساب.</div>`:`<ol class="tsteps">${TSTEPS.map((x,i)=>`<li class="${i<cur?'ok':i===cur?'now':''}"><i>${x[2]}</i><div><b>${x[1]}</b><small>${i<=cur?fd(at[x[0]]):''}</small></div></li>`).join('')}</ol>`)+`${j.cc?'<div class="tmsg" style="color:#2a9d4a;font-weight:800">✅ أكدت طلبك</div>':(j.status==='new'?'<button class="wab" id="cfmT" type="button" style="margin:8px 0">✅ تأكيد الطلب</button>':'')}`+`<div class="tit">${(j.items||[]).map(i=>`<div>• ${esc(i.n)}${i.opts?' ('+esc(i.opts)+')':''} × ${i.q}</div>`).join('')}<div class="tot">المجموع: ${fmt(j.total)} · الدفع عند الاستلام</div></div></div>`;
    const cbt=$('#cfmT');if(cbt)cbt.onclick=async()=>{cbt.disabled=true;cbt.textContent='جاري التأكيد...';try{const r2=await fetch(LV.url+'/rest/v1/rpc/confirm_order',{method:'POST',headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_no:+n,p_phone:ph})});const j2=await r2.json();if(j2&&(j2.confirmed||j2.already)){cbt.textContent='تم تأكيد طلبك ✅'}else{cbt.disabled=false;cbt.textContent='✅ تأكيد الطلب';toast(j2&&j2.locked?'محاولات كتير. جرّب بعد شوية':'حصلت مشكلة. جرّب تاني')}}catch(e){cbt.disabled=false;cbt.textContent='✅ تأكيد الطلب';toast('تعذر الاتصال')}};
    try{localStorage.setItem('lv_last',String(j.no))}catch(e){}}
  }catch(err){R.innerHTML='<div class="tmsg">تعذر الاتصال دلوقتي. جرّب تاني بعد شوية.</div>'}
  b.disabled=false;b.textContent='تتبع الطلب'};
 reveal();scrollTo(0,0)}
function tabOn(k){const m={'':'h','c':'p','s':'p','f':'f'}[k||''];document.querySelectorAll('#tabs [data-t]').forEach(e=>e.classList.toggle('on',e.dataset.t===m))}
async function pendCheck(){try{const no=+(localStorage.getItem('lv_last')||0);const cust=JSON.parse(localStorage.getItem('lv_cust')||'null');if(!no||!cust||!cust.p)return;if(sessionStorage.getItem('lv_bhide')==='1')return;const ph0=String(cust.p).replace(/[٠-٩]/g,dd=>'٠١٢٣٤٥٦٧٨٩'.indexOf(dd));const r=await fetch(LV.url+'/rest/v1/rpc/track_order',{method:'POST',headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_no:no,p_phone:ph0})});if(!r.ok)return;const j=await r.json();if(!j.found||j.cc||j.status==='cancel'||j.status==='done'||j.k==='digital')return;const d=document.createElement('div');d.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#e20f27;color:#fff;padding:12px 14px;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;font-weight:800;font-size:15px';d.innerHTML=`<span>طلبك LV-${no} لسه محتاج تأكيد ⏳</span><button id="pbc" style="background:#fff;color:#e20f27;border:0;border-radius:10px;padding:8px 16px;font-weight:800;cursor:pointer">✅ تأكيد الطلب</button><button id="pbx" aria-label="إخفاء" style="background:transparent;color:#fff;border:0;font-size:18px;cursor:pointer">✕</button>`;document.body.appendChild(d);$('#pbx').onclick=()=>{try{sessionStorage.setItem('lv_bhide','1')}catch(e){}d.remove()};$('#pbc').onclick=async()=>{const bb=$('#pbc');bb.disabled=true;bb.textContent='جاري التأكيد...';try{const r2=await fetch(LV.url+'/rest/v1/rpc/confirm_order',{method:'POST',headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify({p_no:no,p_phone:ph0})});const j2=await r2.json();if(j2&&(j2.confirmed||j2.already)){d.innerHTML='<span>تم تأكيد طلبك ✅ شكرًا!</span>';setTimeout(()=>d.remove(),2500)}else{bb.disabled=false;bb.textContent='✅ تأكيد الطلب'}}catch(e){bb.disabled=false;bb.textContent='✅ تأكيد الطلب'}}}catch(e){}}
function boot(){route();addEventListener('hashchange',route);pendCheck()}
const BADIMG=["2401cc5faa5bdb2339b3525e_1783036383", "57cfd6885ef2dd2a66fc1650_1783035782", "98a0aec34b29ba30842bcd55_1783166943", "cc70289e41e0d9bd231d878b_1783167362", "1786554158170-317468E8-4A60-4A4E-9D5C-EEE01AF37651", "1786554158172-A3C650ED-8805-406D-9F78-052595C43E4E", "1786554158181-051378e8-91ca-4f47-9dc7-53350e70de0d", "1786554158181-05ba1306-2e33-41e3-9f52-6eb41f39e93d", "1786637857348-73A8F6A4-EE5F-4CEA-A103-994BA90FB206", "1786637857349-1b69f0d5-d668-4cab-ab92-f9c8303f70df", "1786637857349-9DB8B3B8-8E9F-4D65-9419-FF4643B8A7F4", "1786637857349-efd556f1-31a3-45f8-9c57-edb143690d55", "1786956362571-1C1815BF-F158-4BA5-8AED-7F25570CEB69", "1786956362572-F98C27DA-FB75-45E1-BC7C-CC69425F5B76", "1786980403946-287AE6F9-6DBB-488D-8FAD-1518B3FA7858", "1786980403947-718CA7F9-5557-4687-881D-D02FFF3CA047", "1786980403947-IMG_6513", "1786980403948-IMG_6560"];
function cleanP(L){const ok=u=>u&&!BADIMG.some(b=>u.includes(b));return L.map(p=>{try{if(p.su&&Date.now()>Date.parse(p.su))p.s=0;const im=(p.img||[]).filter(ok);p.img=im;(p.o||[]).forEach(o=>{if(o.imgs)o.imgs=o.imgs.filter(ok)})}catch(e){}return p}).filter(p=>p.img&&p.img.length)}
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&!t.dataset.bad){t.dataset.bad=1;t.style.visibility='hidden'}},true);
async function load(){
 document.documentElement.classList.add('js');
 let local=null;
 try{local=await (await fetch('products.json',{cache:'no-cache'})).json()}catch(e){}
 if(local&&local.length){P=cleanP(local);save();boot()}
 let remote=null;
 if(window.LV&&LV.url){try{const ac=new AbortController();const t=setTimeout(()=>ac.abort(),7000);const r=await fetch(LV.url+'/rest/v1/products?select=data,sort&active=eq.true&order=sort.asc&limit=1000',{headers:{apikey:LV.key},signal:ac.signal});clearTimeout(t);if(r.ok){const j=await r.json();if(j.length)remote=j.map(x=>x.data)}}catch(e){}}
 if(remote){const first=!P.length;P=cleanP(remote);save();if(first)boot();else if(!location.hash.startsWith('#/t'))route()}
 if(!P.length){app.innerHTML='<div class="empty">تعذر تحميل المنتجات. تأكد من الاتصال بالإنترنت وحدّث الصفحة.</div>'}
}
window.addEventListener('error',()=>{if(!app.children.length)app.innerHTML='<div class="empty">حدث خطأ في التحميل. حدّث الصفحة.</div>'});
load();if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* v4 hero wander + WhatsApp chat */
(function(){
const WAN='201515353615';
function wander(){const box=document.getElementById('wander');if(!box||box.dataset.on)return;box.dataset.on=1;
 const hero=box.parentElement,els=[...box.querySelectorAll('.ob')];if(!els.length)return;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){return}
 let W=0,H=0,S=0;const st=[];
 const size=()=>{const r=hero.getBoundingClientRect();W=r.width;H=r.height;S=els[0].offsetWidth||46};
 size();addEventListener('resize',size);
 els.forEach(e=>{const sp=(.35+Math.random()*.5)*(W>760?1.4:1),an=Math.random()*6.28;st.push({e,x:Math.random()*(W-S),y:Math.random()*(H-S),vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,r:0,vr:(Math.random()-.5)*.6})});
 let vis=true;new IntersectionObserver(l=>{vis=l[0].isIntersecting}).observe(hero);
 function tick(){if(!document.body.contains(box))return;if(vis&&!document.hidden){for(const s of st){s.x+=s.vx;s.y+=s.vy;s.r+=s.vr;
  if(s.x<0){s.x=0;s.vx=Math.abs(s.vx)}else if(s.x>W-S){s.x=W-S;s.vx=-Math.abs(s.vx)}
  if(s.y<0){s.y=0;s.vy=Math.abs(s.vy)}else if(s.y>H-S){s.y=H-S;s.vy=-Math.abs(s.vy)}
  if(Math.random()<.008){const an=Math.random()*6.28,sp=.35+Math.random()*.7;s.vx=Math.cos(an)*sp;s.vy=Math.sin(an)*sp}
  s.e.style.transform='translate3d('+s.x.toFixed(1)+'px,'+s.y.toFixed(1)+'px,0) rotate('+(Math.sin(s.r/20)*10).toFixed(1)+'deg)'}}
  requestAnimationFrame(tick)}
 tick()}
new MutationObserver(wander).observe(document.getElementById('app'),{childList:true});wander();
/* chat panel */
const wa=document.querySelector('.wa');if(!wa)return;
wa.removeAttribute('href');wa.removeAttribute('target');wa.setAttribute('role','button');
const pn=document.createElement('div');pn.className='wchat';pn.innerHTML='<div class="wch"><span class="wav">L</span><div><b>مساعد لافكسا</b><small>اسألني عن المنتجات والأسعار والشحن</small></div><button type="button" aria-label="إغلاق">✕</button></div><div class="wcb" id="wcb"></div><div class="wchips" id="wchips"></div><form class="wcf"><input type="text" placeholder="اكتب سؤالك هنا..." maxlength="300" autocomplete="off"><button type="submit" aria-label="إرسال">➤</button></form><button type="button" class="wgo" id="wgo">💬 كلّم خدمة العملاء على واتساب</button>';
document.body.appendChild(pn);
const inp=pn.querySelector('input'),body=pn.querySelector('#wcb'),chips=pn.querySelector('#wchips');
const open=v=>{pn.classList.toggle('on',v);wa.classList.toggle('paused',v);if(v){if(!body.children.length)hello();setTimeout(()=>inp.focus({preventScroll:true}),250)}};
wa.addEventListener('click',e=>{e.preventDefault();open(!pn.classList.contains('on'))});
pn.querySelector('.wch button').onclick=()=>open(false);
/* ---- assistant (runs fully in the browser, no paid service, no keys) ---- */
const nz=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064Aa-z0-9\s]/g,' ').replace(/[\u0660-\u0669]/g,d=>d.charCodeAt(0)-1632).replace(/\s+/g,' ').trim();
const stem=w=>w.replace(/^(وال|بال|لل|ال|و)(?=.{3,})/,'');
const SYN={home:'بيت منزل منزليه مطبخ تنظيف ادوات اداه',acc:'اكسسوار اكسسوارات الكترونيات موبايل سماعه سماعات شاحن ساعه كابل',med:'طبي طبيه رياضه رياضي صحه مساج',kids:'طفل اطفال العاب لعبه لعب ولد بنت اولاد',cars:'سياره سيارات عربيه عربية سياره',care:'عنايه تجميل كريم بشره شعر جمال مكياج'};
const catOf=q=>{const t=q.split(' ').map(stem);for(const k in SYN){const w=SYN[k].split(' ').map(nz).map(stem);if(t.some(x=>x.length>2&&w.includes(x)))return k}return null};
const money=q=>{const m=q.match(/(?:تحت|اقل من|اقل|لحد|ميزانيتي|ميزانيه|في حدود|حدود|max|under)\s*(\d{2,5})/)||q.match(/(\d{2,5})\s*(?:جنيه|ج)/);return m?+m[1]:null};
function find(q,cat,max){const cw=cat&&SYN[cat]?SYN[cat].split(' ').map(nz).map(stem):[];const toks=q.split(' ').map(stem).filter(x=>x.length>2&&!STOP.has(x)&&!cw.includes(x));
 let l=P.map(p=>{const n=nz(p.n).split(' ').map(stem);let s=0;toks.forEach(t=>{if(n.some(w=>w===t))s+=3;else if(n.some(w=>w.length>3&&t.length>3&&(w.startsWith(t)||t.startsWith(w))))s+=2});if(cat&&p.c===cat)s+=1.5;return{p,s}});
 if(max)l=l.filter(x=>price(x.p)<=max);
 const strong=l.filter(x=>x.s>=2).sort((a,b)=>b.s-a.s);
 const sc=cat?strong.filter(x=>x.p.c===cat||x.s>=3):strong;
 if(sc.length)return sc.slice(0,3).map(x=>x.p);
 if(cat){return l.filter(x=>x.p.c===cat).sort((a,b)=>(b.p.s?1-b.p.s/b.p.p:0)-(a.p.s?1-a.p.s/a.p.p:0)).slice(0,3).map(x=>x.p)}
 return []}
const STOP=new Set('عايز عاوز اريد ابغي محتاج ممكن لو سمحت انا في من علي عن مع هل ايه ايش كام بكام سعر اسعار عندكم عندك فيه يوجد ده دي دا هذا هذه عاوزه عايزه'.split(' ').map(nz).map(stem));
const has=(q,w)=>w.split(' ').some(x=>q.includes(nz(x)));
const FACT={
 ship:'الشحن: منتجات "لافكسا للتوفير" عليها شحن مجاني (هتلاقي علامة "شحن مجاني" على المنتج). باقي المنتجات تكلفة الشحن بتتأكد معاك من خدمة العملاء قبل التوصيل. التوصيل غالبا خلال 3 إلى 5 أيام.',
 pay:'الدفع عند الاستلام فقط، يعني مفيش دفع مقدم. بتدفع للمندوب لما الطلب يوصلك.',
 insp:'تقدر تعاين المنتج قبل ما تستلمه. افتح الطلب وشوفه، ولو مش عاجبك رجّعه للمندوب.',
 how:'الطلب سهل: اختار المنتج واضغط "أضف للسلة" أو "اطلب الآن"، املأ الاسم والموبايل والمحافظة والعنوان، واضغط "إرسال الطلب عبر واتساب". هنأكد معاك وبعدها تستلم وتعاين وتدفع.',
 wa:'تقدر تكلم خدمة العملاء مباشرة على واتساب من الزر اللي تحت.'
};
const hist=[];let last=[];
function add(cls,html){const d=document.createElement('div');d.className=cls;d.innerHTML=html;body.appendChild(d);body.scrollTop=body.scrollHeight;return d}
const pcards=l=>'<div class="wpcs">'+l.map(p=>`<a class="wpc" href="#/p/${p.id}"><img src="${p.img[0]}" alt="" loading="lazy"><div><b>${esc(p.n)}</b><span>${fmt(price(p))}${p.free?' · شحن مجاني':''}</span></div></a>`).join('')+'</div>';
function setChips(l){chips.innerHTML=l.map(t=>`<button type="button">${t}</button>`).join('');chips.querySelectorAll('button').forEach(b=>b.onclick=()=>ask(b.textContent))}
function hello(){add('wmsg','أهلاً وسهلاً 👋<br>أنا مساعد لافكسا. اسألني عن أي منتج أو سعر أو الشحن، وأنا أساعدك تختار.');setChips(['إيه أحسن العروض؟','الشحن والتوصيل','الدفع والمعاينة','عايز أطلب','منتجات تحت 300 جنيه'])}
function answer(raw){const q=nz(raw);if(!q)return{t:'اكتب سؤالك وأنا أساعدك.'};
 const out=[];let prods=[];const hasBudget=money(q);
 if(/^(سلام|السلام|اهلا|مرحبا|هاي|صباح|مساء|ازيك|هلا)/.test(q)&&q.split(' ').length<4)return{t:'أهلاً بيك في لافكسا 🌟 تحب أساعدك في إيه؟ منتج معين ولا عروض ولا الشحن؟'};
 if(has(q,'شكرا شكرًا تسلم متشكر')&&q.split(' ').length<5)return{t:'العفو! لو احتجت أي حاجة تانية أنا هنا 😊'};
 if(has(q,'واتس كلم اتصل رقم خدمه العملاء موظف بشري حد')&&!has(q,'اطلب'))out.push(FACT.wa);
 const wantShip=has(q,'شحن توصيل مصاريف توصل يوصل المحافظات ياخد'),wantPay=has(q,'دفع كاش استلام فيزا كارت تقسيط ادفع'),wantInsp=has(q,'اعاين عاين معاينه استرجاع ارجاع استبدال تبديل ضمان فتح'),wantHow=has(q,'ازاي اطلب اطلب طلب اشتري شراء اوردر احجز');
 if(wantInsp)out.push(FACT.insp);if(wantPay)out.push(FACT.pay);if(wantShip)out.push(FACT.ship);
 if(wantHow&&!wantShip&&!wantPay&&!wantInsp)out.push(FACT.how);
 const offers=has(q,'عرض عروض خصم خصومات تخفيض اوفر افضل احسن اقوي ارخص');
 const bun=has(q,'كميه قطعتين تلات كميات')||(/كريم|بقع|ازاله/.test(q)&&has(q,'عرض عروض خصم'));
 const bf=p=>{const b=BUNS[p.id],u=price(p);return `عرض الكمية على ${p.n}: القطعة بـ ${fmt(u)}`+[2,3].filter(n=>b[n]).map(n=>`، ${n===2?'قطعتين':'3 قطع'} بـ ${fmt(b[n][0])}${b[n][1]?' والشحن مجاني':''}`).join('')+'.'};
 let bdone=false;
 if(bun){let bp=/كريم|بقع|ازاله/.test(q)?[P.find(x=>x.id===FEAT)]:find(q,null,null).filter(p=>BUNS[p.id]).slice(0,3);bp=bp.filter(Boolean);
  if(bp.length){bp.forEach(p=>out.push(bf(p)));prods=bp;bdone=true}
  else{const L=P.filter(p=>BUNS[p.id]).slice(0,4);out.push('عندنا عروض كمية على '+Object.keys(BUNS).length+' منتج (قطعتين أو 3 قطع بسعر أوفر). دي بعضها:');prods=L;bdone=true}}
 const cat=catOf(q),mx=money(q);
 const isProd=!(wantShip||wantPay||wantInsp)||cat||mx;
 if(!prods.length&&isProd){
  if(offers&&!cat&&!mx&&!find(q,null,null).length){const hot=P.filter(p=>p.s).sort((a,b)=>(1-b.s/b.p)-(1-a.s/a.p)).slice(0,3);const fp=P.find(x=>x.id===FEAT);prods=fp?[fp,...hot.slice(0,2)]:hot;out.push('دي أقوى عروضنا دلوقتي:')}
  else{prods=find(q,cat,mx);if(!prods.length&&mx&&!cat)prods=P.filter(p=>price(p)<=mx).sort((a,b)=>((b.s?1-b.s/b.p:0)-(a.s?1-a.s/a.p:0))).slice(0,4);
   if(prods.length&&!out.length)out.push(prods.length>1?'دي أقرب اختيارات لطلبك:':'ده المنتج اللي يناسب طلبك:');
   else if(prods.length)out.push('وكمان دي منتجات ممكن تعجبك:')}
 }
 if(!bdone&&prods.length>0&&prods.length<=2)prods.filter(p=>BUNS[p.id]).forEach(p=>out.push(bf(p)));
 if(has(q,'سعر بكام ثمن')&&prods.length===1)out.push(`سعره ${fmt(price(prods[0]))}${prods[0].free?' والشحن مجاني':''}.`);
 if(!out.length&&!prods.length)return{t:'مش متأكد إني فهمت قصدك 🤔 جرّب تكتب اسم المنتج أو القسم (أحذية، أدوات منزلية، أطفال...) أو اسأل عن الشحن والدفع والمعاينة. وتقدر تكلم خدمة العملاء على واتساب من الزر تحت.',chips:['إيه أحسن العروض؟','الشحن والتوصيل','الدفع والمعاينة']};
 if(!prods.length&&isProd&&(cat||mx)&&!wantShip&&!wantPay&&!wantInsp)out.push(mx?`مفيش منتج يطابق ${fmt(mx)} في الفئة دي. جرّب ميزانية أعلى شوية أو اسألني عن قسم تاني.`:'ملقيتش منتج مطابق. جرّب كلمة تانية.');
 return{t:out.join('<br><br>'),prods,chips:prods.length?['أضيفه للسلة ازاي؟','الشحن والتوصيل','كلم خدمة العملاء']:null}}
const AI_URL=LV.url+'/functions/v1/assistant';const conv=[];let aiBad=0;
function localReply(txt,soft){const r=answer(txt);add('wmsg',(soft?'(رد سريع من المتجر) ':'')+(r.t||''));if(r.prods&&r.prods.length){last=r.prods;add('wcards',pcards(r.prods))}setChips(r.chips||['إيه أحسن العروض؟','الشحن والتوصيل','الدفع والمعاينة'])}
function fmtAI(t){return esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>')}
async function aiReply(txt){const qn=nz(txt);const cat=catOf(qn),mx=money(qn);let c=[];try{c=find(qn,cat,mx).slice(0,10)}catch(e){}
 const fp=P.find(x=>x.id===FEAT);if(fp&&/كريم|بقع|جزم|حذاء|احذي|تنظيف|عرض/.test(qn)&&!c.includes(fp))c.unshift(fp);c=c.slice(0,12);
 const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),32000);
 try{const r=await fetch(AI_URL,{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json',apikey:LV.key,Authorization:'Bearer '+LV.key},body:JSON.stringify({messages:conv.slice(-8),products:c.map((p,i)=>({i,n:p.n+(BUNS[p.id]?' [عرض كمية: '+[2,3].filter(k=>BUNS[p.id][k]).map(k=>(k===2?'قطعتين ':'3 قطع ')+BUNS[p.id][k][0]+' جنيه'+(BUNS[p.id][k][1]?' شحن مجاني':'')).join('، ')+']':''),p:price(p),f:p.free?1:0}))})});
  clearTimeout(to);if(!r.ok)throw 0;const d=await r.json();if(!d.reply)throw 0;return{t:String(d.reply).replace(/(الأسعار|الاسعار)\s+شاملة\s+(الضريبة|الضرائب)\s*[،,.]?\s*(و)?/g,''),c}}catch(e){clearTimeout(to);return null}}
function ask(txt){txt=String(txt||'').trim();if(!txt)return;if(txt==='كلم خدمة العملاء'){goWA();return}
 txt=txt.slice(0,400);add('wme',esc(txt));hist.push(txt);inp.value='';chips.innerHTML='';
 const th=add('wmsg wtyp','<i></i><i></i><i></i>');conv.push({role:'user',content:txt});
 if(aiBad>=3){setTimeout(()=>{th.remove();localReply(txt,false);conv.push({role:'assistant',content:'-'})},500);return}
 aiReply(txt).then(r=>{th.remove();
  if(!r){aiBad++;localReply(txt,true);conv.push({role:'assistant',content:'-'});return}
  aiBad=0;const ids=[];let t=r.t.replace(/\[\[(\d+)\]\]/g,(m,n)=>{if(!ids.includes(+n)&&r.c[+n])ids.push(+n);return''}).replace(/\[+\d*\]+/g,'');
  conv.push({role:'assistant',content:t.slice(0,500)});add('wmsg',fmtAI(t.trim()));
  const pl=ids.map(n=>r.c[n]).slice(0,4);if(pl.length){last=pl;add('wcards',pcards(pl))}
  setChips(pl.length?['أضيفه للسلة ازاي؟','الشحن والتوصيل','كلم خدمة العملاء']:['إيه أحسن العروض؟','الدفع والمعاينة','كلم خدمة العملاء'])})}
function goWA(){let t='أهلاً وسهلاً';const u=hist.slice(-3).join(' | ');if(inp.value.trim())t=inp.value.trim();else if(u)t='أهلاً وسهلاً، كنت بسأل في موقع لافكسا: '+u+(last.length?'\nالمنتج: '+last[0].n:'');window.open('https://wa.me/'+WAN+'?text='+encodeURIComponent(t),'_blank','noopener')}
pn.querySelector('#wgo').onclick=goWA;
pn.querySelector('form').onsubmit=e=>{e.preventDefault();ask(inp.value)};
body.addEventListener('click',e=>{if(e.target.closest('.wpc'))open(false)});
})();

/* v5 slow wordmark: different pattern each cycle, circling the banner */
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches||innerWidth<761)return;
function go(){const w=document.querySelector('.word');if(!w||w.dataset.on)return;w.dataset.on=1;
 const hero=w.closest('.hero'),L=[...w.children];let W=0,H=0,home=[];
 const meas=()=>{W=hero.clientWidth;H=hero.clientHeight;home=L.map(s=>({x:w.offsetLeft+s.offsetLeft+s.offsetWidth/2-W/2,y:w.offsetTop+s.offsetTop+s.offsetHeight/2-H/2}))};
 meas();addEventListener('resize',meas);
 const n=L.length,PI=Math.PI;
 const pats=[
  (i,th,rx,ry)=>({x:rx*Math.cos(2*PI*i/n+th),y:ry*Math.sin(2*PI*i/n+th)}),
  (i,th,rx,ry)=>({x:(i/(n-1)*2-1)*rx,y:Math.sin(th*2+i*1.3)*ry*.7}),
  (i,th,rx,ry)=>({x:(i/(n-1)*2-1)*rx*.9,y:(i/(n-1)*2-1)*ry*.9}),
  (i,th,rx,ry)=>({x:rx*Math.sin(th+i*1.26),y:ry*Math.sin(2*th+i*1.26)}),
  (i,th,rx,ry)=>({x:(i%2?1:-1)*rx*.75,y:(i/(n-1)*2-1)*ry}),
  (i,th,rx,ry)=>{const r=(.25+i*.18);return{x:rx*r*Math.cos(th*2+i*1.5),y:ry*r*Math.sin(th*2+i*1.5)}},
  (i,th,rx,ry)=>({x:(i/(n-1)*2-1)*rx,y:Math.abs(i-2)*ry*.5-ry*.5}),
  (i,th,rx,ry)=>({x:[-1,1,0,-1,1][i]*rx*.85,y:[-1,-1,0,1,1][i]*ry*.85})
 ];
 const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
 const HOLD=3.5,OUT=4,ROAM=8,BACK=4,T=HOLD+OUT+ROAM+BACK;let t0=performance.now(),cyc=0,vis=true;
 new IntersectionObserver(l=>{vis=l[0].isIntersecting}).observe(hero);
 let lastP=-1;
 function tick(now){if(!document.body.contains(w))return;if(vis&&!document.hidden){
  let t=(now-t0)/1000;if(t>=T){t0=now;t=0;cyc++}
  const pi=cyc%pats.length;
  let s=0;if(t<HOLD)s=0;else if(t<HOLD+OUT)s=ease((t-HOLD)/OUT);else if(t<HOLD+OUT+ROAM)s=1;else s=1-ease((t-HOLD-OUT-ROAM)/BACK);
  const rx=W*.4,ry=H*.36,th=(cyc*1.7)+now/1000*.28;
  L.forEach((el,i)=>{const p=pats[pi](i,th,rx,ry),h=home[i];
   const x=s*(p.x-h.x),y=s*(p.y-h.y);
   el.style.translate=x.toFixed(1)+'px '+y.toFixed(1)+'px';
   el.style.rotate=(s*Math.sin(now/1500+i*1.7)*35).toFixed(1)+'deg';
   el.style.scale=(1-s*.3).toFixed(2)})}
  requestAnimationFrame(tick)}
 requestAnimationFrame(tick)}
new MutationObserver(go).observe(document.getElementById('app'),{childList:true});go();
})();

document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bq]');if(!b)return;const p=P.find(x=>x.id===(b.dataset.bp||FEAT));if(!p||p.out)return;const n=+b.dataset.bq,k=p.id+'|';const ex=cart.find(c=>c.k===k);if(ex)ex.q+=n;else cart.push({k,id:p.id,n:p.n,opts:'',price:price(p),img:p.img[0],q:n,free:p.free});save();openCart()});

(function(){const init=c=>{c.dataset.i=1;const tk=c.querySelector('.btk'),sl=[...tk.children],ds=[...c.querySelectorAll('.bdots i')],cn=c.querySelector('.bcnt');let cur=0,pause=0,vis=true,rs;
const go=(i,sm)=>{i=(i+sl.length)%sl.length;const s=sl[i];tk.scrollTo({left:s.offsetLeft-(tk.clientWidth-s.offsetWidth)/2,behavior:sm===false?'auto':'smooth'})};
const mark=()=>{const m=tk.scrollLeft+tk.clientWidth/2;let b=0,bd=1e9;sl.forEach((s,i)=>{const d=Math.abs(s.offsetLeft+s.offsetWidth/2-(tk.scrollLeft+tk.clientWidth/2)+(tk.scrollLeft-tk.scrollLeft));if(d<bd){bd=d;b=i}});cur=b;sl.forEach((s,i)=>s.classList.toggle('cur',i===b));ds.forEach((d,i)=>d.classList.toggle('on',i===b));cn.textContent=(b+1)+' / '+sl.length};
let t;tk.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(mark,60)},{passive:true});mark();
c.querySelector('.bnext').onclick=()=>{go(cur+1);hold()};c.querySelector('.bprev').onclick=()=>{go(cur-1);hold()};ds.forEach((d,i)=>d.onclick=()=>{go(i);hold()});
const hold=()=>{pause=1;clearTimeout(rs);rs=setTimeout(()=>pause=0,6000)};
['touchstart','pointerdown','wheel'].forEach(e=>tk.addEventListener(e,hold,{passive:true}));
if('IntersectionObserver'in window)new IntersectionObserver(es=>vis=es[0].isIntersecting,{threshold:.4}).observe(c);
setInterval(()=>{if(!pause&&vis&&!document.hidden&&!matchMedia('(prefers-reduced-motion:reduce)').matches)go(cur+1)},4500)};
let t2;const run=()=>document.querySelectorAll('.bcar:not([data-i])').forEach(init);new MutationObserver(()=>{clearTimeout(t2);t2=setTimeout(run,150)}).observe(document.body,{childList:true,subtree:true});run()})();

(function(){const ic={h:'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',p:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',f:'<path d="M12 20.5s-7.5-4.6-9-9.5C2 7.6 4.2 5 7 5c1.9 0 3.5 1 5 3 1.5-2 3.1-3 5-3 2.8 0 5 2.6 4 6-1.5 4.9-9 9.5-9 9.5z"/>',c:'<path d="M3 4h2.5l2.2 11h10.6l2-8H7"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>'};
const t=(k,l,x)=>`<${k==='c'?'button type="button"':'a href="'+x+'"'} class="tb" data-t="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg><span>${l}</span>${k==='c'?'<b id="tcn" hidden></b>':k==='f'?'<b id="tfn" hidden></b>':''}</${k==='c'?'button':'a'}>`;
const n=document.createElement('nav');n.id='tabs';n.setAttribute('aria-label','التنقل');n.innerHTML=t('h','الرئيسية','#/')+t('p','المنتجات','#/s/')+t('f','المفضلة','#/f')+t('c','السلة','');document.body.appendChild(n);
n.querySelector('[data-t=c]').onclick=()=>openCart();
document.addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('[data-fv]');if(!f)return;e.preventDefault();e.stopPropagation();const id=f.dataset.fv,i=favs.indexOf(id);if(i<0){favs.push(id);try{toast('تمت الإضافة للمفضلة ❤️')}catch(x){}}else favs.splice(i,1);localStorage.setItem('lv_fav',JSON.stringify(favs));paintTabs();if((location.hash||'').startsWith('#/f'))favList()},true);
paintTabs();const h=location.hash.replace('#/','').split('/')[0];tabOn(h)})();

function extras(k){document.body.classList.remove('lbo');if(k===''||k===undefined){document.title='لافكسا | LAVXA - تسوق ذكي وأفضل الأسعار';if(!document.getElementById('trust')){const t=document.createElement('section');t.id='trust';t.className='sec trust';t.innerHTML=`<h2>ليه تطلب من لافكسا؟</h2><div class="tg"><div><i>🔍</i><b>معاينة قبل الاستلام</b><span>افتح الطلب وشوفه مع المندوب، ولو مش مناسبك رجّعه له.</span></div><div><i>💵</i><b>الدفع عند الاستلام فقط</b><span>مفيش دفع مقدم ولا بيانات كارت.</span></div><div><i>📞</i><b>تأكيد قبل الشحن</b><span>خدمة العملاء بتكلمك وتأكد الطلب والعنوان قبل ما يتحرك.</span></div><div><i>🚚</i><b>شحن مجاني</b><span>على المنتجات اللي عليها علامة "شحن مجاني".</span></div></div><div class="tcta"><a class="btn" href="#/t">📦 تتبع طلبك</a></div><div class="faq"><h3>أسئلة شائعة</h3><details><summary>إزاي أطلب؟</summary><p>أضف المنتج للسلة، اكتب بياناتك، واضغط "إرسال الطلب عبر واتساب". هتتفتح محادثة جاهزة بالطلب، وبعد الإرسال بنأكد معاك.</p></details><details><summary>إزاي أتابع طلبي؟</summary><p>بعد إرسال الطلب هتاخد رقم طلب (مثال: LV-1001). ادخل على "تتبع طلبك"، اكتب الرقم مع رقم موبايلك وشوف حالة الطلب.</p></details><details><summary>هدفع إمتى؟</summary><p>بتدفع للمندوب عند الاستلام بعد ما تعاين المنتج.</p></details><details><summary>التوصيل بياخد قد إيه؟</summary><p>من 3 إلى 5 أيام للمنتجات العادية، وتكلفة الشحن بنأكدها معاك قبل التوصيل ما عدا المنتجات ذات الشحن المجاني.</p></details><details><summary>ممكن أرجّع المنتج؟</summary><p>أيوه، عاين المنتج وقت الاستلام ولو مش مناسبك رجّعه للمندوب.</p></details></div>`;const f=app.querySelector('.hero')?app:app;f.appendChild(t)}}}
(function(){const lb=document.createElement('div');lb.id='lb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-label','عرض الصورة');lb.innerHTML='<button id="lbx" aria-label="إغلاق">✕</button><img id="lbi" alt="">';document.body.appendChild(lb);
const close=()=>{lb.hidden=true;lb.classList.remove('z');document.body.classList.remove('lbo')};
lb.onclick=e=>{if(e.target.id==='lbi'){lb.classList.toggle('z')}else close()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();$('#drawer').classList.remove('open')}});
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('.gal .main');if(!m)return;const im=m.querySelector('img');if(!im)return;$('#lbi').src=im.src;lb.hidden=false;document.body.classList.add('lbo')});
})();

/* ---- affiliate (marketers) ---- */
const AFF_ST={new:'جديد',confirmed:'تم التأكيد',ship:'جاري الشحن',done:'تم التسليم',cancel:'ملغي'};
async function affRpc(fn,body){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),10000);try{const r=await fetch(LV.url+'/rest/v1/rpc/'+fn,{method:'POST',signal:ac.signal,headers:{apikey:LV.key,'Content-Type':'application/json'},body:JSON.stringify(body)});clearTimeout(tm);if(!r.ok)throw 0;return await r.json()}catch(e){clearTimeout(tm);return null}}
function affBase(){return location.origin+location.pathname}
function affCopy(t){const done=()=>toast('تم نسخ اللينك ✅');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,()=>fb());else fb();function fb(){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){toast('انسخ اللينك يدويا')}a.remove()}}
function affPage(){catsBar('none');document.title='اربح مع لافكسا | سوّق واكسب';let tok='';try{tok=localStorage.getItem('lv_aff')||''}catch(e){}
 if(!tok){affAuth('up');return}
 app.innerHTML='<section class="sec aff"><div class="empty">جاري التحميل...</div></section>';reveal();scrollTo(0,0);
 affRpc('aff_me',{p_token:tok}).then(m=>{if(m===null){app.innerHTML='<section class="sec aff"><div class="tmsg">تعذر الاتصال دلوقتي. جرّب تاني بعد شوية.</div></section>';return}if(!m.ok){try{localStorage.removeItem('lv_aff')}catch(e){}affAuth('in');return}affDash(m,tok)})}
function affAuth(mode){const up=mode==='up';
 app.innerHTML=`<section class="sec aff"><h2>💰 سوّق مع لافكسا واكسب</h2><p class="small">سجّل مجانا في ثواني واحصل على لينك خاص بيك. أي طلب يتم من لينكك يتسجل باسمك تلقائيا، وبتاخد عمولة على كل طلب يتسلم.</p>
 <div class="affsteps"><div><i>1</i>سجّل بياناتك</div><div><i>2</i>انسخ لينكك أو لينك أي منتج</div><div><i>3</i>انشره واكسب عمولة</div></div>
 <div class="atabs"><button type="button" data-m="up" class="${up?'on':''}">حساب جديد</button><button type="button" data-m="in" class="${up?'':'on'}">تسجيل دخول</button></div>
 <form id="af" class="form" autocomplete="off">${up?'<input id="an" placeholder="الاسم" aria-label="الاسم" maxlength="60">':''}<input id="ap" type="tel" inputmode="numeric" placeholder="رقم الموبايل (هتستلم عليه العمولة)" aria-label="رقم الموبايل"><input id="aw" type="password" placeholder="كلمة المرور (6 حروف أو أكتر)" aria-label="كلمة المرور" autocomplete="${up?'new-password':'current-password'}"><button class="btn" id="ab" type="submit">${up?'سجّل وخد لينكك':'دخول'}</button></form><div id="ar"></div>
 <p class="small" style="margin-top:12px">العمولة بتتحسب بعد ما الطلب يتسلم للعميل، وبتتحول على رقم موبايلك. الطلبات الملغية أو اللي بتتعمل من رقمك أنت مش بتتحسب.</p></section>`;
 document.querySelectorAll('.atabs button').forEach(b=>b.onclick=()=>affAuth(b.dataset.m));
 $('#af').onsubmit=async e=>{e.preventDefault();const dg=x=>String(x).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,''),ph=dg($('#ap').value),pw=$('#aw').value,R=$('#ar');R.innerHTML='';
  if(up&&$('#an').value.trim().length<2){toast('اكتب اسمك');return}
  if(!/^01[0125]\d{8}$/.test(ph)){toast('رقم الموبايل غير صحيح (11 رقم يبدأ بـ 01)');return}
  if(pw.length<6){toast('كلمة المرور 6 حروف على الأقل');return}
  const b=$('#ab'),t0=b.textContent;b.disabled=true;b.textContent='ثواني...';
  const j=up?await affRpc('aff_signup',{p_name:$('#an').value.trim(),p_phone:ph,p_pass:pw}):await affRpc('aff_login',{p_phone:ph,p_pass:pw});
  b.disabled=false;b.textContent=t0;
  if(!j){R.innerHTML='<div class="tmsg">تعذر الاتصال دلوقتي. جرّب تاني بعد شوية.</div>';return}
  if(!j.ok){R.innerHTML=`<div class="tmsg">${esc(j.msg||'حصلت مشكلة')}</div>`;return}
  try{localStorage.setItem('lv_aff',j.token)}catch(e){}affPage()};
 reveal();scrollTo(0,0)}
const affNz=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim();
function affDash(m,tok){const base=affBase(),link=`${base}?ref=${m.code}`,num=x=>(+x||0).toLocaleString('ar-EG');
 const card=(t,v,c)=>`<div class="ac ${c||''}"><small>${t}</small><b>${v}</b></div>`;
 app.innerHTML=`<section class="sec aff"><div class="ahd"><h2>👋 أهلا ${esc(m.name)}</h2><button type="button" class="alo" id="alo">تسجيل خروج</button></div>
 <div class="alink"><small>لينكك الخاص</small><input id="al" readonly value="${esc(link)}" aria-label="لينكك الخاص"><div class="arow"><button type="button" class="btn" id="acp">📋 نسخ اللينك</button><a class="btn s" id="ash" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('تسوق من لافكسا بأحسن الأسعار والدفع عند الاستلام: '+link)}">📤 مشاركة</a></div></div>
 <p class="small">نسبة العمولة الحالية: <b>${num(m.rate)}%</b> من قيمة الطلب بعد تسليمه. لو عايز لينك لمنتج معين اختاره من تحت.</p>
 <div class="agrid">${card('الطلبات',num(m.orders))}${card('الزيارات',num(m.clicks))}${card('قيد الانتظار',fmt(+m.pending||0))}${card('مستحقة (اتسلمت)',fmt(+m.payable||0),'g')}${card('اتصرفت لك',fmt(+m.paid||0))}</div>
 <h3 class="ah3">🔗 لينك لمنتج معين</h3><input id="aq" class="search" style="width:100%;margin-bottom:10px" placeholder="ابحث عن منتج..." aria-label="ابحث عن منتج"><div id="apl"></div>
 <h3 class="ah3">🧾 طلباتك</h3><div id="aol"></div><p class="small" style="margin-top:12px">العمولة بتتحسب لما الطلب يتسلم، وبتتحول على رقم موبايلك المسجل. بياناتك وبيانات العملاء بتفضل خاصة.</p></section>`;
 const dr=()=>{const q=affNz($('#aq').value),l=P.filter(p=>!q||affNz(p.n).includes(q)).slice(0,20);$('#apl').innerHTML=l.map(p=>`<div class="apr"><img src="${p.img[0]}" alt="" loading="lazy"><div><b>${esc(p.n)}</b><small>${fmt(price(p))}</small></div><button type="button" class="btn s" data-id="${p.id}">نسخ</button></div>`).join('')||'<div class="empty">مفيش نتائج</div>';document.querySelectorAll('#apl button').forEach(b=>b.onclick=()=>affCopy(`${base}?ref=${m.code}#/p/${b.dataset.id}`))};
 $('#aq').oninput=dr;dr();
 const L=m.list||[];$('#aol').innerHTML=L.length?`<div class="aot">${L.map(o=>`<div class="ao ${o.status}"><b>LV-${o.no}</b><span>${new Date(o.at).toLocaleDateString('ar-EG',{timeZone:'Africa/Cairo'})}</span><span class="aos">${AFF_ST[o.status]||o.status}</span><span>${fmt(+o.total)}</span><b class="acm">${o.status==='cancel'?'-':fmt(+o.comm)}${o.paid?' ✅':''}</b></div>`).join('')}</div>`:'<div class="empty">لسه مفيش طلبات من لينكك. انشر اللينك وهتظهر هنا.</div>';
 $('#acp').onclick=()=>affCopy(link);$('#al').onclick=e=>e.target.select();
 $('#alo').onclick=async()=>{await affRpc('aff_logout',{p_token:tok});try{localStorage.removeItem('lv_aff')}catch(e){}affPage()};
 reveal();scrollTo(0,0)}
