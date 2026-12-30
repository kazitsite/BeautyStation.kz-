const K='catalog go contact about contacts search sDef sUp sDown sBrand more found add added cart empty total order remove close title quote quote2 intro up none pre out all makeup face body perfume hair tools other new pop hello qty'.split(' ');
const L={
ru:'Каталог|Перейти в каталог|Связаться с нами|О магазине|Контакты|Поиск по бренду или названию|По порядку|Сначала дешевле|Сначала дороже|По бренду|Показать ещё|Товаров|В корзину|Добавлено в корзину|Корзина|Корзина пуста. Добавьте товары из каталога.|Итого|Оформить заказ в WhatsApp|Удалить|Закрыть|Ваш бутик красоты|«Красота начинается с любви к себе».|«Забота о себе — это тоже искусство».|BEAUTY STATION.KZ — интернет-бутик косметики, ухода и парфюмерии.|Наверх|Ничего не найдено|Предзаказ, дней|Нет в наличии|Все|Макияж|Уход за лицом|Уход за телом|Парфюмерия|Уход за волосами|Аксессуары|Другое|Новинки|Популярное|Здравствуйте! Мой заказ:|Количество',
kk:'Каталог|Каталогқа өту|Бізбен байланысу|Дүкен туралы|Байланыс|Бренд немесе атау бойынша іздеу|Реті бойынша|Алдымен арзаны|Алдымен қымбаты|Бренд бойынша|Тағы көрсету|Тауар саны|Себетке|Себетке қосылды|Себет|Себет бос. Каталогтан тауар қосыңыз.|Жиыны|WhatsApp арқылы тапсырыс беру|Жою|Жабу|Сіздің сұлулық бутигіңіз|«Сұлулық өзіңді сүюден басталады».|«Өзіңе күтім жасау да өнер».|BEAUTY STATION.KZ — косметика, күтім құралдары және парфюмерия интернет-бутигі.|Жоғарыға|Ештеңе табылмады|Алдын ала тапсырыс, күн|Қоймада жоқ|Барлығы|Макияж|Бет күтімі|Дене күтімі|Парфюмерия|Шаш күтімі|Аксессуарлар|Басқа|Жаңа тауарлар|Танымал|Сәлеметсіз бе! Менің тапсырысым:|Саны',
en:'Catalogue|Browse catalogue|Contact us|About|Contacts|Search by brand or name|Default order|Price: low to high|Price: high to low|By brand|Show more|Products|Add to cart|Added to cart|Cart|Your cart is empty. Add something from the catalogue.|Total|Order via WhatsApp|Remove|Close|Your beauty boutique|“Beauty begins with self-love.”|“Self-care is an art, too.”|BEAUTY STATION.KZ is an online boutique for makeup, skincare and fragrance.|Back to top|Nothing found|Pre-order, days|Out of stock|All|Makeup|Face care|Body care|Fragrance|Hair care|Accessories|Other|New in|Popular|Hello! My order:|Quantity'};
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const P=window.PRODUCTS||[],byId=new Map(P.map(p=>[p.id,p]));
let lang=store.get('bs_lang')||'ru',cat='all',shown=24,cart={};
try{cart=JSON.parse(store.get('bs_cart'))||{}}catch{}
const t=k=>L[lang].split('|')[K.indexOf(k)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=n=>n.toLocaleString('ru-RU')+' ₸';
// Страницы ibb.co — не картинки: до запуска get_photos.py показываем название бренда
const isImg=u=>u&&!/\/\/ibb\.co(\.com)?\//.test(u);
const pic=(p,u=p.img[0])=>isImg(u)?`<img src="${esc(u)}" alt="${esc(p.brand+' '+p.name)}" loading="lazy">`:`<em>${esc(p.brand)}</em>`;

const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const phone='M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2';
const social=[['Instagram','https://www.instagram.com/beautystationkz?evlk=cHB5aXA0Z29zNmQ0&utm_source=qr',svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/>'),'@beautystationkz'],
['WhatsApp','https://wa.me/77006005003',svg('<path d="M3 21l1.6-4.8A9 9 0 118 19.5z"/><path transform="translate(5.5 5) scale(.55)" d="'+phone+'"/>'),'WhatsApp'],
['2GIS','https://2gis.kz/almaty/geo/70000001119342332/76.948468,43.219166','<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#19aa1e"/><text x="12" y="15.5" font-size="8.5" font-weight="800" text-anchor="middle" fill="#fff">2GIS</text></svg>','2GIS'],
['Phone','tel:+77006005003',svg(`<path d="${phone}"/>`),'+7 700 600 50 03']];
$$('.soc').forEach(e=>e.innerHTML=social.map(([n,u,i,l])=>`<a href="${u}" aria-label="${n}" ${u[0]=='t'?'':'target="_blank" rel="noopener"'}>${i}<span>${l}</span></a>`).join(''));

function list(){
 const q=$('#q').value.trim().toLowerCase(),s=$('#sort').value;
 let a=P.filter(p=>(cat=='all'||(cat=='new'?p.isNew:cat=='pop'?p.popular:p.cat==cat))&&(p.brand+' '+p.name).toLowerCase().includes(q));
 if(s)a.sort((x,y)=>s=='up'?x.price-y.price:s=='down'?y.price-x.price:x.brand.localeCompare(y.brand));
 $('#found').textContent=a.length?`${t('found')}: ${a.length}`:t('none');
 $('#grid').innerHTML=a.slice(0,shown).map(p=>`<article class="card" data-id="${esc(p.id)}"><button class="ph" data-a="open">${pic(p)}</button><small>${esc(p.brand)}</small><h3 data-a="open">${esc(p.name)}</h3><b>${money(p.price)}</b>${addBtn(p)}</article>`).join('');
 $('#more').hidden=a.length<=shown;
}
const addBtn=p=>p.stock||p.pre?`<button class="btn" data-a="add">${t('add')}</button>`:`<button class="btn ghost" disabled>${t('out')}</button>`;
function apply(){
 document.documentElement.lang=lang;store.set('bs_lang',lang);
 $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $$('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
 $$('[data-al]').forEach(e=>e.ariaLabel=t(e.dataset.al));
 $$('.lang').forEach(e=>e.value=lang);
 $('#cats').innerHTML='all makeup face body perfume hair tools new pop other'.split(' ').map(c=>`<button data-cat="${c}" class="${c==cat?'on':''}">${t(c)}</button>`).join('');
 list();drawCart();
}
function drawCart(){
 const items=Object.entries(cart).filter(([id])=>byId.has(id)).map(([id,n])=>[byId.get(id),n]);
 $('#count').textContent=items.reduce((s,[,n])=>s+n,0);
 const total=items.reduce((s,[p,n])=>s+p.price*n,0);
 const msg=['BEAUTY STATION.KZ',t('hello'),'',...items.map(([p,n],i)=>`${i+1}. ${p.brand} ${p.name}\n${t('qty')}: ${n} × ${money(p.price)} = ${money(p.price*n)}`),'',`${t('total')}: ${money(total)}`].join('\n');
 $('#cart').innerHTML=`<button class="x" data-a="close" aria-label="${t('close')}">✕</button><h2>${t('cart')}</h2>`+(items.length?items.map(([p,n])=>`<div class="row" data-id="${esc(p.id)}"><div class="ph">${pic(p)}</div><div><b>${esc(p.brand)}</b><br>${esc(p.name)}<br>${money(p.price)}<div class="qty"><button data-a="minus">−</button>${n}<button data-a="add">+</button></div></div><div>${money(p.price*n)}<br><button data-a="del" aria-label="${t('remove')}">🗑</button></div></div>`).join('')+`<p class="total">${t('total')}: <b>${money(total)}</b></p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/77006005003?text=${encodeURIComponent(msg)}">${t('order')}</a>`:`<p class="total">${t('empty')}</p>`);
}
function change(id,n){n>0?cart[id]=n:delete cart[id];store.set('bs_cart',JSON.stringify(cart));drawCart()}
let timer;
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>e.classList.remove('on'),1800)}
function open(p){
 $('#product').innerHTML=`<button class="x" data-a="close" aria-label="${t('close')}">✕</button><div class="pgrid" data-id="${esc(p.id)}"><div><button class="ph" data-a="zoom">${pic(p)}</button><div class="thumbs">${p.img.length>1?p.img.map(u=>`<button class="ph" data-a="thumb">${pic(p,u)}</button>`).join(''):''}</div></div><div><p class="brand">${esc(p.brand)}</p><h2>${esc(p.name)}</h2><p class="total">${money(p.price)}</p><p>${esc(p.desc)}</p>${p.pre?`<p>${t('pre')}: ${p.pre}</p>`:''}${addBtn(p)}</div></div>`;
 $('#product').showModal();
}
addEventListener('click',e=>{
 const d=e.target.closest('dialog'),el=e.target.closest('[data-a],[data-cat]');
 if(d&&d.id!='langBox'&&e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}
 if(e.target.closest('nav a'))$('#nav').classList.remove('open');
 if(!el)return;
 if(el.dataset.cat){cat=el.dataset.cat;shown=24;return apply()}
 const id=el.closest('[data-id]')?.dataset.id,a=el.dataset.a;
 if(a=='open')open(byId.get(id));
 if(a=='add'){change(id,(cart[id]||0)+1);toast(t('added'));$('#cartBtn').animate([{scale:1},{scale:1.3},{scale:1}],400)}
 if(a=='minus')change(id,cart[id]-1);
 if(a=='del')change(id,0);
 if(a=='close')d.close();
 if(a=='thumb'&&el.firstElementChild.src)$('#product .pgrid .ph').innerHTML=el.innerHTML;
 if(a=='zoom'){const i=el.querySelector('img');if(i){$('#zoom img').src=i.src;$('#zoom img').className='';$('#zoom').showModal()}}
});
$('#zoom img').onclick=e=>e.target.classList.toggle('big');
$('#zoom .x').onclick=()=>$('#zoom').close();
$('#zoom div').onclick=e=>{if(e.target.tagName!='IMG')$('#zoom').close()};
$('#cartBtn').onclick=()=>$('#cart').showModal();
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
$('#q').oninput=$('#sort').onchange=()=>{shown=24;list()};
$('#more').onclick=()=>{shown+=24;list()};
$$('.lang').forEach(s=>{s.innerHTML='<option value="ru">🇷🇺 RU</option><option value="kk">🇰🇿 KZ</option><option value="en">🇬🇧 EN</option>';s.onchange=()=>{lang=s.value;apply()}});
$('#langBox').onclick=e=>{if(e.target.value){lang=e.target.value;apply();$('#langBox').close()}};
$('.marquee div').textContent='BEAUTY IS AN ART • BEAUTY STATION.KZ • LOVE YOURSELF • '.repeat(8);
const hero=P.find(p=>isImg(p.img[0]));$('#heroPhoto').innerHTML=hero?pic(hero):'<div class="logo big" style="color:inherit;background:none">BEAUTY<br>STATION.KZ</div>';
// Музыка: ваш music.mp3 рядом с index.html; без него — мягкий синтезированный фон
let ac,gain,on=false;const au=$('#audio');
function synth(){
 if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();gain=ac.createGain();gain.gain.value=0;gain.connect(ac.destination);
  [220,277.18,329.63,415.3].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.25;o.connect(g).connect(gain);o.start()})}
 ac.resume();gain.gain.setTargetAtTime(.08,ac.currentTime,1.5);
}
$('#music').onclick=()=>{
 on=!on;$('#music').setAttribute('aria-pressed',on);
 if(!on){au.pause();if(ac)gain.gain.setTargetAtTime(0,ac.currentTime,.2);return}
 synth(); // запуск внутри нажатия, как требует iOS
 au.volume=.4;au.play().then(()=>gain.gain.setTargetAtTime(0,ac.currentTime,.1)).catch(()=>{});
};
addEventListener('pointermove',e=>{$('#cur').style.cssText=`left:${e.clientX}px;top:${e.clientY}px`});
apply();
setTimeout(()=>{$('#intro').remove();if(!store.get('bs_lang_set')){$('#langBox').showModal();store.set('bs_lang_set','1')}},3000);
