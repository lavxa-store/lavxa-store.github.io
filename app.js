const WA='201515353615';
const CATS=[['all','الكل'],['shoes','الأحذية'],['home','أدوات منزلية'],['acc','إكسسوارات وإلكترونيات'],['med','منتجات طبية ورياضية'],['kids','الأطفال'],['cars','السيارات'],['care','العناية والتجميل']];
let P=[],cart=JSON.parse(localStorage.getItem('lv_cart')||'[]');
const $=s=>document.querySelector(s),app=$('#app');
const fmt=n=>n.toLocaleString('ar-EG')+' ج.م';
const price=p=>p.s||p.p;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1800)}
function save(){localStorage.setItem('lv_cart',JSON.stringify(cart));$('#cartN').textContent=cart.reduce((a,i)=>a+i.q,0)}
function card(p){const off=p.s?Math.round((1-p.s/p.p)*100):0;
 return `<a class="card rv" href="#/p/${p.id}">${off?`<span class="off">-${off}%</span>`:''}<div class="im"><img loading="lazy" src="${p.img[0]}" alt="${esc(p.n)}"></div>${p.free?'<span class="fs">شحن مجاني</span>':''}<div class="in"><h3>${esc(p.n)}</h3><div class="pr"><b>${fmt(price(p))}</b>${p.s?`<s>${fmt(p.p)}</s>`:''}</div></div></a>`}
function reveal(){setTimeout(()=>document.querySelectorAll('.rv').forEach(e=>e.classList.add('in')),2500);if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 document.querySelectorAll('.card').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});c.addEventListener('mouseleave',()=>c.style.transform='')})}
function catsBar(cur){$('#cats').innerHTML=CATS.map(([k,n])=>`<a href="#/${k==='all'?'':'c/'+k}" class="${cur===k?'on':''}">${n}</a>`).join('')}
function home(){catsBar('all');
 const row=(l,cls)=>`<div class="row ${cls}"><div class="trk">${l.map(card).join('')}${cls.includes('auto')?l.map(card).join(''):''}</div></div>`;
 const sec=(k,t,cls)=>{const l=P.filter(p=>p.c===k).slice(0,14);return l.length?`<section class="sec"><h2 class="rv">${t}</h2>${cls==='grid'?`<div class="grid stag">${l.slice(0,10).map(card).join('')}</div>`:row(l,cls)}</section>`:''};
 const tiles=CATS.slice(1).map(([k,n],i)=>`<a href="#/c/${k}" class="tile t${i%4} rv"><span>${['👟','🏠','🎧','🩺','🧸','🚗','✨'][i]}</span><b>${n}</b></a>`).join('');
 app.innerHTML=`<section class="hero"><div class="beam b1"></div><div class="beam b2"></div><div class="orb o1"></div><div class="orb o2"></div><div class="orb o3"></div><div class="grid3d"></div>
 <div class="word"><span>L</span><span>A</span><span>V</span><span>X</span><span>A</span></div><h1>كل احتياجاتك في مكان واحد</h1><p>أسعار مميزة · دفع عند الاستلام · معاينة قبل الاستلام</p><a class="btn" href="#/c/all">تسوق الآن</a></section>
 <div class="trust"><div class="rv"><i>💵</i>الدفع عند الاستلام</div><div class="rv"><i>🔍</i>معاينة المنتج قبل الاستلام</div><div class="rv"><i>🚚</i>شحن مجاني على لافكسا للتوفير</div><div class="rv"><i>💬</i>دعم واتساب سريع</div></div>
 <section class="sec"><h2 class="rv">تسوق حسب القسم</h2><div class="tiles">${tiles}</div></section>
 <section class="sec"><h2 class="rv">🔥 أحدث العروض</h2>${row(P.filter(p=>p.s).slice(0,16),'auto')}</section>
 ${sec('shoes','الأحذية','grid')}${sec('home','أدوات منزلية','auto rev')}${sec('acc','إكسسوارات وإلكترونيات','bob')}${sec('kids','الأطفال','wave')}${sec('med','منتجات طبية ورياضية','glow')}${sec('cars','السيارات','auto slow')}`;
 reveal()}
function list(k,q){catsBar(k);let l=P;if(k&&k!=='all')l=l.filter(p=>p.c===k);if(q)l=l.filter(p=>p.n.toLowerCase().includes(q.toLowerCase()));
 app.innerHTML=`<section class="sec"><h2>${q?'نتائج البحث: '+esc(q):(CATS.find(c=>c[0]===k)||[0,'المنتجات'])[1]} (${l.length})</h2>${l.length?`<div class="grid">${l.map(card).join('')}</div>`:'<div class="empty">لا توجد منتجات</div>'}</section>`;reveal();scrollTo(0,0)}
