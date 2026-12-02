const WA='201515353615';
const CATS=[['all','الكل'],['shoes','الأحذية'],['home','أدوات منزلية'],['acc','إكسسوارات وإلكترونيات'],['med','منتجات طبية ورياضية'],['kids','الأطفال'],['cars','السيارات'],['care','العناية والتجميل']];
let P=[],cart=JSON.parse(localStorage.getItem('lv_cart')||'[]');
const $=s=>document.querySelector(s),app=$('#app');
const fmt=n=>n.toLocaleString('ar-EG')+' ج.م';
const price=p=>p.s||p.p;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1800)}
function save(){localStorage.setItem('lv_cart',JSON.stringify(cart));$('#cartN').textContent=cart.reduce((a,i)=>a+i.q,0)}
const FEAT='d72796a4-1e2f-464c-92d1-af3b0425a998';
function card(p){const off=p.s?Math.round((1-p.s/p.p)*100):0;
 return `<a class="card rv${p.id===FEAT?' fcard':''}" href="#/p/${p.id}">${p.id===FEAT?'<span class="star">⭐ المنتج المميز</span>':''}${off?`<span class="off">-${off}%</span>`:''}<div class="im"><img loading="lazy" src="${p.img[0]}" alt="${esc(p.n)}"></div>${p.free?'<span class="fs">شحن مجاني</span>':''}<div class="in"><h3>${esc(p.n)}</h3><div class="pr"><b>${fmt(price(p))}</b>${p.s?`<s>${fmt(p.p)}</s>`:''}</div></div></a>`}
function reveal(){setTimeout(()=>document.querySelectorAll('.rv').forEach(e=>e.classList.add('in')),2500);if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 document.querySelectorAll('.card').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});c.addEventListener('mouseleave',()=>c.style.transform='')})}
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
 const row=(l,cls)=>`<div class="row ${cls}"><div class="trk">${l.map(card).join('')}${cls.includes('auto')?l.map(card).join(''):''}</div></div>`;
 const th=(k,t,sub,body)=>`<section class="th th-${k}"><div class="art" aria-hidden="true">${ART[k]}</div><div class="sec"><div class="bn rv"><h2>${t}</h2><p>${sub}</p></div>${body}</div></section>`;
 const by=(k,n)=>P.filter(p=>p.c===k).slice(0,n||14);
 const sec=(k,t,sub,cls)=>{const l=by(k);if(!l.length)return '';return th(k,t,sub,cls==='grid'?`<div class="grid stag">${l.slice(0,10).map(card).join('')}</div>`:row(l,cls))};
 const tiles=CATS.slice(1).map(([k,n],i)=>`<a href="#/c/${k}" class="tile tl-${k} rv"><span>${['👟','🏠','🎧','🩺','🧸','🚗','✨'][i]}</span><b>${n}</b></a>`).join('');
 const fl=`<div class="orbit" id="wander">${CATS.slice(1).map(([k,n],i)=>{const p=P.find(x=>x.c===k&&x.img&&x.img[0]);return p?`<a class="ob" style="--i:${i}" href="#/c/${k}" aria-label="${n}"><img src="${p.img[0]}" alt="" loading="lazy" decoding="async"><em>${n}</em></a>`:''}).join('')}</div>`;
 const fp=P.find(x=>x.id===FEAT);const hot0=P.filter(p=>p.s).map(p=>({p,o:Math.round((1-p.s/p.p)*100)})).sort((a,b)=>b.o-a.o).slice(0,10).map(x=>x.p);const maxOff=hot0.length?Math.round((1-hot0[0].s/hot0[0].p)*100):0;const hot=fp?[fp,...hot0.filter(x=>x.id!==FEAT)]:hot0;
