/* LAVXA admin assistant: runs only inside the logged-in admin panel. Every write uses the admin's own session (database rules decide), destructive actions need a button confirm, and the last actions can be undone. */
(()=>{
const AR='٠١٢٣٤٥٦٧٨٩';
const clean=s=>String(s==null?'':s).replace(/[٠-٩]/g,d=>AR.indexOf(d)).replace(/[\u064B-\u0652\u0640]/g,'').replace(/٫/g,'.').replace(/،/g,',');
const MAPC={'أ':'ا','إ':'ا','آ':'ا','ى':'ي','ة':'ه','ؤ':'و','ئ':'ي'};
const nz=s=>clean(s).toLowerCase().split('').map(c=>MAPC[c]||c).join('');
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=s=>{const m=String(s).match(/\d+(?:\.\d+)?/);return m?+m[0]:null};
const DEFC=[['shoes','الأحذية'],['home','أدوات منزلية'],['acc','إكسسوارات وإلكترونيات'],['med','منتجات طبية ورياضية'],['kids','الأطفال'],['cars','السيارات'],['care','العناية والتجميل']];
const SYN={shoes:'حذاء احذيه جزم جزمه كوتشي كوتشيات شبشب',home:'منزل منزليه مطبخ بيت',acc:'اكسسوارات الكترونيات سماعات اكسسوار',med:'طبي طبيه رياضه رياضي رياضيه',kids:'اطفال طفل العاب',cars:'سيارات سياره عربيات عربيه عربية',care:'عنايه تجميل'};
const COLORS={'احمر':'#e20f27','احمر غامق':'#b00020','احمر فاتح':'#ff3b4f','برتقالي':'#f97316','ازرق':'#2563eb','ازرق غامق':'#1e3a8a','بنفسجي':'#7c3aed','وردي':'#ec4899','اسود':'#111111','ذهبي':'#b8860b','بني':'#7c4a2d','رمادي':'#4b5563','كحلي':'#1e3a8a','اصفر':'#ca8a04','بيج':'#a8845b'};
const SW={ST:'غير عدل خلي حط ضيف اضف زود نقص نزل سعر سعره السعر الي الى ل ب بقي يبقي يبقى منتج المنتج المنتجات بتاع بتاعه بتاعة علي على في فى من عن قسم القسم المخزون مخزون مخزونه كميه الكميه عدد الخصم خصم جنيه جنية ج.م قطعه قطع و ده دي دا هذا اللي ايه عايز عاوز عاوزه ممكن لو سمحت يا انت اعمل اعمللي اظهر اخفي امسح احذف شيل الغي كل كله كلهم وقف وقفه فعل رجع هنا الان دلوقتي بس برضو كمان لمده لمدة يوم ايام اسبوع اسابيع'.split(/\s+/)};
const STOP=new Set(SW.ST);
let CFG={},ctx={pend:null,flow:null,att:[],last:null,list:[]};
const UK='lv_undo';
const getU=()=>{try{return JSON.parse(localStorage.getItem(UK)||'[]')}catch(e){return[]}};
const putU=a=>localStorage.setItem(UK,JSON.stringify(a.slice(-10)));
const cats=()=>(Array.isArray(CFG.cats)&&CFG.cats.length)?CFG.cats.map(x=>[x.k,x.n,x.img||'']):DEFC.map(x=>[x[0],x[1],'']);
const catName=k=>(cats().find(c=>c[0]===k)||(k==='other'?[0,'أخرى']:[0,k||'—']))[1];
const money=v=>Number(v||0).toLocaleString('ar-EG')+' ج.م';
let box,inp;
function add(cls,html){const d=document.createElement('div');d.className='am '+cls;d.innerHTML=html;box.appendChild(d);box.scrollTop=box.scrollHeight;return d}
const say=h=>add('bot',h),me=t=>add('me',esc(t));
function btns(list){const d=add('bot bt','');list.forEach(([t,fn])=>{const b=document.createElement('button');b.className='ab';b.textContent=t;b.onclick=()=>{d.querySelectorAll('button').forEach(x=>x.disabled=true);fn()};d.appendChild(b)});return d}
function ask(msg,yes,label){ctx.pend={yes};say(msg);btns([[label||'✅ تأكيد',async()=>{const p=ctx.pend;ctx.pend=null;if(p)await run(p.yes)}],['❌ إلغاء',()=>{ctx.pend=null;say('تمام، ملغي.')}]])}
async function run(f){try{await f()}catch(e){say('⚠️ حصلت مشكلة: '+esc(e&&e.message||e||'غير معروفة')+'. جرّب تاني، ولو استمرت ابعتلنا.')}}
/* ---------- data helpers ---------- */
async function loadCfg(){try{const j=await api('/rest/v1/site?key=eq.cfg&select=value');CFG=(j&&j[0]&&j[0].value)||{}}catch(e){}fillCats()}
function fillCats(){const o=cats().map(c=>`<option value="${esc(c[0])}">${esc(c[1])}</option>`).join('')+'<option value="other">أخرى</option>';const fc=document.getElementById('fc');if(fc){const v=fc.value;fc.innerHTML=o;fc.value=v||'home'}const sc=document.getElementById('sc');if(sc){const v=sc.value;sc.innerHTML='<option value="">كل الأقسام</option>'+o;sc.value=v}}
async function refresh(){await prods();await orders(true)}
async function exec(label,reqs,inv){for(const r of reqs)await api(r.p,{method:r.m,headers:r.h,body:r.b===undefined?undefined:JSON.stringify(r.b)});const u=getU();u.push({label,inv,at:Date.now()});putU(u);await refresh()}
const UP={Prefer:'resolution=merge-duplicates,return=minimal'};
const rowSnap=r=>({id:r.id,data:r.data,active:r.active,sort:r.sort||0,stock:r.stock==null?null:r.stock});
const patchReq=(id,o)=>({m:'PATCH',p:'/rest/v1/products?id=eq.'+encodeURIComponent(id),b:o});
const restoreReq=r=>({m:'POST',p:'/rest/v1/products?on_conflict=id',h:UP,b:rowSnap(r)});
async function editProds(label,list,fn){ // fn(copy)->mutates {data,active,stock}
  const reqs=[],inv=[];for(const r of list){const c={data:JSON.parse(JSON.stringify(r.data)),active:r.active,stock:r.stock==null?null:r.stock};fn(c);c.data.n=c.data.n||r.data.n;reqs.push(patchReq(r.id,{data:c.data,active:c.active,stock:c.stock,updated_at:new Date().toISOString()}));inv.push(restoreReq(r))}
  for(let i=0;i<reqs.length;i+=1){}
  await exec(label,reqs,inv)}
async function saveCfg(label,patch){const old=CFG,nw=Object.assign({},CFG,patch);Object.keys(nw).forEach(k=>{if(nw[k]===null)delete nw[k]});await exec(label,[{m:'POST',p:'/rest/v1/site?on_conflict=key',h:UP,b:{key:'cfg',value:nw}}],[{m:'POST',p:'/rest/v1/site?on_conflict=key',h:UP,b:{key:'cfg',value:old}}]);CFG=nw;fillCats()}
async function doUndo(){const u=getU();if(!u.length){say('مفيش حاجة أتراجع عنها.');return}const e=u[u.length-1];ask('تتراجع عن: <b>'+esc(e.label)+'</b>؟',async()=>{for(const r of e.inv)await api(r.p,{method:r.m,headers:r.h,body:r.b===undefined?undefined:JSON.stringify(r.b)});putU(u.slice(0,-1));await loadCfg();await refresh();say('✅ اتراجعت عن: '+esc(e.label))},'↩️ أيوه تراجع')}
/* ---------- product matching ---------- */
function toks(q){return nz(q).replace(/[^\p{L}\p{N}.%]+/gu,' ').split(/\s+/).filter(t=>t&&!STOP.has(t)&&!/^\d+(\.\d+)?%?$/.test(t))}
function findProds(q){const t=toks(q);if(!t.length)return[];const sc=rows.map(r=>{const n=nz(r.data.n);const m=t.filter(x=>n.includes(x)||(x.length>3&&n.includes(x.replace(/^ال/,'')))).length;return[r,m/t.length]}).filter(x=>x[1]>=.5).sort((a,b)=>b[1]-a[1]);if(!sc.length)return[];const top=sc[0][1];return sc.filter(x=>x[1]===top).map(x=>x[0])}
function quoted(o){const m=o.match(/[«"“'‘]([^«»"”'’]{2,80})[»"”'’]/);return m?m[1]:null}
function matchCat(n){let best=null,bs=0;for(const [k,name] of cats()){const words=(nz(name)+' '+(SYN[k]||'')).split(/\s+/).filter(w=>w.length>2&&w!=='ال');let s=0;for(const w of words){const w2=w.replace(/^ال/,'');if(w2.length>2&&n.includes(w2))s=Math.max(s,w2.length)}if(nz(name)===n.trim())s=99;if(s>bs){bs=s;best=k}}return bs?best:null}
function catFromText(n){const m=n.match(/(?:قسم|فئه|فئة|كاتيجوري)\s+(.+)$/);if(m)return matchCat(m[1])||null;return null}
function chooseProd(q,op,opts){const ms=findProds(q);
  if(!ms.length){say('مش لاقي منتج بالاسم ده'+(q?(' ("'+esc(q)+'")'):'')+'. اكتب جزء من اسمه زي ما هو في المتجر.');return}
  if(ms.length===1){ctx.last=ms[0].id;return op(ms[0])}
  if(opts&&opts.all){return op(ms)}
  say('لقيت '+ms.length+' منتجات قريبة، تقصد أنهي؟');btns(ms.slice(0,6).map(r=>[r.data.n+' · '+money(r.data.s||r.data.p),()=>{ctx.last=r.id;run(()=>op(r))}]))}
const sumP=r=>`<b>${esc(r.data.n)}</b> · ${money(r.data.s||r.data.p)}${r.data.s?' (بدل '+money(r.data.p)+')':''} · ${esc(catName(r.data.c))}${r.stock!=null?' · مخزون '+r.stock:''}${r.active?'':' · مخفي'}`;
/* ---------- image upload ---------- */
async function upl(file){const bmp=await createImageBitmap(file);const sc=Math.min(1,1100/Math.max(bmp.width,bmp.height));const cv=document.createElement('canvas');cv.width=Math.round(bmp.width*sc);cv.height=Math.round(bmp.height*sc);cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);const bl=await new Promise(r=>cv.toBlob(r,'image/webp',.85));const nm=crypto.randomUUID()+'.webp';const r=await fetch(B+'/storage/v1/object/img/'+nm,{method:'POST',headers:{apikey:K,Authorization:'Bearer '+T,'Content-Type':'image/webp'},body:bl});if(!r.ok)throw new Error('رفع الصورة فشل');return B+'/storage/v1/object/public/img/'+nm}
async function onFiles(fl){const fs=[...fl].slice(0,10);if(!fs.length)return;say('⏳ برفع '+fs.length+' صورة...');let ok=0;for(const f of fs){try{const u=await upl(f);ctx.att.push(u);ok++;add('me','<img class="at" src="'+esc(u)+'">')}catch(e){say('⚠️ صورة ما اترفعتش: '+esc(e.message))}}if(ok){say('تمام استلمت '+ok+' صورة ✅ (دلوقتي معايا '+ctx.att.length+'). قولي تعمل بيهم إيه: منتج جديد، صور لمنتج، صورة قسم، بانر، أو لوجو.');if(ctx.flow&&ctx.flow.type==='prod')await flowStep('','')}}
/* ---------- add product flow ---------- */
function parseProd(o,n,d){
  const nm=quoted(o)||(()=>{const m=o.match(/(?:اسمه|اسمها|باسم|اسم)\s+(.+?)(?=\s+(?:سعر|بسعر|وسعر|والسعر|خصم|قسم|مخزون|كميه|كمية|مقاس|الوان|لون|تفاصيل|وصف|شحن)|$)/);return m?m[1].trim():null})();
  if(nm)d.n=nm;
  let m=n.match(/(?:سعر(?:ه|ها)?(?!\s*(?:الخصم|بعد))|بسعر|والسعر)\s*(\d+(?:\.\d+)?)/);if(m)d.p=+m[1];
  m=n.match(/(?:سعر\s*(?:ال)?خصم|بعد\s*(?:ال)?خصم|سعر\s*العرض|وبعد الخصم)\s*(\d+(?:\.\d+)?)/);if(m)d.s=+m[1];
  else{m=n.match(/خصم\s*(\d+(?:\.\d+)?)\s*(%|في المايه|في الميه|بالمايه|بالميه)/);if(m&&d.p)d.s=Math.round(d.p*(1-m[1]/100))}
  m=n.match(/(?:مخزون(?:ه|ها)?|كميه(?:ه|ها)?|stock|عدد)\s*(\d+)/)||n.match(/(\d+)\s*(?:قطعه|قطع|حته|حتة)/);if(m)d.stock=+m[1];
  if(/مخزون.*(غير محدود|مفتوح|بلا حدود)|من غير مخزون|مش مهم المخزون/.test(n))d.stock=null;
  const c=catFromText(n);if(c)d.c=c;
  if(/شحن\s*مجاني|مجانا?ي الشحن/.test(n))d.free=true;
  m=o.match(/(?:تفاصيل|وصف(?:ه)?)\s*[:\-]?\s*(.+)$/);if(m)d.d=m[1].trim();
  const ov=o.match(/(مقاسات?|الوان|لون)\s*[:\-]?\s*(.+?)(?=\s+(?:سعر|مخزون|قسم|خصم|تفاصيل|وصف|شحن)|$)/);
  if(ov){const nmz=/^مقاس/.test(nz(ov[1]))?'المقاس':'اللون';const vs=(/[,]/.test(ov[2])?ov[2].split(','):ov[2].split(/\s+و?\s*/)).map(s=>s.replace(/^و(?=\S{3,})/,'').trim()).filter(Boolean);if(vs.length){d.o=(d.o||[]).filter(x=>x.name!==nmz);d.o.push({name:nmz,values:vs,imgs:vs.map(()=>'')})}}
  const u=o.match(/https?:\/\/\S+/g);if(u){d.img=(d.img||[]).concat(u)}
}
function startProd(o,n){ctx.flow={type:'prod',d:{img:[],o:[],free:false}};parseProd(o,n,ctx.flow.d);return flowStep('',n,true)}
async function flowStep(o,n,first){const f=ctx.flow;if(!f)return false;
  if(f.type==='prod'){const d=f.d;
    if(!first&&o){if(/^(الغاء|لغي|لا خلاص|سيب|مش عايز|وقف)/.test(n)){ctx.flow=null;say('تمام، ما أضفتش حاجة.');return true}
      const before=JSON.stringify(d);parseProd(o,n,d);
      if(JSON.stringify(d)===before){if(f.ask==='n')d.n=o.trim();else if(f.ask==='p'&&num(n))d.p=num(n);else if(f.ask==='c'){const c=matchCat(n);if(c)d.c=c}else if(f.ask==='stock'){if(/غير محدود|مفتوح|لا|مفيش/.test(n))d.stock=null;else if(num(n)!=null)d.stock=num(n)}else if(f.ask==='opt'){if(/كفايه|خلاص|لا|مفيش|كمل|تمام/.test(n))f.optDone=true}}
    }
    if(ctx.att.length){d.img=(d.img||[]).concat(ctx.att);ctx.att=[]}
    if(!d.n){f.ask='n';say('اسم المنتج إيه؟');return true}
    if(!d.p){f.ask='p';say('سعر <b>'+esc(d.n)+'</b> كام (بالجنيه)؟');return true}
    if(!d.c){f.ask='c';say('يتحط في أنهي قسم؟');btns(cats().map(c=>[c[1],()=>{d.c=c[0];flowStep('x','')}]));return true}
    if(!d.img.length){f.ask='img';say('ابعت صور المنتج بزر 📎 (ممكن كذا صورة)، أو الصق روابط الصور.');return true}
    if(d.stock===undefined&&f.ask!=='stockDone'){f.ask='stock';say('كمية المخزون كام؟ (اكتب رقم، أو "غير محدود")');return true}
    if(!f.optDone){f.ask='opt';say('تحب تضيف حاجة تانية؟ مقاسات، ألوان، وصف، سعر بعد الخصم، شحن مجاني. اكتبها زي: <i>مقاسات 40 41 42</i> أو قول "كفاية".');btns([['كفاية، اعرض الملخص',()=>{f.optDone=true;flowStep('x','')}]]);return true}
    ctx.flow=null;
    const row={data:{id:crypto.randomUUID(),n:d.n,p:d.p,s:d.s||0,img:d.img,c:d.c,o:d.o||[],free:!!d.free,q:100,d:d.d||'',out:d.stock===0},active:true,stock:d.stock==null?null:d.stock,sort:0};
    say('هضيف المنتج ده:<br><img class="at" src="'+esc(d.img[0])+'"><br>'+sumP(row)+(d.o&&d.o.length?'<br>'+d.o.map(x=>esc(x.name)+': '+esc(x.values.join('، '))).join('<br>'):'')+(d.d?'<br><small>'+esc(d.d)+'</small>':'')+(d.free?'<br>🚚 شحن مجاني':''));
    ask('أضيفه دلوقتي؟',async()=>{await exec('إضافة منتج: '+d.n,[{m:'POST',p:'/rest/v1/products',b:{id:row.data.id,data:row.data,active:true,sort:0,stock:row.stock}}],[{m:'DELETE',p:'/rest/v1/products?id=eq.'+row.data.id}]);ctx.last=row.data.id;say('✅ تمت الإضافة وظاهر في المتجر دلوقتي.')},'✅ أيوه أضفه');return true}
  return false}
/* ---------- handlers ---------- */
const has=(n,re)=>re.test(n);
const H=[];
H.push(async(o,n)=>{if(!has(n,/^(مساعده|ساعدني|help|ايه اللي تقدر|تقدر تعمل ايه|اوامر|ازاي استخدمك|بتعمل ايه)|تقدر تعمل ايه|اعمل ايه معاك/))return false;
 say('أنا مساعد لافكسا. قولي اللي عايزه بكلامك العادي، وأنا بنفذ ويسألني لو ناقص حاجة. أمثلة:<ul><li>ضيف منتج</li><li>سعر برادو بقى 650</li><li>خصم 20% على قسم الأحذية لمدة 3 أيام</li><li>مخزون DID03 بقى 40 / زوّد مخزون برادو 10</li><li>اخفي المنتج X / اظهره / امسح X</li><li>ضيف قسم "العطور" (وابعت صورته)</li><li>انقل المنتجات اللي فيها "كوتشي" لقسم الأحذية</li><li>اعمل كوبون RAMADAN خصم 10% أقل طلب 300</li><li>طلب 1007 اتشحن / الغي طلب 1008 / الطلبات الجديدة</li><li>كام طلب النهارده؟ / مبيعات الأسبوع / مخزون قليل</li><li>نسبة عمولة المسوقين 12% / ادفع للمسوق سارة</li><li>غيّر لون المتجر لأزرق / غيّر شريط الإعلانات: شحن مجاني | دفع عند الاستلام</li><li>غيّر عنوان الصفحة الرئيسية / حط بانر / غيّر اللوجو (ابعت الصورة بـ 📎)</li><li>ضيف صفحة "سياسة الاسترجاع": ...</li><li>تراجع (يرجّع آخر حاجة اتعملت)</li></ul>أي حاجة مش قادر أعملها هقولك وتبعتلنا رسالة.')});
/* ---------- Safka supplier ---------- */
const rpc=(f,b)=>api('/rest/v1/rpc/'+f,{method:'POST',body:JSON.stringify(b||{})});
function sfShow(res,q){const it=(res&&res.items)||[];if(!it.length){say('مالقيتش منتجات في صفقة'+(q?' باسم "'+esc(q)+'"':'')+'. جرّب كلمة تانية.');return}
 say('لقيت '+(res.total||it.length)+' منتج في صفقة'+(q?' عن "'+esc(q)+'"':'')+' (بعرض أول '+it.length+'):');
 it.forEach(x=>{const m=String(x.note||'').match(/المقترح\s*(\d+)/);const sug=m?+m[1]:null;
  const d=add('bot','<div style="display:flex;gap:10px;align-items:center">'+(x.image?'<img src="'+esc(x.image)+'" style="width:64px;height:64px;object-fit:cover;border-radius:10px">':'')+'<div><b>'+esc(x.name)+'</b><br>سعر صفقة: '+money(x.cost)+' · مخزون: '+x.stock+(x.active?'':' · <span style="color:#b00">موقوف</span>')+(sug?'<br><small>سعر البيع المقترح عندهم: '+money(sug)+'</small>':'')+(x.imported?'<br><small>✅ مستورد قبل كده</small>':'')+'</div></div>');
  if(!x.imported&&x.active&&x.stock>0){const b=document.createElement('button');b.className='ab';b.textContent='➕ استورد';b.onclick=()=>{ctx.sf={id:x.id,name:x.name,cost:x.cost,sug};say('تمام: <b>'+esc(x.name)+'</b>. اكتب <b>هامش ربحك بالجنيه</b> (يتضاف على سعر صفقة '+money(x.cost)+')'+(sug?' أو قول "المقترح" وأحط '+money(sug)+' زي ما صفقة موصية.':'.'))};d.appendChild(b)}})}
async function sfCat(cat){const s=ctx.sf;ctx.sf=null;const r=await rpc('safka_import',{p_id:s.id,p_margin:s.margin,p_cat:cat});
 if(r&&r.err){say(r.err==='already'?'المنتج ده مستورد قبل كده.':'⚠️ صفقة مردتش ('+esc(r.err)+'). جرّب بعد شوية.');return false}
 const u=getU();u.push({label:'استيراد '+s.name,inv:[{m:'DELETE',p:'/rest/v1/products?id=eq.'+r.id}],at:Date.now()});putU(u);await refresh();
 say('✅ اتضاف في المتجر: <b>'+esc(r.name)+'</b><br>سعر البيع عندك: <b>'+money(r.price)+'</b> · المخزون: '+r.stock+' (بيتحدّث تلقائي من صفقة كل 20 دقيقة، ولو خلص أو اتوقف عندهم بيتخفي لوحده).<br><small>تقدر تقولي "تراجع" لو عايز تشيله.</small>');return true}
H.unshift(async(o,n)=>{if(!ctx.sf||ctx.sf.margin!=null)return false;
 let m=null;if(/^(المقترح|مقترح|زي المقترح|زيهم)/.test(n)&&ctx.sf.sug)m=ctx.sf.sug-ctx.sf.cost;else{const x=n.match(/^\D{0,12}(\d+(?:\.\d+)?)\D{0,12}$/);if(x)m=+x[1]}
 if(m==null||!(m>=0)){if(/^(الغ|لا|خلاص|سيب)/.test(n)){ctx.sf=null;say('تمام، ملغي.');return}return false}
 ctx.sf.margin=m;say('هامش '+money(m)+' → سعر البيع <b>'+money(ctx.sf.cost+m)+'</b>. يتحط في أنهي قسم؟');btns(cats().map(c=>[c[1],()=>run(()=>sfCat(c[0]))]))});
H.unshift(async(o,n)=>{if(!has(n,/(صفق[هة]|safka|سافكا)/))return false;
 if(has(n,/(حدث|زامن|مزامن|تحديث|حدّث|شيك|راجع).*(مخزون|منتجات|صفق|كل)|مزامنه/)){say('⏳ بحدّث المخزون من صفقة...');const r=await rpc('safka_sync');await refresh();say('تمام ✅ راجعت '+(r.checked||0)+' منتج مستورد: اتغيّر '+(r.changed||0)+'، واتخفى/وقف '+(r.hidden||0)+'.<br><small>التحديث بيحصل لوحده كل 20 دقيقة.</small>');return}
 const m=o.match(/(?:صفق[ةه]|safka|سافكا)\s*(.*)$/i);let q=((m&&m[1])||'').replace(/(?:^|\s)(عن|على|اسمه|اسمها|بتاع|بتاعه|منتج|منتجات|دور|ابحث|وريني|اعرض|استورد|هات|جيب|فيها|عندهم)(?=\s|$)/g,' ').replace(/\s+/g,' ').trim();
 if(!q){const pre=o.replace(/(?:صفق[ةه]|safka|سافكا).*$/i,'');const q2=pre.replace(/(استورد|ضيف|اضف|هات|جيب|دور|ابحث|وريني|اعرض|منتجات|منتج|من|عن|على|في|لي|ل)/g,' ').replace(/\s+/g,' ').trim();if(q2.length>1)q=q2}
 say('⏳ بدوّر في صفقة'+(q?' عن "'+esc(q)+'"':'')+'...');const r=await rpc('safka_search',{p_q:q,p_page:1});if(r&&r.err){say('⚠️ مقدرتش أوصل لصفقة دلوقتي ('+esc(r.err)+'). جرّب بعد شوية، ولو استمر ابعتلنا.');return}sfShow(r,q)});
/* ---------- Safka trending suggestions (monthly job + on demand) ---------- */
const SGNOTE='<small>ملحوظة: "تريند" هنا معناها ترشيح مني، مش أرقام مبيعات (صفقة مبتنشرش مبيعات). بختار المنتجات الجديدة اللي مخزونها كبير وعمولتها عالية ومش مستوردة عندك.</small>';
const sgWhy=x=>'جديد من '+(x.age_days<=1?'النهاردة':x.age_days+' يوم')+' · مخزون '+x.stock+' · عمولة صفقة '+money(x.margin);
const SGK=[['care',/(مسام|بشره|شعر|كريم|عطر|مكياج|ازاله|تجميل|حلاقه|ماكينه|لحيه|اظافر|تنظيف الوجه|عنايه)/],['med',/(مساج|مدلك|ضغط|علاج|عضلات|رياض|ظهر|رقبه|تقويم|مفاصل|لياقه|دمبل)/],['kids',/(طفل|اطفال|لعبه|العاب|رضيع|مدرسه)/],['cars',/(سياره|سيارات|عربيه|للسياره|تابلوه|كفر)/],['shoes',/(حذاء|جزمه|كوتشي|شبشب|صندل)/],['acc',/(كشاف|شاحن|سماع|كابل|اضاءه|طاقه|ساعه|موبايل|بلوتوث|ليد|كاميرا|باور|الكترون|سلكي|لاسلكي|ميكروفون)/],['home',/(تنظيم|منظم|مطبخ|بهارات|توابل|حله|اواني|كهرب|مكنسه|غسيل|حمام|تخزين|رف|شماعه)/]];
const sgCat=n=>{const m=matchCat(n);if(m)return m;for(const [k,re] of SGK)if(re.test(n)&&cats().some(c=>c[0]===k))return k;return null};
function sgCard(){const s=ctx.sg;if(!s)return;const x=s.x;if(s.cat===undefined)s.cat=sgCat(nz(x.name));
 add('bot','<div style="display:flex;gap:10px;align-items:center">'+(x.image?'<img src="'+esc(x.image)+'" style="width:84px;height:84px;object-fit:cover;border-radius:10px">':'')+'<div><b>🔥 '+esc(x.name)+'</b><br>سعر صفقة: '+money(x.cost)+' · مخزون: '+x.stock+'<br>هامشك: <b>'+money(s.margin)+'</b> ← سعر البيع: <b>'+money(x.cost+s.margin)+'</b>'+(x.sug?'<br><small>سعر البيع المقترح من صفقة: '+money(x.sug)+'</small>':'')+'<br>القسم المقترح: <b>'+esc(s.cat?catName(s.cat):'مش متأكد، هتختاره')+'</b><br><small>'+sgWhy(x)+'</small></div></div><div style="margin-top:6px">أضيفه؟ اضغط أو اكتب <b>موافق</b> / <b>لا</b></div>');
 btns([[s.cat?'✅ أضفه في '+catName(s.cat):'✅ أضفه (اختار القسم)',()=>run(sgAdd)],['✏️ غيّر الهامش',()=>{s.askMargin=true;say('اكتب الهامش الجديد بالجنيه (الحالي '+money(s.margin)+').')}],['📂 قسم تاني',()=>btns(cats().map(c=>[c[1],()=>{s.cat=c[0];sgCard()}]))],['⏭️ تخطي',()=>run(sgSkip)]])}
function sgNext(){ctx.sg=null;const x=(ctx.sgq||[]).shift();if(!x){say('خلصت الاقتراحات ✅. قولي <b>"اقترح منتج تريند"</b> في أي وقت وأجيبلك غيرهم.');return}ctx.sg={x,margin:x.margin,cat:undefined};sgCard()}
function sgStart(list,intro){ctx.sgq=list.slice(0,5);say(intro+'<br>'+SGNOTE);sgNext()}
async function sgAdd(){const s=ctx.sg;if(!s)return;if(!s.cat){say('يتحط في أنهي قسم؟');btns(cats().map(c=>[c[1],()=>{s.cat=c[0];run(sgAdd)}]));return}
 ctx.sf={id:s.x.id,name:s.x.name,cost:s.x.cost,margin:s.margin};const ok=await sfCat(s.cat);if(ok){await rpc('safka_sugg_mark',{p_id:s.x.id,p_status:'added'});sgNext()}}
async function sgSkip(){const s=ctx.sg;if(!s)return;await rpc('safka_sugg_mark',{p_id:s.x.id,p_status:'skipped'});say('تمام، اتخطّى.');sgNext()}
async function sgPend(auto){const l=await rpc('safka_sugg_list');if(!Array.isArray(l)||!l.length)return 0;if(auto&&!ctx.sg)sgStart(l,'🔥 عندي <b>'+l.length+'</b> اقتراح منتج جديد من صفقة ليك:');return l.length}
async function sgBadge(){const n=await sgPend(false);const t=document.querySelector('.tab[data-t=x]');if(t&&n)t.textContent='🤖 المساعد 🔥'+n}
/* ---------- Daily featured digital proposal ---------- */
async function ppPend(){try{const l=await api('/rest/v1/proposals?status=eq.pending&order=created_at.desc&limit=1');return l&&l[0]||null}catch(e){return null}}
const PPK=Object.fromEntries((window.DSEC||[]).map(s=>[s.k,s.n]));
function ppCard(p){
 const disc=p.market_min?Math.max(0,Math.round((1-p.price/p.market_min)*100)):null;
 const src=(p.sources||[]).map(s=>'\u2022 <a href="'+esc(s.url||'')+'" target="_blank" rel="noopener" style="color:#1d4ed8">'+esc(s.title||s.url||'')+'</a>'+(s.price?' \u2014 '+money(s.price):'')).join('<br>');
 add('bot','<b>\u{1F31F} منتج اليوم الرقمي</b><div style="display:flex;gap:10px;align-items:center;margin-top:8px">'+(p.preview&&p.preview[0]?'<img src="'+esc(p.preview[0])+'" style="width:120px;height:120px;object-fit:cover;border-radius:12px">':'')+'<div><b>'+esc(p.name)+'</b><br><small>'+esc(p.description||'')+'</small></div></div>'
 +'<div style="margin-top:8px;background:#fff;border-radius:10px;padding:8px 10px">سعرنا: <b style="color:#e20f27">'+money(p.price)+'</b>'+(p.market_min?(' \u00B7 السوق بره: '+money(p.market_min)+(p.market_max&&+p.market_max>+p.market_min?' - '+money(p.market_max):'')):'')+(disc?(' \u00B7 <b style="color:#1a7f37">أرخص بحوالي '+disc+'%</b>'):'')+(p.market_note?'<br><small>'+esc(p.market_note)+'</small>':'')+(src?'<br><small>المصادر (أسعار حقيقية من بره):<br>'+src+'</small>':'')+'</div>'
 +'<div style="margin-top:6px"><small>لو وافقت هيتحط لوحده في قسم: <b>'+esc(PPK[p.kind]||'رقميات أخرى')+'</b></small><br>ينزل المتجر ويتباع على طول؟ <b>مش هيظهر غير لو وافقت.</b></div>');
 btns([['\u2705 موافق - انشره',()=>run(()=>ppAccept(p))],['\u274C ارفضه',()=>run(()=>ppReject(p))]])}
async function ppAccept(p){
 const d=JSON.parse(JSON.stringify(p.product_data||{}));const id=d.id||crypto.randomUUID();d.id=id;d.c=(PPK[p.kind]?p.kind:(PPK[d.c]?d.c:'dother'));
 await api('/rest/v1/products',{method:'POST',headers:UP,body:JSON.stringify({id,data:d,active:true,sort:0,stock:9999,updated_at:new Date().toISOString()})});
 await api('/rest/v1/proposals?id=eq.'+p.id,{method:'PATCH',body:JSON.stringify({status:'published',product_id:id})});
 await refresh();say('\u2705 اتنشر! <b>'+esc(p.name)+'</b> بقى ظاهر في المتجر في قسم <b>'+esc(PPK[d.c]||'')+'</b> بسعر '+money(p.price)+'. أول ما حد يشتري ويحوّل، التأكيد والتحميل بيحصلوا لوحدهم.')}
async function ppReject(p){await api('/rest/v1/proposals?id=eq.'+p.id,{method:'PATCH',body:JSON.stringify({status:'rejected'})});say('تمام، اترفض \u274C ومش هيظهر في المتجر خالص.')}
async function ppShow(auto){const p=await ppPend();if(!p){if(!auto)say('مفيش منتج رقمي مقترح جديد لسه. أول ما يوصل اقتراح جديد هتلاقيه هنا.');return 0}if(auto)say('\u{1F31F} عندك <b>منتج رقمي مقترح</b> جديد مستني رأيك:');ppCard(p);return 1}
async function ppBadge(){const p=await ppPend();const t=document.querySelector('.tab[data-t=x]');if(t&&p&&!/\u{1F31F}/u.test(t.textContent))t.textContent+=' \u{1F31F}'}
/* ---------- Auto-published daily product note (remove / keep) ---------- */
async function ppLastPub(){try{const l=await api('/rest/v1/proposals?status=eq.published&order=created_at.desc&limit=1');return l&&l[0]||null}catch(e){return null}}
async function ppAutoNote(force){const p=await ppLastPub();if(!p||!p.product_id)return 0;
 let seen='';try{seen=localStorage.getItem('pp_seen')||''}catch(e){}
 if(!force&&seen===String(p.id))return 0;
 const d=p.product_data||{};const sec=PPK[d.c]||PPK[p.kind]||'رقميات أخرى';
 const live=await api('/rest/v1/products?select=id&id=eq.'+encodeURIComponent(p.product_id));if(!live||!live.length)return 0;
 try{localStorage.setItem('pp_seen',String(p.id))}catch(e){}
 ctx.ppLast=p;
 add('bot','<b>\u{1F4E2} منتج اليوم اتنشر لوحده في المتجر</b><div style="display:flex;gap:10px;align-items:center;margin-top:8px">'+(p.preview&&p.preview[0]?'<img src="'+esc(p.preview[0])+'" style="width:120px;height:120px;object-fit:cover;border-radius:12px">':'')+'<div><b>'+esc(p.name)+'</b><br><small>'+esc(p.description||'')+'</small></div></div>'
 +'<div style="margin-top:8px;background:#fff;border-radius:10px;padding:8px 10px">القسم: <b>'+esc(sec)+'</b><br>سعرنا: <b style="color:#e20f27">'+money(p.price)+'</b>'+(d.p?(' \u00B7 السعر بره: <s>'+money(d.p)+'</s>'):'')+(p.market_note?'<br><small>'+esc(p.market_note)+'</small>':'')+'</div>'
 +'<div style="margin-top:6px"><small>لو عايزه يتشال قولي <b>"شيله"</b> أو دوس الزر. لو سكت أو قلت <b>"سيبه"</b> بيفضل في المتجر.</small></div>');
 btns([['\u{1F5D1} شيله من المتجر',()=>run(()=>ppRemove(p))],['\u{1F44D} سيبه',()=>run(()=>ppKeep(p))]]);return 1}
async function ppRemove(p){p=p||ctx.ppLast;if(!p||!p.product_id){say('مفيش منتج منشور تلقائي أشيله دلوقتي.');return}
 await api('/rest/v1/products?id=eq.'+encodeURIComponent(p.product_id),{method:'DELETE'});
 await api('/rest/v1/proposals?id=eq.'+p.id,{method:'PATCH',body:JSON.stringify({status:'removed'})});
 ctx.ppLast=null;await refresh();say('\u{1F5D1} تمام، شيلت <b>'+esc(p.name)+'</b> من المتجر. مش هيظهر للزباين تاني.')}
async function ppKeep(p){ctx.ppLast=null;say('\u{1F44D} تمام، <b>'+esc((p||{}).name||'المنتج')+'</b> هيفضل في المتجر زي ما هو.')}
H.unshift(async(o,n)=>{if(!ctx.ppLast)return false;
 if(/^(ل?شيل|ل?امسح|ل?احذف|ازل|ازله|الغ|الغي|remove|delete)/.test(n)||/(شيل|امسح|احذف|ازل|الغ)(ه|ها|ي)?\s*(من المتجر|ده|دا|دي|المنتج)?$/.test(n)&&n.length<30){await ppRemove(ctx.ppLast);return}
 if(/(سيب|سيبه|خليه|خليها|ابقيه|ابقي|تمام|ماشي|keep)/.test(n)&&n.length<30){await ppKeep(ctx.ppLast);return}
 return false});
H.unshift(async(o,n)=>{if(!/(اخر منتج اتنشر|منتج اتنشر لوحده|المنتج المنشور)/.test(n))return false;if(!await ppAutoNote(true))say('مفيش منتج منشور تلقائي لسه.')});
H.unshift(async(o,n)=>{if(!/(منتج اليوم|اقتراح اليوم|المنتج المقترح|اقتراح رقمي|منتج رقمي مقترح)/.test(n))return false;await ppShow(false)});
H.unshift(async(o,n)=>{if(ctx.sg){const s=ctx.sg;
  if(s.askMargin){const x=n.match(/^\D{0,12}(\d+(?:\.\d+)?)\D{0,12}$/);if(x){s.margin=+x[1];s.askMargin=false;sgCard();return}if(/^(لا|الغ|خلاص)/.test(n)){s.askMargin=false;sgCard();return}return false}
  if(/^(موافق|موافقه|ايوه|ايوا|اه|اها|اضفه|اضفها|ضيفه|ضيفها|ضيف|اضف|تمام|اوكي|اوك|ok|yes|y|يلا)(\s|$)/.test(n)){await sgAdd();return}
  if(/^(لا|لأ|لا شكرا|تخطي|تخطى|skip|بلاش|سيبه|سيبها|التالي|الي بعده|no)(\s|$)/.test(n)){await sgSkip();return}}
 return false});
H.unshift(async(o,n)=>{const trend=/(اقترح|رشح|ترشيح|تريند|ترند|احسن|افضل|مميز|رايج|مقترح|الجديد|بتبيع|نصحني|انصحني)/;const sf=/(صفق|سافكا|safka)/;
 if(!((sf.test(n)&&trend.test(n))||(/(اقترح|رشح|ترشيح|تريند|ترند)/.test(n)&&/(منتج|بضاع|صفق|تريند|ترند|حاج)/.test(n))))return false;
 if(/(سعر|خصم|قسم|اسم|وصف|مخزون|صوره|لون)/.test(n)&&!sf.test(n))return false;
 const rest=n.replace(/(اقترح|رشح|ترشيح|تريند|ترند|احسن|افضل|مميز|رايج|مقترح|الجديد|بتبيع|نصحني|انصحني|لي|لى|ليا|عليا|منتجات|منتج|بضاعه|حاجات|حاجه|ايه|اي|في|من|صفقه|سافكا|safka|هات|وريني|عايز|عاوز|ممكن|يا|محمد|شهر|الشهر|ده|دي|اللي|الي)/g,' ').replace(/[^\u0600-\u06FFa-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 if(rest.length>2)return false;
 say('⏳ بدوّر في صفقة على أحسن المنتجات... ممكن ياخد نص دقيقة.');
 const r=await rpc('safka_suggest',{p_n:3});if(r&&r.err){say('⚠️ مقدرتش أوصل لصفقة دلوقتي. جرّب بعد شوية.');return}
 const l=await rpc('safka_sugg_list');if(!Array.isArray(l)||!l.length){say('مالقيتش منتجات جديدة تنفع دلوقتي (كلهم إما مستوردين أو اتقترحوا قبل كده أو مخزونهم قليل).');return}
 sgStart(l,'لقيتلك <b>'+l.length+'</b> منتج من أحسن اللي في صفقة:')});
/* ---------- Supplier order forwarding (generic layer; Safka adapter) ---------- */
const SUPST={ready:'جاهز (مش مبعوت)',sent:'اتبعت ✅',blocked:'متوقف ⚠️',skipped:'مش هيتبعت (فيه منتجات من برا الموردين)',failed:'فشل ❌',unknown:'مش متأكد ⚠️ (راجع داشبورد المورد قبل إعادة الإرسال)',draft:'مسودة'};
const SUPERR=k=>{k=String(k||'');if(/^gov_unserved/.test(k))return 'المحافظة غير مخدومة عند المورد';if(/^option_unclear/.test(k))return 'مش عارف أحدد النوع المطلوب، ابعته يدوي';if(k==='loss')return 'الطلب هيطلع بخسارة (السعر أقل من التكلفة + الشحن)';if(k==='mixed_order')return 'الطلب فيه منتجات من برا المورد';if(k==='not_enough_stock')return 'المخزون عند المورد مش كفاية';if(/^product_/.test(k))return 'المنتج متوقف أو مش موجود عند المورد';return k};
function supCalc(c){return c?'شحن المورد '+money(c.ship)+' · تكلفة '+money(c.cost)+' · إجمالي الطلب '+money(c.total)+' · <b>عمولتك '+money(c.commission)+'</b>'+(c.aff_comm?' (بعد عمولة المسوق '+money(c.profit_after_aff)+')':''):''}
H.unshift(async(o,n)=>{if(!/(صفق|سافكا|safka|مورد)/.test(n))return false;
 const mode=/(فعل|شغل|وقف|اقفل|الغ|ايقاف|اطفي)/.test(n)&&/(ارسال|ابعت|بعت|تحويل|الطلبات)/.test(n);
 if(mode){const off=/(وقف|اقفل|الغ|ايقاف|اطفي)/.test(n);const to=off?'off':(/(تلقائي|اوتوماتيك|اتوماتيك|لوحده)/.test(n)?'auto':'manual');
  const lab={off:'إيقاف إرسال الطلبات للمورد',manual:'إرسال الطلبات للمورد <b>بموافقتك على كل طلب</b>',auto:'إرسال الطلبات للمورد <b>تلقائي</b> (بعد 10 دقايق من وصول الطلب، ومن غير ما تضغط). ده بيبعت طلبات حقيقية وبيتحاسب عليها'};
  return ask('هتغيّر الإعداد إلى: '+lab[to]+'؟',async()=>{const r=await rpc('sup_set_mode',{p:to});say('✅ الوضع الحالي: <b>'+({off:'متوقف',manual:'يدوي',auto:'تلقائي'}[r.mode])+'</b>')},'✅ أيوه')}
 const m=n.match(/(?:طلب|اوردر)\D{0,6}(\d{1,7})/);
 if(m&&/(جهز|حضر|شوف|راجع|معاينه|تجربه)/.test(n)){const r=await rpc('sup_forward',{p_order:+m[1],p_send:false});
  if(r.none){say('الطلب ده مفيهوش منتجات من مورد.');return}
  if(r.err){say('⚠️ طلب '+m[1]+': '+esc(SUPERR(r.err)));return}
  say('✅ طلب '+m[1]+' جاهز للإرسال لصفقة (لسه ما اتبعتش).<br>'+supCalc(r.calc)+'<br><small>لو عايز تبعته قول "ابعت الطلب '+m[1]+' لصفقة".</small>');return}
 if(m&&/(ابعت|بعت|ارسل|حول|حوّل)/.test(n)){const id=+m[1];const p=await rpc('sup_forward',{p_order:id,p_send:false});
  if(p.none){say('الطلب ده مفيهوش منتجات من مورد.');return}
  if(p.already){say('الطلب '+id+' اتبعت قبل كده ('+esc(p.ext_serial||p.state)+'). مش هبعته تاني.');return}
  if(p.err){say('⚠️ طلب '+id+': '+esc(SUPERR(p.err)));return}
  return ask('أبعت طلب <b>'+id+'</b> لصفقة دلوقتي؟ ده <b>طلب حقيقي</b> هيتشحن للعميل.<br>'+supCalc(p.calc),async()=>{const r=await rpc('sup_forward',{p_order:id,p_send:true});
   if(r.err==='forwarding_off'){say('الإرسال متوقف. قول "فعّل إرسال الطلبات لصفقة" الأول.');return}
   if(r.err==='not_confirmed'){say('⛔ العميل لسه مأكدش الطلب من المتجر. الطلب مش هيتبعت لصفقة غير بعد ما العميل يأكد بنفسه.');return}
   if(r.state==='sent')say('✅ اتبعت لصفقة. رقم الطلب عندهم: <b>'+esc(r.ext_serial||'')+'</b>');else if(r.state==='unknown')say('⚠️ مش متأكد إن الطلب وصل. <b>متبعتوش تاني</b>، راجع داشبورد صفقة الأول.');else say('❌ صفقة رفضت الطلب ('+esc(r.err||'')+'). مفيش تغيير عندهم.')},'✅ ابعته')}
 if(/(حال|وضع|اخر|ايه|حاله)/.test(n)&&/(طلب|ارسال|مورد)/.test(n)){const r=await rpc('sup_status');
  say('وضع إرسال الطلبات للموردين: <b>'+({off:'متوقف',manual:'يدوي',auto:'تلقائي'}[r.mode]||r.mode)+'</b>'+(r.unconfirmed?' · ⏳ <b>'+r.unconfirmed+'</b> طلب مستني تأكيد العميل':'')+' · الموردين: '+(r.suppliers||[]).map(s=>esc(s.name)).join('، ')+(r.orders&&r.orders.length?'<br>'+r.orders.map(x=>'طلب '+x.order_id+' → '+(SUPST[x.state]||x.state)+(x.serial?' ('+esc(x.serial)+')':'')+(x.error?' · '+esc(SUPERR(x.error)):'')).join('<br>'):'<br>لسه مفيش طلبات اتجهزت.'));return}
 return false});
H.push(async(o,n)=>{if(!has(n,/^(تراجع|رجع اخر|ارجع في اخر|الغي اخر|undo)/))return false;await doUndo()});
H.push(async(o,n)=>{if(!has(n,/(ضيف|اضف|اضيف|اضافه|انشي|انشئ|اعمل|سجل|نزل|اضافة|عايز اضيف|عاوز اضيف|اضافة)\s*(لي|لى)?\s*(منتج|صنف|حاجه جديده)|منتج جديد/))return false;await startProd(o,n)});
/* stock reports */
H.push(async(o,n)=>{if(!has(n,/(مخزون|كميه|كميات|خلص|خلصت|نفد|نفدت).*(قليل|قليله|ناقص|قارب|اللي خلص|خلصت|نفدت|اعرض|ايه|تقرير)|(اعرض|وريني|ايه).*(مخزون|خلص|نفد)|المنتجات (اللي )?(خلصت|نفدت)|مخزون قليل/))return false;
  if(has(n,/(زود|نقص|بقي|خلي|حط|غير).*\d/)&&!has(n,/اعرض|وريني|قليل/))return false;
  const low=rows.filter(r=>r.stock!=null&&r.stock<=5).sort((a,b)=>a.stock-b.stock),un=rows.filter(r=>r.stock==null).length;
  say(low.length?'المنتجات اللي مخزونها 5 أو أقل ('+low.length+'):<br>'+low.slice(0,25).map(r=>'• '+esc(r.data.n)+': <b>'+r.stock+'</b>').join('<br>'):'مفيش منتجات مخزونها قليل.')+say('عندك '+un+' منتج من غير مخزون متسجّل (غير محدود). قولي مثلًا "كل المنتجات مخزونها 50" أو "مخزون برادو 40" وأفعّل العد الأوتوماتيك.')});
/* stock set / add */
H.push(async(o,n)=>{if(!has(n,/(مخزون|كميه|الكميه|stock)/)||!has(n,/\d|غير محدود/))return false;
  if(has(n,/كوبون|كود خصم|استخدام/))return false;
  const unl=has(n,/غير محدود|مفتوح|بلا حدود/);const v=unl?null:num(n.replace(/(\d)\s*%/g,''));if(!unl&&v==null)return false;
  const inc=has(n,/(زود|زوّد|زيد|ضيف|اضف|نزل|اضافه)/)&&!has(n,/بقي|يبقي|خلي|=/)&&!unl,dec=has(n,/(نقص|انقص|شيل|خصم من)/)&&!unl;
  const all=has(n,/(كل|جميع)\s*(ال)?منتجات|كله|الكل|المتجر/);const cat=!all?catFromText(n):null;
  const apply=(list,lab)=>{const sub=inc?'زيادة':dec?'نقص':'ضبط';ask(sub+' مخزون <b>'+list.length+'</b> منتج ('+lab+') '+(unl?'ليبقى غير محدود':(inc?'بمقدار ':dec?'بمقدار ':'ليبقى ')+v)+'؟',async()=>{await editProds('مخزون '+lab,list,c=>{c.stock=unl?null:(inc?(c.stock||0)+v:dec?Math.max(0,(c.stock||0)-v):v)});say('✅ تم.')})};
  if(all)return apply(rows,'كل المنتجات');
  if(cat)return apply(rows.filter(r=>r.data.c===cat),'قسم '+catName(cat));
  const q=quoted(o)||o;chooseProd(q,r=>{const lab=r.data.n;editProds('مخزون '+lab,[r],c=>{c.stock=unl?null:(inc?(c.stock||0)+v:dec?Math.max(0,(c.stock||0)-v):v)}).then(()=>say('✅ مخزون <b>'+esc(lab)+'</b> بقى: '+(unl?'غير محدود':(inc?(r.stock||0)+v:dec?Math.max(0,(r.stock||0)-v):v))))})});
/* coupons */
H.push(async(o,n)=>{if(!has(n,/كوبون|كوبونات|كود خصم|اكواد/))return false;
  if(has(n,/(اعرض|وريني|ايه|كل|قايمه|الكوبونات)/)&&!has(n,/(اعمل|ضيف|انشي|وقف|امسح|احذف)/)){const l=await api('/rest/v1/coupons?select=*&order=created_at.desc&limit=50');say(l.length?l.map(c=>'• <b>'+esc(c.code)+'</b>: '+(c.kind==='pct'?c.value+'%':money(c.value))+(c.min_total?' · أقل طلب '+money(c.min_total):'')+' · اتستخدم '+c.used+(c.max_uses?'/'+c.max_uses:'')+(c.active?'':' · موقوف')).join('<br>'):'مفيش كوبونات.');return}
  const cm=o.match(/(?:كوبون|كود)\s*(?:خصم)?\s*(?:اسمه|باسم|كود)?\s*[:\-]?\s*([A-Za-z0-9_\-]{3,20})/)||o.match(/\b([A-Z][A-Z0-9_\-]{2,19})\b/);
  if(has(n,/(وقف|عطل|اقفل)/)&&cm){const code=cm[1].toUpperCase();return ask('أوقف كوبون <b>'+esc(code)+'</b>؟',async()=>{await exec('إيقاف كوبون '+code,[{m:'PATCH',p:'/rest/v1/coupons?code=eq.'+encodeURIComponent(code),b:{active:false}}],[{m:'PATCH',p:'/rest/v1/coupons?code=eq.'+encodeURIComponent(code),b:{active:true}}]);say('✅ اتوقف.')})}
  if(has(n,/(امسح|احذف|شيل|الغي)/)&&cm){const code=cm[1].toUpperCase();return ask('أمسح كوبون <b>'+esc(code)+'</b> نهائيًا؟',async()=>{await api('/rest/v1/coupons?code=eq.'+encodeURIComponent(code),{method:'DELETE'});say('✅ اتمسح.')},'🗑 أيوه امسح')}
  if(!has(n,/(اعمل|ضيف|انشي|انشئ|سوي|جديد)/))return false;
  if(!cm){say('اكتب كود الكوبون (حروف إنجليزي أو أرقام، مثال: RAMADAN10) ونسبته، زي: <i>اعمل كوبون RAMADAN10 خصم 10% أقل طلب 300</i>');return}
  const code=cm[1].toUpperCase();let kind='pct',val=null;let m=n.match(/(\d+(?:\.\d+)?)\s*(%|في المايه|في الميه|بالمايه|بالميه)/);if(m)val=+m[1];else{m=n.match(/(\d+(?:\.\d+)?)\s*(جنيه|جنية|ج)/);if(m){kind='fixed';val=+m[1]}}
  if(!val){say('الخصم كام؟ اكتب نسبة (10%) أو مبلغ (50 جنيه).');return}
  if(kind==='pct'&&val>90){say('النسبة كبيرة أوي ('+val+'%). اكتب نسبة لحد 90%.');return}
  const mt=(n.match(/(?:اقل طلب|حد ادني|حد اقل|اقل مبلغ|لو الطلب)\s*(\d+)/)||[])[1],mu=(n.match(/(?:عدد(?: مرات)? الاستخدام|اول|لاول|يتستخدم)\s*(\d+)/)||n.match(/(\d+)\s*(?:مره|مرة|استخدام)/)||[])[1];
  let ex=null;const dm=n.match(/(?:لمده|لمدة|ينتهي بعد|بعد)\s*(\d+)\s*(يوم|ايام|اسبوع|اسابيع)/);if(dm)ex=new Date(Date.now()+(+dm[1])*(/اسب/.test(dm[2])?7:1)*864e5).toISOString();
  const b={code,kind,value:val,min_total:+mt||0,max_uses:+mu||null,expires_at:ex,active:true};
  ask('هعمل كوبون <b>'+esc(code)+'</b>: خصم '+(kind==='pct'?val+'%':money(val))+(b.min_total?' · أقل طلب '+money(b.min_total):'')+(b.max_uses?' · '+b.max_uses+' استخدام':'')+(ex?' · لحد '+new Date(ex).toLocaleDateString('ar-EG'):'')+'.',async()=>{await exec('كوبون '+code,[{m:'POST',p:'/rest/v1/coupons',b}],[{m:'DELETE',p:'/rest/v1/coupons?code=eq.'+encodeURIComponent(code)}]);say('✅ الكوبون شغال. العميل يكتب <b>'+esc(code)+'</b> في السلة.')},'✅ أنشئه')});
/* discounts / offers */
H.push(async(o,n)=>{if(!has(n,/(^|\s)(ال)?(خصم|تخفيض|عرض|عروض|اوكازيون|تنزيلات|sale)/)||has(n,/كوبون|كود/))return false;
  const rm=has(n,/(شيل|الغي|امسح|وقف|ازل|اشطب|رجع).*(خصم|عرض|تخفيض)/);
  let pct=null,amt=null,sp=null;let m=n.match(/(\d+(?:\.\d+)?)\s*(%|في المايه|في الميه|بالمايه|بالميه)/);if(m)pct=+m[1];
  else if((m=n.match(/(?:سعر\s*(?:ال)?(?:خصم|عرض)|بعد\s*(?:ال)?خصم)\s*(?:بقي|يبقي|ل)?\s*(\d+(?:\.\d+)?)/)))sp=+m[1];
  else if((m=n.match(/خصم\s*(\d+(?:\.\d+)?)\s*(?:جنيه|جنية|ج)/)))amt=+m[1];
  if(!rm&&pct==null&&sp==null&&amt==null){say('الخصم كام؟ اكتب نسبة (20%) أو مبلغ (50 جنيه)، وعلى إيه: منتج، قسم، أو كل المنتجات.');return}
  if(pct!=null&&(pct<=0||pct>90)){say('النسبة لازم تكون بين 1% و 90%.');return}
  let su=null;const dm=n.match(/(?:لمده|لمدة)\s*(\d+)\s*(ساعه|ساعات|يوم|ايام|اسبوع|اسابيع)/);if(dm){const k=/ساع/.test(dm[2])?36e5:/اسب/.test(dm[2])?6048e5:864e5;su=new Date(Date.now()+(+dm[1])*k).toISOString()}
  const dt=n.match(/لحد\s*(\d{4}-\d{2}-\d{2})/);if(dt)su=new Date(dt[1]+'T23:59:59').toISOString();
  const mut=c=>{if(rm){c.data.s=0;delete c.data.su;return}const p=c.data.p;let s=sp!=null?sp:amt!=null?p-amt:Math.round(p*(1-pct/100));if(s>=p||s<=0){return}c.data.s=Math.round(s);if(su)c.data.su=su;else delete c.data.su};
  const all=has(n,/(كل|جميع)\s*(ال)?(منتجات|حاجه)|المتجر كله|كله/),cat=!all?catFromText(n):null;
  const lab=(rm?'شيل خصم':'خصم '+(pct!=null?pct+'%':sp!=null?'سعر '+sp:amt+' ج'))+(su?' لحد '+new Date(su).toLocaleDateString('ar-EG'):'');
  const bulk=(list,w)=>{if(!list.length){say('مفيش منتجات في '+w);return}const smp=list.slice(0,3).map(r=>{const c={data:JSON.parse(JSON.stringify(r.data))};mut(c);return esc(r.data.n)+': '+(c.data.s?money(c.data.s)+' (بدل '+money(r.data.p)+')':money(r.data.p))}).join('<br>');ask(lab+' على <b>'+list.length+'</b> منتج ('+w+')<br><small>'+smp+'</small>',async()=>{await editProds(lab+' - '+w,list,mut);say('✅ تم. '+(su?'العرض هينتهي لوحده في الميعاد ده في المتجر.':'')) })};
  if(all)return bulk(rows,'كل المنتجات');if(cat)return bulk(rows.filter(r=>r.data.c===cat),'قسم '+catName(cat));
  const q=quoted(o)||o;chooseProd(q,r=>{const c={data:JSON.parse(JSON.stringify(r.data))};mut(c);if(!rm&&!c.data.s){say('السعر بعد الخصم لازم يكون أقل من السعر الأصلي ('+money(r.data.p)+').');return}editProds(lab+' - '+r.data.n,[r],mut).then(()=>say('✅ <b>'+esc(r.data.n)+'</b>: '+(rm?'اتشال الخصم، السعر '+money(r.data.p):'السعر بعد الخصم '+money(c.data.s)+' (بدل '+money(r.data.p)+')'+(su?' لحد '+new Date(su).toLocaleDateString('ar-EG'):''))))})});
/* visibility, sold out, delete */
H.push(async(o,n)=>{
  const del=has(n,/(امسح|احذف|مسح|حذف|ازل|شيل)\s*(ال)?(منتج)?/)&&!has(n,/خصم|عرض|كوبون|قسم|بانر|لوجو|صفحه|شريط|مسوق|طلب|مقاس|لون|صوره|صور/);
  const hide=has(n,/(اخفي|اخفيه|خبي|اخفاء|مخفي|وقف عرض|وقف ظهور|شيله من المتجر)/),show=has(n,/(اظهر|اظهره|ظهر|ظهرلي|فعل المنتج|رجعه المتجر|رجع.*للمتجر)/),sold=has(n,/(خلص|نفد|نفدت|خلصت|مش متاح)/)&&!has(n,/اعرض|وريني/),back=has(n,/(رجع|فعل|متاح|اتوفر|توفر)/)&&has(n,/(متاح|اتوفر|توفر|نفدت)/);
  if(!(del||hide||show||sold))return false;
  if(has(n,/قسم|كوبون|مسوق|طلب|صفحه|بانر|لوجو|شريط/))return false;
  const all=has(n,/(كل|جميع)\s*(ال)?منتجات|المنتجات اللي (خلصت|نفدت|مخزونها 0)/);
  if(all&&hide&&has(n,/خلصت|نفدت|مخزونها 0/)){const l=rows.filter(r=>r.data.out||r.stock===0);return l.length?ask('أخفي <b>'+l.length+'</b> منتج نفدت كميتها؟',async()=>{await editProds('إخفاء المنتجات الخالصة',l,c=>{c.active=false});say('✅ اتخفوا.')}):say('مفيش منتجات خلصت.')}
  const q=quoted(o)||o;
  chooseProd(q,r=>{
    if(del)return ask('⚠️ أمسح <b>'+esc(r.data.n)+'</b> نهائيًا من المتجر؟ (تقدر تتراجع بعدها بكلمة "تراجع")',async()=>{await exec('مسح '+r.data.n,[{m:'DELETE',p:'/rest/v1/products?id=eq.'+encodeURIComponent(r.id)}],[restoreReq(r)]);say('✅ اتمسح.')},'🗑 أيوه امسح');
    if(sold&&!back)return editProds('نفد '+r.data.n,[r],c=>{c.stock=0}).then(()=>say('✅ <b>'+esc(r.data.n)+'</b> بقى "نفدت الكمية" (المخزون 0).'));
    if(hide)return editProds('إخفاء '+r.data.n,[r],c=>{c.active=false}).then(()=>say('✅ <b>'+esc(r.data.n)+'</b> اتخفى من المتجر.'));
    if(show)return editProds('إظهار '+r.data.n,[r],c=>{c.active=true}).then(()=>say('✅ <b>'+esc(r.data.n)+'</b> ظاهر في المتجر.'))})});
/* price / name / category / description / options / images / shipping for one product */
H.push(async(o,n)=>{
  if(has(n,/كوبون|مسوق|طلب |طلب$|عمولة|عموله/))return false;
  const isPrice=has(n,/(^|\s)(سعر|السعر|بسعر)/)&&num(n)!=null&&!has(n,/خصم|عرض/);
  const isName=has(n,/(غير|عدل|بدل)\s*(ال)?اسم/);
  const isCat=has(n,/(انقل|حول|غير|حط|خلي|ضيف|حطه|ضعه).*(لقسم|في قسم|ف قسم|الي قسم|الى قسم|للقسم|قسمه|لفئه)/)&&!has(n,/(غير|عدل)\s*(ال)?اسم القسم|صوره القسم|صورة القسم/);
  const isDesc=has(n,/(وصف|تفاصيل)/)&&has(n,/(غير|عدل|ضيف|اكتب|حط)/)&&!has(n,/صفحه/);
  const isOpt=has(n,/(مقاس|مقاسات|لون|الوان)/)&&!has(n,/المتجر|الموقع|الاساسي|الاساسيه/)&&has(n,/(ضيف|اضف|زود|شيل|امسح|احذف|غير|حط|خلي|بقي)/);
  const isImg=ctx.att.length&&has(n,/(صور|صوره|الصور)/)&&has(n,/(منتج|ضيف|حط|لـ|ل)/)&&!has(n,/قسم|بانر|لوجو/);
  const isFree=has(n,/شحن\s*مجاني/)&&has(n,/(حط|خلي|فعل|شيل|الغي|اوقف|ضيف)/);
  if(!(isPrice||isName||isCat||isDesc||isOpt||isImg||isFree))return false;
  if(isCat){const c=catFromText(n)||matchCat(n.replace(/.*(?:لقسم|في قسم|ف قسم)/,''));if(!c)return false;
    const m=n.match(/(?:اللي|الي)\s*(?:اسمها|اسمه|فيها|فيه|فيهم)\s*(?:كلمه|كلمة)?\s*(.+?)\s*(?:لقسم|في قسم|ف قسم|الي قسم|الى قسم)/);
    let list=null,lab='';
    if(m){const t=toks(m[1]);list=rows.filter(r=>t.every(x=>nz(r.data.n).includes(x)));lab='اللي فيها "'+m[1]+'"'}
    else if(has(n,/(المنتجات دي|دول|ده كلهم|اللي فوق|اللي عرضتهم)/)&&ctx.list.length){list=ctx.list;lab='اللي عرضتهم'}
    else if(has(n,/(كل|جميع)\s*(ال)?منتجات/))return false;
    else{const nm=n.replace(/(?:لقسم|في قسم|ف قسم|الي قسم|الى قسم|للقسم|قسمه).*$/,'');const parts=(quoted(o)?[quoted(o)]:nm.split(/\s+و\s+|,/)).map(s=>s.trim()).filter(Boolean);list=[];for(const p of parts){const ms=findProds(p);if(ms.length)list.push(ms[0])}lab=list.map(r=>r.data.n).join('، ')}
    if(!list||!list.length){say('مش لاقي منتجات للنقل. اكتب أسماءها أو "المنتجات اللي فيها كلمة X".');return}
    return ask('أنقل <b>'+list.length+'</b> منتج ('+esc(lab.slice(0,120))+') لقسم <b>'+esc(catName(c))+'</b>؟',async()=>{await editProds('نقل لقسم '+catName(c),list,x=>{x.data.c=c});say('✅ اتنقلوا.')})}
  const q=quoted(o)||o;
  chooseProd(q,r=>{
    if(isPrice){const v=num(n.replace(/.*?(?:سعر|السعر|بسعر)\D*?(?=\d)/,''));if(!(v>0)){say('السعر مش واضح.');return}return editProds('سعر '+r.data.n,[r],c=>{c.data.p=v;if(c.data.s&&c.data.s>=v)c.data.s=0}).then(()=>say('✅ سعر <b>'+esc(r.data.n)+'</b> بقى '+money(v)))}
    if(isName){const m=o.match(/(?:ل|الى|إلى|بقى|يبقى|:)\s*(.+)$/);const nm=quoted(o.replace(r.data.n,''))||(m&&m[1].trim());if(!nm){say('الاسم الجديد إيه؟');return}return editProds('اسم '+r.data.n,[r],c=>{c.data.n=nm}).then(()=>say('✅ الاسم بقى <b>'+esc(nm)+'</b>'))}
    if(isFree){const off=has(n,/(شيل|الغي|اوقف)/);return editProds('شحن '+r.data.n,[r],c=>{c.data.free=!off}).then(()=>say('✅ الشحن المجاني '+(off?'اتلغى':'اتفعل')+' على <b>'+esc(r.data.n)+'</b>'))}
    if(isDesc){const m=o.match(/(?:وصف(?:ه)?|تفاصيل(?:ه)?)\s*(?:المنتج)?\s*(?:ل|لـ|بقى|يبقى|:)?\s*[:\-]?\s*(.+)$/);const t=m&&m[1].trim();if(!t){say('اكتب الوصف الجديد.');return}return editProds('وصف '+r.data.n,[r],c=>{c.data.d=t}).then(()=>say('✅ الوصف اتحدّث.'))}
    if(isOpt){const nmz=/مقاس/.test(n)?'المقاس':'اللون';const rem=has(n,/(شيل|امسح|احذف)/);const m=o.match(/(?:مقاسات?|الوان|لون)\s*[:\-]?\s*(.+)$/);const vs=m?(/,/.test(m[1])?m[1].split(','):m[1].split(/\s+و?\s*/)).map(s=>s.replace(/^و(?=\S{3,})/,'').trim()).filter(x=>x&&!toks(r.data.n).includes(nz(x))):[];
      if(rem&&!vs.length)return ask('أشيل كل '+nmz+' من <b>'+esc(r.data.n)+'</b>؟',async()=>{await editProds('شيل '+nmz,[r],c=>{c.data.o=(c.data.o||[]).filter(x=>x.name!==nmz)});say('✅ تم.')});
      if(!vs.length){say('اكتب القيم، مثال: <i>ضيف مقاسات 40 41 42 لـ '+esc(r.data.n)+'</i>');return}
      return editProds((rem?'شيل ':'ضبط ')+nmz+' '+r.data.n,[r],c=>{c.data.o=c.data.o||[];let op=c.data.o.find(x=>x.name===nmz);if(!op){op={name:nmz,values:[],imgs:[]};c.data.o.push(op)}op.imgs=op.imgs||op.values.map(()=>'');if(rem){vs.forEach(v=>{const i=op.values.indexOf(v);if(i>=0){op.values.splice(i,1);op.imgs.splice(i,1)}});c.data.o=c.data.o.filter(x=>x.values.length)}else vs.forEach(v=>{if(!op.values.includes(v)){op.values.push(v);op.imgs.push('')}})}).then(()=>say('✅ '+nmz+' اتحدّث على <b>'+esc(r.data.n)+'</b>'))}
    if(isImg){const im=ctx.att.slice();ctx.att=[];return editProds('صور '+r.data.n,[r],c=>{c.data.img=(c.data.img||[]).concat(im)}).then(()=>say('✅ اتضافت '+im.length+' صورة على <b>'+esc(r.data.n)+'</b>'))}})});
/* categories */
H.push(async(o,n)=>{if(!has(n,/(قسم|اقسام|فئه|فئات)/))return false;
  if(has(n,/(انقل|حول|حط|ضيف).*(لقسم|في قسم|ف قسم)/)&&!has(n,/(ضيف|اعمل|انشي)\s*(لي)?\s*قسم/))return false;
  const list=cats();
  if(has(n,/(اعرض|وريني|ايه|كل)\s*(ال)?(اقسام|الاقسام)|الاقسام الموجوده/)&&!has(n,/(ضيف|اعمل|امسح|شيل)/)){say('الأقسام:<br>'+list.map(c=>'• '+esc(c[1])+' ('+rows.filter(r=>r.data.c===c[0]).length+' منتج)'+(c[2]?' 🖼':'')).join('<br>'));return}
  const nm=quoted(o)||(o.match(/(?:اسمه|اسمها|باسم|اسم)\s+(.+?)(?:\s+(?:وصورته|وصورتها|بصوره|بصورة|وحط|وضيف|و حط)|$)/)||[])[1]||(o.match(/(?:قسم|فئه|فئة)\s+(?:جديد\s*)?(.+?)(?:\s+(?:وصورته|وصورتها|بصوره|بصورة|وحط|وضيف)|$)/)||[])[1];
  if(has(n,/(ضيف|اضف|اعمل|انشي|انشئ|سوي)\s*(لي)?\s*قسم|قسم جديد/)){const name=(nm||'').replace(/^جديد\s*/,'').trim();if(!name){say('اسم القسم إيه؟ مثال: <i>ضيف قسم "العطور"</i> (وابعت صورته بـ 📎 لو عايز).');return}
    if(cats().some(c=>nz(c[1])===nz(name))){say('القسم ده موجود بالفعل.');return}
    const img=ctx.att.shift()||'';const k='c'+Date.now().toString(36);const nl=cats().map(c=>({k:c[0],n:c[1],img:c[2]||''})).concat([{k,n:name,img}]);
    return ask('أضيف قسم جديد <b>'+esc(name)+'</b>'+(img?' بالصورة اللي رفعتها':' (من غير صورة. تقدر تبعتها بعدين وتقول "صورة قسم '+esc(name)+'")')+'؟'+(img?'<br><img class="at" src="'+esc(img)+'">':''),async()=>{await saveCfg('إضافة قسم '+name,{cats:nl});say('✅ القسم ظاهر في المتجر. دلوقتي قولي: "انقل المنتجات اللي فيها كلمة X لقسم '+esc(name)+'" أو "ضيف منتج" واختار القسم.')},'✅ أضف القسم')}
  const target=matchCat(nz(nm||o));
  if(has(n,/(صوره|صورة|ايقونه)/)&&target){const img=ctx.att.shift();if(!img){say('ابعت الصورة بزر 📎 الأول وبعدين اكتب "صورة قسم '+esc(catName(target))+'".');return}const nl=cats().map(c=>({k:c[0],n:c[1],img:c[0]===target?img:(c[2]||'')}));await saveCfg('صورة قسم '+catName(target),{cats:nl});say('✅ صورة القسم اتحدّثت.');return}
  if(has(n,/(غير|عدل)\s*(ال)?اسم/)&&target){const nn=(o.match(/(?:ل|الى|إلى|بقى|يبقى)\s*(.+)$/)||[])[1];if(!nn){say('الاسم الجديد إيه؟');return}const nl=cats().map(c=>({k:c[0],n:c[0]===target?nn.trim():c[1],img:c[2]||''}));await saveCfg('اسم قسم',{cats:nl});say('✅ الاسم اتغير.');return}
  if(has(n,/(امسح|احذف|شيل|ازل)/)&&target){const cnt=rows.filter(r=>r.data.c===target).length;return ask('⚠️ أمسح قسم <b>'+esc(catName(target))+'</b>؟ '+(cnt?cnt+' منتج فيه هيتنقلوا لـ "أخرى" (مش هيتمسحوا).':''),async()=>{const nl=cats().filter(c=>c[0]!==target).map(c=>({k:c[0],n:c[1],img:c[2]||''}));if(cnt)await editProds('نقل منتجات قسم محذوف',rows.filter(r=>r.data.c===target),x=>{x.data.c='other'});await saveCfg('مسح قسم',{cats:nl});say('✅ القسم اتمسح.')},'🗑 أيوه امسح')}
  return false});
/* orders */
const ST={done:/(تم التسليم|اتسلم|وصل|استلم|مكتمل)/,ship:/(اتشحن|شحن|خرج للشحن|جاري الشحن|في الطريق)/,confirmed:/(اكد|تاكيد|اتاكد|تم التاكيد|اكدت)/,cancel:/(الغي|ملغي|كنسل|الغاء|الغاء)/,new:/(جديد|رجعه جديد)/};
const rowO=x=>'<b>LV-'+x.id+'</b> · '+esc(x.name)+' · '+esc(x.phone)+' · '+money(x.total)+' · '+esc(SL[x.status]||x.status)+(x.aff_id?' · 🤝':'');
H.push(async(o,n)=>{if(!has(n,/(طلب|طلبات|اوردر|اوردرات|مبيعات|ايراد|ايرادات|اتباع|بيع)/))return false;if(has(n,/كوبون|مسوق|عموله|عمولة/))return false;
  await orders(true);const now=Date.now(),day=864e5;const live=OR.filter(x=>x.status!=='cancel');
  const per=has(n,/اسبوع/)?7:has(n,/شهر/)?30:has(n,/امس/)?1:has(n,/النهارده|اليوم|انهارده/)?0.5:null;
  const idm=n.match(/(?:طلب|اوردر|lv)\s*(?:رقم)?\s*-?\s*(\d{1,7})/);
  if(idm){const x=OR.find(y=>y.id===+idm[1]);if(!x){say('مفيش طلب برقم '+idm[1]);return}
    let st=null;for(const k of ['cancel','done','ship','confirmed']){if(ST[k].test(n)){st=k;break}}
    if(has(n,/(امسح|احذف)/))return ask('⚠️ أمسح الطلب '+rowO(x)+' نهائيًا؟',async()=>{await api('/rest/v1/orders?id=eq.'+x.id,{method:'DELETE'});await refresh();say('✅ اتمسح.')},'🗑 أيوه امسح');
    if(st){if(st===x.status){say('الطلب ده حالته '+SL[st]+' أصلًا.');return}const go=async()=>{await exec('طلب '+x.id+' '+SL[st],[{m:'PATCH',p:'/rest/v1/orders?id=eq.'+x.id,b:{status:st}}],[{m:'PATCH',p:'/rest/v1/orders?id=eq.'+x.id,b:{status:x.status}}]);say('✅ الطلب LV-'+x.id+' بقى: <b>'+SL[st]+'</b>'+(st==='cancel'?' (المخزون رجع تلقائي)':'')+'. لو عايز تبعت للعميل على واتساب افتح تبويب الطلبات.')};if(st==='cancel')return ask('ألغي الطلب '+rowO(x)+'؟',go,'✅ ألغيه');return go()}
    say(rowO(x)+'<br><small>'+esc(x.governorate)+' - '+esc(x.address)+'</small><br>'+(x.items||[]).map(i=>'• '+esc(i.n)+(i.opts?' ('+esc(i.opts)+')':'')+' × '+i.q).join('<br>'));return}
  if(has(n,/(مبيعات|ايراد|اتباع|بيع|فلوس|ارباح)/)){const d=per==null?30:per;const l=live.filter(x=>now-Date.parse(x.created_at)<=d*day);const tot=l.reduce((t,x)=>t+(+x.total||0),0);const done=l.filter(x=>x.status==='done').reduce((t,x)=>t+(+x.total||0),0);
    const cnt={};l.forEach(x=>(x.items||[]).forEach(i=>cnt[i.n]=(cnt[i.n]||0)+(+i.q||1)));const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,5);
    say('مبيعات '+(per===0.5?'النهارده (آخر 12 ساعة)':per===1?'آخر يوم':'آخر '+d+' يوم')+':<br>• عدد الطلبات: <b>'+l.length+'</b><br>• الإجمالي: <b>'+money(tot)+'</b><br>• اللي اتسلم فعلًا: <b>'+money(done)+'</b>'+(top.length?'<br>الأكتر طلبًا: '+top.map(t=>esc(t[0])+' ('+t[1]+')').join('، '):''));return}
  const ph=n.match(/(01[0125]\d{8})/);if(ph){const l=OR.filter(x=>x.phone===ph[1]).slice(0,8);ctx.list=[];say(l.length?l.map(rowO).join('<br>'):'مفيش طلبات للرقم ده.');return}
  let l=OR;let w='آخر الطلبات';for(const [k,re] of Object.entries({new:/جديد|جداد/,confirmed:/متاكد|اتاكد/,ship:/اتشحن|جاري الشحن|في الشحن/,done:/اتسلم|تم التسليم|مكتمل/,cancel:/ملغي|ملغيه|اتلغت/})){if(re.test(n)){l=OR.filter(x=>x.status===k);w='الطلبات '+SL[k]+' ('+l.length+')';break}}
  if(per!=null&&!/جديد/.test(n)){l=l.filter(x=>now-Date.parse(x.created_at)<=per*day);w+=' · '+(per===0.5?'النهارده':per===1?'امبارح':per+' يوم')}
  if(has(n,/كام|عدد/)){say(w+': <b>'+l.length+'</b> طلب.');return}
  say(w+':<br>'+(l.slice(0,12).map(rowO).join('<br>')||'مفيش.')+(l.length>12?'<br>... و '+(l.length-12)+' كمان (في تبويب الطلبات).':'')+'<br><small>قولي مثلًا "طلب '+(l[0]?l[0].id:'1007')+' اتشحن" عشان أغيّر حالته.</small>')});
/* marketers */
H.push(async(o,n)=>{if(!has(n,/(مسوق|مسوقين|عموله|عمولة|affiliate)/))return false;await orders(true);
  const st=f=>{const x=OR.filter(y=>y.aff_id===f.id&&y.status!=='cancel'),sm=a=>a.reduce((t,y)=>t+(+y.aff_comm||0),0);return{n:x.length,pend:sm(x.filter(y=>['new','confirmed','ship'].includes(y.status))),pay:sm(x.filter(y=>y.status==='done'&&!y.aff_paid)),paid:sm(x.filter(y=>y.status==='done'&&y.aff_paid))}};
  const rt=n.match(/(?:نسبه|نسبة)?\s*(?:ال)?عموله\s*(?:المسوقين)?\s*(?:بقي|يبقي|خلي|ل|الي|=)?\s*(\d+(?:\.\d+)?)\s*(?:%|في المايه|بالمايه)?/)||n.match(/(?:خلي|غير|حط).*(\d+(?:\.\d+)?)\s*%/);
  if(rt&&has(n,/(غير|خلي|حط|بقي|يبقي|عدل|نسبه)/)){const v=+rt[1];if(!(v>=0&&v<=50)){say('النسبة لازم من 0 لـ 50%.');return}return ask('أغيّر عمولة المسوقين لـ <b>'+v+'%</b>؟ (بتنطبق على الطلبات الجديدة بس)',async()=>{await api('/rest/v1/settings?on_conflict=key',{method:'POST',headers:UP,body:JSON.stringify({key:'aff_rate',value:String(v)})});say('✅ العمولة بقت '+v+'%.')})}
  const pick=AF.filter(f=>toks(o.replace(/مسوق|المسوق/g,'')).some(t=>nz(f.name).includes(t)||f.code===t||f.phone.includes(t)));
  if(has(n,/(ادفع|دفعت|حول|صرف|تم الدفع|اتدفع|دفع)/)){const f=pick[0];if(!f){say('مين المسوق؟ اكتب اسمه أو رقمه.');return}const s=st(f);if(!s.pay){say('مفيش عمولة مستحقة للمسوق '+esc(f.name)+' (لازم الطلبات تكون "تم التسليم").');return}return ask('تأكيد: حوّلت '+money(s.pay)+' للمسوق <b>'+esc(f.name)+'</b> ('+esc(f.phone)+')؟ هعلّمها "اتصرفت".',async()=>{await exec('دفع عمولة '+f.name,[{m:'PATCH',p:'/rest/v1/orders?aff_id=eq.'+f.id+'&status=eq.done&aff_paid=eq.false',b:{aff_paid:true,aff_paid_at:new Date().toISOString()}}],[]);say('✅ اتعلّمت اتصرفت.')},'✅ أيوه حوّلت')}
  if(has(n,/(وقف|عطل|ايقاف|اقفل)/)&&pick[0]){const f=pick[0];return ask('أوقف المسوق <b>'+esc(f.name)+'</b>؟',async()=>{await exec('إيقاف مسوق',[{m:'PATCH',p:'/rest/v1/affiliates?id=eq.'+f.id,b:{active:false}}],[{m:'PATCH',p:'/rest/v1/affiliates?id=eq.'+f.id,b:{active:true}}]);say('✅ اتوقف.')})}
  if(has(n,/(فعل|شغل|رجع)/)&&pick[0]){const f=pick[0];await exec('تفعيل مسوق',[{m:'PATCH',p:'/rest/v1/affiliates?id=eq.'+f.id,b:{active:true}}],[{m:'PATCH',p:'/rest/v1/affiliates?id=eq.'+f.id,b:{active:false}}]);say('✅ اتفعل.');return}
  const list=pick.length&&has(n,/\S/)&&!has(n,/(كل|كام|اعرض|وريني|ايه)/)?pick:AF;
  if(!AF.length){say('لسه مفيش مسوقين مسجلين. المسوق بيسجل لوحده من آخر المتجر ("سوّق مع لافكسا").');return}
  say('المسوقين ('+AF.length+') · العمولة الحالية '+esc((await api('/rest/v1/settings?key=eq.aff_rate&select=value').catch(()=>[{value:'?'}]))[0]?.value||'10')+'%<br>'+list.slice(0,15).map(f=>{const s=st(f);return '• <b>'+esc(f.name)+'</b> ('+esc(f.phone)+') · زيارات '+f.clicks+' · طلبات '+s.n+' · مستحق <b>'+money(s.pay)+'</b> · انتظار '+money(s.pend)+' · اتصرف '+money(s.paid)+(f.active?'':' · موقوف')}).join('<br>'))});
/* store look & texts */
H.push(async(o,n)=>{
  if(has(n,/(غير|عدل|بدل|خلي|حط|لون)/)&&has(n,/(لون|الوان|اللون)\s*(ال)?(متجر|موقع|اساسي|الاساسي|الرئيسي)|لون المتجر|لون الموقع/)){
    if(has(n,/اخضر|اخضرر|خضر/)){say('الأخضر مش في ألوان المتجر (إنت طلبت قبل كده ماليش أخضر خالص). لو عايزه فعلًا ابعتلنا رسالة.');return}
    let hex=(o.match(/#[0-9a-fA-F]{6}\b/)||[])[0];let nm=null;if(!hex){const ks=Object.keys(COLORS).sort((a,b)=>b.length-a.length);for(const k of ks){if(n.includes(k)){hex=COLORS[k];nm=k;break}}}
    if(!hex){say('اختار لون: '+Object.keys(COLORS).join('، ')+' أو اكتب كود زي #1e3a8a.');return}
    return ask('أغيّر لون المتجر الأساسي لـ <span style="background:'+hex+';color:#fff;padding:2px 10px;border-radius:8px">'+esc(nm||hex)+'</span>؟',async()=>{await saveCfg('لون المتجر',{color:hex==='#e20f27'?null:hex});say('✅ تم. افتح المتجر وحدّث الصفحة. لو مش عاجبك قول "رجّع اللون الأحمر".')})}
  if(has(n,/(رجع|ارجع)\s*(ال)?لون(?: ال)?(احمر|اصلي|الاصلي|زي الاول)/)){await saveCfg('رجوع اللون',{color:null});say('✅ رجع الأحمر الأصلي.');return}
  if(has(n,/(شريط|الشريط|بار)\s*(ال)?(اعلان|اعلانات|الاعلانات|علوي|العلوي)|الشريط الاحمر/)){
    if(has(n,/(رجع|ارجع).*(اصلي|الاصلي|زي الاول)/)){await saveCfg('شريط الإعلانات',{bar:null});say('✅ رجع الشريط الأصلي.');return}
    const m=o.match(/[:：]\s*(.+)$/s)||o.match(/(?:ل|الى|إلى|بقى|يبقى)\s+(.+)$/s);const parts=m?m[1].split(/\s*[|\n؛;]\s*/).map(s=>s.trim()).filter(Boolean):[];if(!parts.length){say('اكتب الجمل بعد نقطتين وافصل بينهم بـ | ، مثال: <i>غيّر شريط الإعلانات: 🚚 شحن مجاني | 💵 الدفع عند الاستلام</i>');return}
    if(parts.length>8){say('أقصى 8 جمل.');return}return ask('الشريط هيبقى:<br>'+parts.map(esc).join('<br>')+'<br><small>(ما ينفعش أرقام واتساب ظاهرة)</small>',async()=>{await saveCfg('شريط الإعلانات',{bar:parts.slice(0,8)});say('✅ تم.')})}
  if(has(n,/(عنوان|العنوان|الكلمه الكبيره|الجمله الكبيره).*(الرئيسي|الرئيسيه|الصفحه|الهيرو|البانر)|(غير|عدل)\s*(ال)?(عنوان الصفحه|هيرو)/)){const m=o.match(/[:：]\s*(.+)$/s)||o.match(/(?:ل|الى|إلى|بقى|يبقى)\s+(.+)$/s);if(!m){say('اكتب العنوان الجديد بعد نقطتين.');return}const t=m[1].trim().replace(/^[«"]|[»"]$/g,'');const hero=Object.assign({},CFG.hero,{t});return ask('عنوان الصفحة الرئيسية هيبقى: <b>'+esc(t)+'</b>؟',async()=>{await saveCfg('عنوان الرئيسية',{hero});say('✅ تم.')})}
  if(has(n,/(الجمله|السطر|النص)\s*(ال)?(صغير|الصغير|تحت العنوان)|وصف الصفحه الرئيسيه/)){const m=o.match(/[:：]\s*(.+)$/s)||o.match(/(?:ل|الى|إلى|بقى|يبقى)\s+(.+)$/s);if(!m){say('اكتب الجملة بعد نقطتين.');return}const hero=Object.assign({},CFG.hero,{s:m[1].trim()});return ask('الجملة هتبقى: <b>'+esc(m[1].trim())+'</b>؟',async()=>{await saveCfg('جملة الرئيسية',{hero});say('✅ تم.')})}
  if(has(n,/(نص|كلام|جمله)\s*(ال)?(فوتر|الفوتر|اخر الصفحه|اسفل)|الفوتر/)){const m=o.match(/[:：]\s*(.+)$/s)||o.match(/(?:ل|الى|إلى|بقى|يبقى)\s+(.+)$/s);if(!m){say('اكتب النص بعد نقطتين.');return}return ask('نص الفوتر هيبقى: <b>'+esc(m[1].trim())+'</b>؟',async()=>{await saveCfg('نص الفوتر',{foot:m[1].trim().slice(0,200)});say('✅ تم.')})}
  if(has(n,/بانر|بنر|banner/)){
    if(has(n,/(شيل|امسح|احذف|الغي|ازل)/)){return ask('أشيل البانر؟',async()=>{await saveCfg('شيل البانر',{banner:null});say('✅ اتشال.')})}
    const img=ctx.att.shift();if(!img){say('ابعت صورة البانر بزر 📎 الأول (يفضل عريضة)، وبعدها اكتب "حط البانر" (وممكن تزود: يفتح قسم الأحذية).');return}
    const c=catFromText(n);const link=c?'#/c/'+c:(o.match(/https?:\/\/\S+/)||[])[0]||'#/c/all';return ask('أحط البانر ده تحت أول الصفحة الرئيسية؟<br><img class="at" style="width:100%" src="'+esc(img)+'">',async()=>{await saveCfg('بانر',{banner:{img,link}});say('✅ البانر ظاهر في الرئيسية.')})}
  if(has(n,/(لوجو|شعار|logo)/)){if(has(n,/(رجع|ارجع|شيل|الغي)/)){await saveCfg('اللوجو',{logo:null});say('✅ رجع اللوجو الأصلي.');return}const img=ctx.att.shift();if(!img){say('ابعت صورة اللوجو بزر 📎 وبعدها اكتب "غيّر اللوجو".');return}return ask('أغيّر لوجو المتجر لده؟<br><img class="at" src="'+esc(img)+'">',async()=>{await saveCfg('اللوجو',{logo:img});say('✅ تم.')})}
  if(has(n,/(رجع|ارجع|صفر).*(شكل المتجر|الشكل|الاعدادات|كل حاجه).*(اصلي|الاول|زي الاول|الاصلي)|رجع شكل المتجر/)){return ask('⚠️ أرجّع شكل المتجر الأصلي (الألوان، الشريط، العناوين، البانر، اللوجو)؟ الأقسام والصفحات هتفضل.',async()=>{await saveCfg('رجوع الشكل',{color:null,bar:null,hero:null,banner:null,logo:null,foot:null});say('✅ رجع.')},'↩️ أيوه رجّع')}
  return false});
/* info pages */
H.push(async(o,n)=>{if(!has(n,/(صفحه|صفحة|الاسئله الشائعه|سياسه|سياسة|الشحن والتوصيل|من نحن|اتصل بنا)/)||!has(n,/(ضيف|اضف|اعمل|انشي|غير|عدل|امسح|احذف|شيل|اكتب)/))return false;if(has(n,/الصفحه الرئيسيه|صفحه المتجر الرئيسيه/))return false;
  const pg=CFG.pages||[];
  if(has(n,/(امسح|احذف|شيل)/)){const t=pg.find(p=>n.includes(nz(p.t)))||pg.find(p=>nz(p.t).split(/\s+/).some(w=>w.length>3&&n.includes(w)));if(!t){say('مش لاقي الصفحة. الصفحات: '+(pg.map(p=>esc(p.t)).join('، ')||'مفيش'));return}return ask('أمسح صفحة <b>'+esc(t.t)+'</b>؟',async()=>{await saveCfg('مسح صفحة',{pages:pg.filter(p=>p!==t)});say('✅ اتمسحت.')},'🗑 أيوه امسح')}
  const m=o.match(/(?:صفحه|صفحة)\s*(?:جديده|جديدة)?\s*(?:اسمها|باسم)?\s*[«"“]?([^:«»"”\n]{2,40})[»"”]?\s*[:：\n]\s*(.+)$/s);
  if(!m){say('اكتب الصفحة كده: <i>ضيف صفحة "سياسة الاسترجاع": نص الصفحة هنا</i>. وللأسئلة الشائعة: <i>ضيف صفحة "الأسئلة الشائعة": س: ... ج: ...</i>');return}
  const t=m[1].trim(),b=m[2].trim().slice(0,5000);const ex=pg.find(p=>nz(p.t)===nz(t));const nl=ex?pg.map(p=>p===ex?{k:p.k,t,b}:p):pg.concat([{k:'p'+Date.now().toString(36),t,b}]);if(nl.length>8){say('أقصى 8 صفحات.');return}
  return ask((ex?'أحدّث':'أضيف')+' صفحة <b>'+esc(t)+'</b> وأحط لينكها في آخر المتجر؟<br><small>'+esc(b.slice(0,200))+'</small>',async()=>{await saveCfg((ex?'تحديث':'إضافة')+' صفحة '+t,{pages:nl});say('✅ الصفحة ظاهرة في آخر المتجر.')})});
/* fallback */
async function fallback(o,n){
  if(has(n,/^(شكرا|تسلم|تمام|اوكي|ok|هلا|اهلا|مرحبا|صباح|مساء)/)){say('تحت أمرك 🙌 قولي عايز إيه.');return}
  const ms=findProds(o);if(ms.length&&ms.length<=6&&toks(o).length&&!has(n,/(ازاي|ليه|ايه|هل)/)){ctx.list=ms.map(x=>x);ctx.last=ms[0].id;say('لقيت:<br>'+ms.map(sumP).map(x=>'• '+x).join('<br>')+'<br><small>قولي عايز تعمل فيهم إيه (سعر، مخزون، خصم، إخفاء، مسح، نقل لقسم...).</small>');return}
  say('مفهمتش الطلب ده بالظبط 🙏 جرّب تقولها بطريقة تانية أو اكتب "مساعدة" تشوف اللي أقدر أعمله. لو الطلب خارج اللي أقدر عليه (مثلًا تغيير تصميم الصفحة نفسه أو ربط دفع أونلاين أو رسائل واتساب تلقائية)، ابعتلنا رسالة ونعمله.')}
async function handle(text){const o=clean(text).trim();if(!o)return;const n=nz(o);me(text);
  await run(async()=>{
    if(ctx.pend&&/^(تمام|ايوه|ايوا|اه|اكد|نفذ|موافق|اوكي|ok|yes|ايوه نفذ|نعم|اه نفذ|ماشي)\s*$/.test(n)){const p=ctx.pend;ctx.pend=null;await run(p.yes);return}
    if(ctx.pend&&/^(لا|لأ|الغاء|الغي|خلاص|سيب|وقف|no)\s*$/.test(n)){ctx.pend=null;say('تمام، ملغي.');return}
    ctx.pend=null;
    if(ctx.flow){const r=await flowStep(o,n);if(r!==false)return}
    for(const h of H){const r=await h(o,n);if(r!==false)return}
    await fallback(o,n)})}
/* ---------- UI ---------- */
function build(){
  const st=document.createElement('style');st.textContent='#vx{max-width:760px;margin:auto}.achat{background:#fff;border-radius:18px;box-shadow:0 2px 14px #0002;display:flex;flex-direction:column;height:calc(100vh - 150px);min-height:420px}.abox{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:8px}.am{max-width:88%;padding:10px 14px;border-radius:16px;line-height:1.7;font-size:15px;word-break:break-word}.am.bot{background:#f1f1f4;align-self:flex-start;border-bottom-right-radius:4px}.am.me{background:#e20f27;color:#fff;align-self:flex-end;border-bottom-left-radius:4px}.am ul{padding-right:18px;margin:6px 0}.am.bt{background:none;padding:0;display:flex;gap:6px;flex-wrap:wrap}.ab{background:#111;color:#fff;padding:8px 14px;border-radius:20px;font-weight:700;font-size:14px}.ab:disabled{opacity:.4}img.at{max-width:140px;max-height:140px;border-radius:10px;margin-top:4px}.arow2{display:flex;gap:6px;padding:10px;border-top:1px solid #eee;align-items:flex-end}.arow2 textarea{flex:1;margin:0;resize:none;max-height:120px}.arow2 button{border-radius:50%;width:44px;height:44px;background:#eee;font-size:20px;flex:none}.arow2 #asd{background:#e20f27;color:#fff}.chips2{display:flex;gap:6px;padding:8px 10px 0;overflow:auto}.chips2 button{background:#eee;border-radius:16px;padding:6px 12px;white-space:nowrap;font-size:13px}';document.head.appendChild(st);
  const tab=document.createElement('button');tab.className='tab';tab.dataset.t='x';tab.textContent='🤖 المساعد';const tp=document.querySelector('.top');tp.insertBefore(tab,tp.querySelector('.tab'));
  const v=document.createElement('div');v.id='vx';v.style.display='none';v.innerHTML='<div class="achat"><div class="chips2" id="ach"></div><div class="abox" id="abox"></div><div class="arow2"><button id="aat" title="صور">📎</button><button id="amic" title="صوت">🎤</button><textarea id="ain" rows="1" placeholder="اكتب أو قول اللي عايزه..."></textarea><button id="asd">➤</button></div><input type="file" id="afl" accept="image/*" multiple style="display:none"></div>';document.querySelector('.wrap').appendChild(v);
  box=v.querySelector('#abox');inp=v.querySelector('#ain');
  const show=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===tab));['p','o','s','c','a'].forEach(k=>{const e=document.getElementById('v'+k);if(e)e.style.display='none'});v.style.display='';if(!box.children.length){welcome();run(async()=>{await sgPend(true);await ppShow(true);await ppAutoNote(false)})}};
  tab.onclick=show;document.querySelectorAll('.tab').forEach(t=>{if(t!==tab)t.addEventListener('click',()=>{v.style.display='none'})});
  const send=()=>{const t=inp.value.trim();if(!t)return;inp.value='';inp.style.height='';handle(t)};
  v.querySelector('#asd').onclick=send;inp.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}};inp.oninput=()=>{inp.style.height='auto';inp.style.height=Math.min(120,inp.scrollHeight)+'px'};
  v.querySelector('#aat').onclick=()=>v.querySelector('#afl').click();v.querySelector('#afl').onchange=e=>{run(()=>onFiles(e.target.files));e.target.value=''};
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const mic=v.querySelector('#amic');if(!SR)mic.style.display='none';else{let rec=null;mic.onclick=()=>{if(rec){rec.stop();return}rec=new SR();rec.lang='ar-EG';rec.interimResults=false;rec.onresult=e=>{inp.value=(inp.value+' '+e.results[0][0].transcript).trim()};rec.onend=()=>{rec=null;mic.style.background='#eee';if(inp.value.trim())send()};mic.style.background='#e20f27';rec.start()}}
  const chips=[['🌟 منتج اليوم','منتج اليوم'],['➕ منتج جديد','ضيف منتج'],['🔗 استورد من صفقة','ابحث في صفقة'],['📦 مخزون قليل','مخزون قليل'],['🆕 الطلبات الجديدة','الطلبات الجديدة'],['💰 مبيعات الأسبوع','مبيعات الأسبوع'],['🤝 المسوقين','المسوقين'],['❓ مساعدة','مساعدة'],['↩️ تراجع','تراجع']];
  const ch=v.querySelector('#ach');chips.forEach(([t,c])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>handle(c);ch.appendChild(b)})}
function welcome(){say('أهلًا يا محمد 👋 أنا مساعد لافكسا. قولي اللي عايزه بكلامك العادي (كتابة أو بالصوت 🎤) وأنا أنفذه: منتجات، أسعار، مخزون، خصومات، كوبونات، أقسام، طلبات، مسوقين، شكل المتجر. أي حاجة هتتمسح أو تتغير على كذا منتج بسألك الأول، وتقدر تقول "تراجع" في أي وقت.<br><small>للصور: دوس 📎 وارفعها وبعدين قولي تعمل بيها إيه.</small>')}
const wait=setInterval(()=>{if(document.querySelector('.top')&&document.querySelector('.wrap')&&typeof api==='function'){clearInterval(wait);build();const sv=window.start;}},200);
/* load config after login */
const w2=setInterval(()=>{try{if(typeof T!=='undefined'&&T&&box){clearInterval(w2);loadCfg();run(sgBadge);run(ppBadge)}}catch(e){}},700);
window.__lvAssist={nz,findProds,parseProd,matchCat,handle,H,setBox:b=>{box=b}};
})();