function product(id){const p=P.find(x=>x.id===id);if(!p){location.hash='#/';return}catsBar(p.c);let sel=p.o.map(()=>0),qty=1,cur=(p.o[0]&&p.o[0].imgs[0])||p.img[0];if(!p.img.includes(cur))p.img.push(cur);
 const off=p.s?Math.round((1-p.s/p.p)*100):0;
 const render=()=>{app.innerHTML=`<div class="pg"><div class="gal"><div class="main"><img id="mi" src="${cur}" alt=""></div><div class="thumbs">${p.img.map(i=>`<img src="${i}" class="${i===cur?'on':''}" data-i="${i}">`).join('')}</div></div>
 <div><h1>${esc(p.n)}</h1><div class="pr" style="margin:10px 0"><b>${fmt(price(p))}</b>${p.s?`<s>${fmt(p.p)}</s><span class="off" style="position:static">-${off}%</span>`:''}</div>
 ${p.o.map((o,i)=>`<div class="opt"><h4>${esc(o.name)}</h4><div class="chips">${o.values.map((v,j)=>`<button data-o="${i}" data-v="${j}" class="${sel[i]===j?'on':''}">${esc(v)}</button>`).join('')}</div></div>`).join('')}
 <div class="opt"><h4>الكمية</h4><div class="qty"><button id="mn">−</button><b id="qn">${qty}</b><button id="pl">+</button></div></div>
 <div class="acts"><button class="btn" id="add">أضف إلى السلة 🛒</button><button class="btn2" id="buy">اطلب الآن</button></div>
 <div class="perks"><div>💵 الدفع عند الاستلام</div><div>🔍 معاينة المنتج قبل الاستلام وإرجاعه للمندوب إن لم يعجبك</div><div>🚚 ${p.free?'شحن مجاني':'التوصيل خلال 3 إلى 5 أيام'}</div></div></div></div>`;
 document.querySelectorAll('.thumbs img').forEach(e=>e.onclick=()=>{cur=e.dataset.i;render()});
 document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{const i=+b.dataset.o,j=+b.dataset.v;sel[i]=j;const im=p.o[i].imgs[j];if(im){cur=im;if(!p.img.includes(im))p.img.push(im)}render()});
 $('#mn').onclick=()=>{qty=Math.max(1,qty-1);$('#qn').textContent=qty};$('#pl').onclick=()=>{qty++;$('#qn').textContent=qty};
 const put=()=>{const opts=p.o.map((o,i)=>o.name+': '+o.values[sel[i]]).join(' | ');const k=p.id+'|'+opts;const ex=cart.find(c=>c.k===k);if(ex)ex.q+=qty;else cart.push({k,id:p.id,n:p.n,opts,price:price(p),img:cur,q:qty,free:p.free});save()};
 $('#add').onclick=()=>{put();toast('تمت الإضافة للسلة ✅')};$('#buy').onclick=()=>{put();openCart()}};
 render();scrollTo(0,0)}
function openCart(){$('#drawer').classList.add('open');drawCart()}
function drawCart(step){const b=$('#dbody');
 if(!cart.length){b.innerHTML='<div class="empty">السلة فارغة</div>';return}
 const sub=cart.reduce((a,i)=>a+i.price*i.q,0),allFree=cart.every(i=>i.free);
 b.innerHTML=cart.map((i,x)=>`<div class="ci"><img src="${i.img}"><div><b>${esc(i.n)}</b><br><small>${esc(i.opts)}</small><br>${fmt(i.price)} × ${i.q}</div><button data-x="${x}" class="rm">🗑</button></div>`).join('')+
 `<div class="sum"><span>المجموع</span><span>${fmt(sub)}</span></div><p class="small">${allFree?'الشحن مجاني 🚚':'سيتم تأكيد تكلفة الشحن مع خدمة العملاء قبل التوصيل'}</p>
 <div class="form"><input id="fn" placeholder="الاسم بالكامل"><input id="fp" type="tel" placeholder="رقم الموبايل"><input id="fg" placeholder="المحافظة"><textarea id="fa" rows="2" placeholder="العنوان بالتفصيل"></textarea></div>
 <button class="wab" id="send">إرسال الطلب عبر واتساب 💬</button>`;
 b.querySelectorAll('.rm').forEach(e=>e.onclick=()=>{cart.splice(+e.dataset.x,1);save();drawCart()});
 $('#send').onclick=()=>{const v=id=>$(id).value.trim();if(!v('#fn')||!v('#fp')||!v('#fg')||!v('#fa')){toast('من فضلك أكمل البيانات');return}
  const msg=`طلب جديد من متجر لافكسا 🛍\n`+cart.map(i=>`• ${i.n}${i.opts?' ('+i.opts+')':''} × ${i.q} = ${i.price*i.q} ج.م`).join('\n')+`\nالمجموع: ${sub} ج.م\nالدفع عند الاستلام\n\nالاسم: ${v('#fn')}\nالموبايل: ${v('#fp')}\nالمحافظة: ${v('#fg')}\nالعنوان: ${v('#fa')}`;
  if(window.LV&&LV.url){fetch(LV.url+'/rest/v1/orders',{method:'POST',headers:{apikey:LV.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({name:v('#fn'),phone:v('#fp'),governorate:v('#fg'),address:v('#fa'),items:cart.map(i=>({n:i.n,opts:i.opts,q:i.q,price:i.price})),total:sub})}).catch(()=>{})}
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');cart=[];save();b.innerHTML='<div class="done"><h3>تم تجهيز طلبك ✅</h3><p>اضغط إرسال في واتساب لتأكيد الطلب وسنتواصل معك فورا.</p></div>'}}
$('#cartBtn').onclick=openCart;$('#closeD').onclick=()=>$('#drawer').classList.remove('open');$('#drawer').onclick=e=>{if(e.target.id==='drawer')e.target.classList.remove('open')};
let st;$('#q').oninput=e=>{clearTimeout(st);st=setTimeout(()=>{const v=e.target.value.trim();location.hash=v?'#/s/'+encodeURIComponent(v):'#/'},250)};
function route(){const h=location.hash.replace('#/','').split('/');document.title='لافكسا | LAVXA';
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