const featS=fp?`<section class="feat"><div class="fglow"></div><a class="fimg" href="#/p/${fp.id}"><img src="${fp.img[0]}" alt="${esc(fp.n)}" decoding="async"></a><div class="ftx"><span class="fbadge">⭐ المنتج المميز</span><h2>${esc(fp.n)}</h2><div class="fpr"><b>${fmt(price(fp))}</b>${fp.s?`<s>${fmt(fp.p)}</s>`:''}</div><div class="fchips"><span>🚚 شحن مجاني</span><span>💵 الدفع عند الاستلام</span><span>🔍 معاينة قبل الاستلام</span></div><a class="btn fbtn" href="#/p/${fp.id}">اطلب الآن</a></div></section>`:'';
 const promos=`<div class="promos"><div class="pm pm1 rv"><div class="coins"><i>💵</i><i>💵</i><i>💵</i></div><b>الدفع عند الاستلام</b><span>ادفع للمندوب لما الطلب يوصلك</span></div><div class="pm pm2 rv"><svg class="truck" viewBox="0 0 120 56"><rect x="4" y="10" width="68" height="30" rx="4" fill="#fff"/><path d="M72 18h24l14 14v8H72z" fill="#e20f27"/><circle cx="28" cy="44" r="8" fill="#111" stroke="#fff" stroke-width="2"/><circle cx="92" cy="44" r="8" fill="#111" stroke="#fff" stroke-width="2"/></svg><b>شحن مجاني</b><span>على منتجات لافكسا للتوفير</span></div><div class="pm pm3 rv"><div class="lens">🔍</div><b>معاينة قبل الاستلام</b><span>افتح الطلب وشوفه وانت مرتاح</span></div></div>`;
 const hotS=hot.length?`<section class="th th-hot"><div class="art" aria-hidden="true"><i class="fire f1"></i><i class="fire f2"></i><i class="fire f3"></i></div><div class="sec"><div class="bn rv"><h2>🔥 أقوى الخصومات</h2><p>خصم يصل إلى ${maxOff}% على منتجات مختارة</p></div>${row(hot,'bob')}</div></section>`:'';
 const ban=`<div class="mqb"><div class="mqt"><span>✦ شحن مجاني على لافكسا للتوفير</span><span>✦ الدفع عند الاستلام</span><span>✦ معاينة المنتج قبل الاستلام</span><span>✦ أسعار مميزة كل يوم</span><span>✦ شحن مجاني على لافكسا للتوفير</span><span>✦ الدفع عند الاستلام</span><span>✦ معاينة المنتج قبل الاستلام</span><span>✦ أسعار مميزة كل يوم</span></div></div>`;
 const steps=['اختار منتجك','ابعت الطلب على واتساب','بنأكد معاك','استلم وعاين وادفع'].map((s,i)=>`<div class="stp rv"><em>${i+1}</em><span>${s}</span></div>`).join('<i class="lnk"></i>');
 app.innerHTML=`<section class="hero"><div class="beam b1"></div><div class="beam b2"></div><div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div><div class="grid3d"></div><i class="pt p1"></i><i class="pt p2"></i><i class="pt p3"></i><i class="pt p4"></i><i class="pt p5"></i><i class="pt p6"></i>${fl}
 <div class="word"><span>L</span><span>A</span><span>V</span><span>X</span><span>A</span></div><h1>كل احتياجاتك في مكان واحد</h1><p>أسعار مميزة · دفع عند الاستلام · معاينة قبل الاستلام</p><a class="btn" href="#/c/all">تسوق الآن</a></section>
 ${featS}${promos}
 <section class="sec"><h2 class="rv">تسوق حسب القسم</h2><div class="tiles">${tiles}</div></section>
 ${hotS}<section class="sec offers"><h2 class="rv">🔥 أحدث العروض</h2>${row(P.filter(p=>p.s).slice(0,16),'auto')}</section>
 ${ban}${sec('shoes','الأحذية','خطوة أسرع وأريح كل يوم','grid')}${sec('home','أدوات منزلية','بيتك أحلى وأسهل','auto rev')}${sec('acc','إكسسوارات وإلكترونيات','تكنولوجيا في إيدك','bob')}${sec('kids','الأطفال','لعب وتعليم وفرحة','wave')}${sec('med','منتجات طبية ورياضية','صحتك أولا','glow')}${sec('cars','السيارات','عربيتك تستاهل الأفضل','auto slow')}${sec('care','العناية والتجميل','لمسة جمال كل يوم','shim')}
 <section class="sec how"><h2 class="rv">إزاي تطلب؟</h2><div class="stps">${steps}</div></section>`;
 reveal()}
function list(k,q){catsBar(k);let l=P;if(k&&k!=='all')l=l.filter(p=>p.c===k);if(q)l=l.filter(p=>p.n.toLowerCase().includes(q.toLowerCase()));
 app.innerHTML=`<section class="sec"><h2>${q?'نتائج البحث: '+esc(q):(CATS.find(c=>c[0]===k)||[0,'المنتجات'])[1]} (${l.length})</h2>${l.length?`<div class="grid">${l.map(card).join('')}</div>`:'<div class="empty">لا توجد منتجات</div>'}</section>`;reveal();scrollTo(0,0)}
function product(id){const p=P.find(x=>x.id===id);if(!p){location.hash='#/';return}catsBar(p.c);let sel=p.o.map(()=>0),qty=1,cur=(p.o[0]&&p.o[0].imgs[0])||p.img[0];if(!p.img.includes(cur))p.img.push(cur);
 const off=p.s?Math.round((1-p.s/p.p)*100):0;
 const rel=P.filter(x=>x.c===p.c&&x.id!==p.id).slice(0,10);const relH=rel.length?`<section class="sec relw"><h2>منتجات مشابهة</h2><div class="row"><div class="trk">${rel.map(card).join('').split('card rv').join('card')}</div></div></section>`:'';
 const render=()=>{const rel=relH;app.innerHTML=`<div class="pg"><div class="gal"><div class="main"><img id="mi" src="${cur}" alt=""></div><div class="thumbs">${p.img.map(i=>`<img src="${i}" class="${i===cur?'on':''}" data-i="${i}">`).join('')}</div></div>
 <div><h1>${esc(p.n)}</h1><div class="pr" style="margin:10px 0"><b>${fmt(price(p))}</b>${p.s?`<s>${fmt(p.p)}</s><span class="off" style="position:static">-${off}%</span>`:''}</div>
 ${p.o.map((o,i)=>`<div class="opt"><h4>${esc(o.name)}</h4><div class="chips">${o.values.map((v,j)=>`<button data-o="${i}" data-v="${j}" class="${sel[i]===j?'on':''}">${esc(v)}</button>`).join('')}</div></div>`).join('')}
 <div class="opt"><h4>الكمية</h4><div class="qty"><button id="mn">−</button><b id="qn">${qty}</b><button id="pl">+</button></div></div>
 <div class="acts"><button class="btn" id="add">أضف إلى السلة 🛒</button><button class="btn2" id="buy">اطلب الآن</button></div>
 <div class="perks"><div>💵 الدفع عند الاستلام</div><div>🔍 معاينة المنتج قبل الاستلام وإرجاعه للمندوب إن لم يعجبك</div><div>🚚 ${p.free?'شحن مجاني':'التوصيل خلال 3 إلى 5 أيام'}</div></div></div></div>${rel}<div class="sbar"><div class="pr"><b>${fmt(price(p))}</b></div><button class="btn" id="sbuy">اطلب الآن</button></div>`;
 document.querySelectorAll('.thumbs img').forEach(e=>e.onclick=()=>{cur=e.dataset.i;render()});
 document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{const i=+b.dataset.o,j=+b.dataset.v;sel[i]=j;const im=p.o[i].imgs[j];if(im){cur=im;if(!p.img.includes(im))p.img.push(im)}render()});
 $('#mn').onclick=()=>{qty=Math.max(1,qty-1);$('#qn').textContent=qty};$('#pl').onclick=()=>{qty++;$('#qn').textContent=qty};
 const put=()=>{const opts=p.o.map((o,i)=>o.name+': '+o.values[sel[i]]).join(' | ');const k=p.id+'|'+opts;const ex=cart.find(c=>c.k===k);if(ex)ex.q+=qty;else cart.push({k,id:p.id,n:p.n,opts,price:price(p),img:cur,q:qty,free:p.free});save()};
 $('#add').onclick=()=>{put();toast('تمت الإضافة للسلة ✅')};$('#buy').onclick=()=>{put();openCart()};$('#sbuy').onclick=()=>{put();openCart()}};
 render();reveal();scrollTo(0,0)}
function openCart(){$('#drawer').classList.add('open');drawCart()}
function drawCart(step){const b=$('#dbody');
 if(!cart.length){b.innerHTML='<div class="empty">السلة فارغة</div>';return}
 const sub=cart.reduce((a,i)=>a+i.price*i.q,0),allFree=cart.every(i=>i.free);
 b.innerHTML=cart.map((i,x)=>`<div class="ci"><img src="${i.img}"><div><b>${esc(i.n)}</b><br><small>${esc(i.opts)}</small><br>${fmt(i.price)} × ${i.q}</div><button data-x="${x}" class="rm">🗑</button></div>`).join('')+
 `<div class="sum"><span>المجموع</span><span>${fmt(sub)}</span></div><p class="small">💵 الدفع عند الاستلام · 🔍 معاينة قبل الاستلام<br>${allFree?'الشحن مجاني 🚚':'سيتم تأكيد تكلفة الشحن مع خدمة العملاء قبل التوصيل'}</p>
 <div class="form"><input id="fn" placeholder="الاسم بالكامل"><input id="fp" type="tel" placeholder="رقم الموبايل"><input id="fg" placeholder="المحافظة"><textarea id="fa" rows="2" placeholder="العنوان بالتفصيل"></textarea></div>
 <button class="wab" id="send">إرسال الطلب عبر واتساب 💬</button>`;
 b.querySelectorAll('.rm').forEach(e=>e.onclick=()=>{cart.splice(+e.dataset.x,1);save();drawCart()});
 $('#send').onclick=()=>{const v=id=>$(id).value.trim();if(!v('#fn')||!v('#fp')||!v('#fg')||!v('#fa')){toast('من فضلك أكمل البيانات');return}
  const msg=`طلب جديد من متجر لافكسا 🛍\n`+cart.map(i=>`• ${i.n}${i.opts?' ('+i.opts+')':''} × ${i.q} = ${i.price*i.q} ج.م`).join('\n')+`\nالمجموع: ${sub} ج.م\nالدفع عند الاستلام\n\nالاسم: ${v('#fn')}\nالموبايل: ${v('#fp')}\nالمحافظة: ${v('#fg')}\nالعنوان: ${v('#fa')}`;
  if(window.LV&&LV.url){fetch(LV.url+'/rest/v1/orders',{method:'POST',headers:{apikey:LV.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({name:v('#fn'),phone:v('#fp'),governorate:v('#fg'),address:v('#fa'),items:cart.map(i=>({n:i.n,opts:i.opts,q:i.q,price:i.price})),total:sub})}).catch(()=>{})}
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');cart=[];save();b.innerHTML='<div class="done"><h3>تم تجهيز طلبك ✅</h3><p>اضغط إرسال في واتساب لتأكيد الطلب وسنتواصل معك فورا.</p></div>'}}
$('#cartBtn').onclick=openCart;$('#closeD').onclick=()=>$('#drawer').classList.remove('open');$('#drawer').onclick=e=>{if(e.target.id==='drawer')e.target.classList.remove('open')};
let st;$('#q').oninput=e=>{clearTimeout(st);st=setTimeout(()=>{const v=e.target.value.trim();location.hash=v?'#/s/'+encodeURIComponent(v):'#/'},250)};
function route(){const h=location.hash.replace('#/','').split('/');document.body.classList.toggle('onp',h[0]==='p');document.title='لافكسا | LAVXA';
 if(h[0]==='p')product(h[1]);else if(h[0]==='c')list(h[1]);else if(h[0]==='s')list('all',decodeURIComponent(h[1]||''));else home()}
function boot(){route();addEventListener('hashchange',route)}
async function load(){
 document.documentElement.classList.add('js');
 let local=null;
 try{local=await (await fetch('products.json',{cache:'no-cache'})).json()}catch(e){}
 if(local&&local.length){P=local;save();boot()}
 let remote=null;
 if(window.LV&&LV.url){try{const ac=new AbortController();const t=setTimeout(()=>ac.abort(),7000);const r=await fetch(LV.url+'/rest/v1/products?select=data,sort&active=eq.true&order=sort.asc&limit=1000',{headers:{apikey:LV.key},signal:ac.signal});clearTimeout(t);if(r.ok){const j=await r.json();if(j.length)remote=j.map(x=>x.data)}}catch(e){}}
 if(remote){const first=!P.length;P=remote;save();if(first)boot();else if(!location.hash||location.hash==='#/'||location.hash.startsWith('#/c/'))route()}
 if(!P.length){app.innerHTML='<div class="empty">تعذر تحميل المنتجات. تأكد من الاتصال بالإنترنت وحدّث الصفحة.</div>'}
}
window.addEventListener('error',()=>{if(!app.children.length)app.innerHTML='<div class="empty">حدث خطأ في التحميل. حدّث الصفحة.</div>'});
load();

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
const pn=document.createElement('div');pn.className='wchat';pn.innerHTML='<div class="wch"><span class="wav">L</span><div><b>لافكسا</b><small>خدمة العملاء على واتساب</small></div><button type="button" aria-label="إغلاق">✕</button></div><div class="wcb"><div class="wmsg">أهلاً وسهلاً 👋<br>اكتب رسالتك وهنرد عليك على واتساب.</div></div><form class="wcf"><input type="text" placeholder="اكتب رسالتك هنا..." maxlength="500" autocomplete="off"><button type="submit" aria-label="إرسال">➤</button></form>';
document.body.appendChild(pn);
const inp=pn.querySelector('input');
const open=v=>{pn.classList.toggle('on',v);wa.classList.toggle('paused',v);if(v)setTimeout(()=>inp.focus({preventScroll:true}),250)};
wa.addEventListener('click',e=>{e.preventDefault();open(!pn.classList.contains('on'))});
pn.querySelector('.wch button').onclick=()=>open(false);
pn.querySelector('form').onsubmit=e=>{e.preventDefault();const t=inp.value.trim()||'أهلاً وسهلاً';window.open('https://wa.me/'+WAN+'?text='+encodeURIComponent(t),'_blank','noopener');inp.value='';open(false)};
})();

/* v5 slow wordmark: different pattern each cycle, circling the banner */
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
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
