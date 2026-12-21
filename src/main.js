import './shop.css';
import { shop, categories, products, swatchKey, money, discountPct } from './data.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wa = (text) => `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`;
const priceHtml = (p) => `<span class="price"><bdi dir="rtl">${p.old_price > p.price ? `<s>${money(p.old_price)}</s> ` : ''}${money(p.price)}</bdi></span>`;
const angleLabel = (src, i) => /front\./i.test(src) ? 'أمام' : /side\./i.test(src) ? 'جانب' : /back\./i.test(src) ? 'خلف' : `صورة ${i + 1}`;
const viewsBadge = (n) => (n === 2 ? 'زاويتان' : `${n} زوايا`);

const ICON = {
  bag: '<path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  wa: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19Z"/><path d="M9 9.5c.3 2.3 2.2 4.2 4.5 4.5l1-1.2 2 .9c-.2 1.3-1.2 2-2.5 1.8A6.5 6.5 0 0 1 8.5 10c-.1-1.3.6-2.3 1.8-2.5l.9 2Z"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  prev: '<path d="M9 6l6 6-6 6"/>',
  next: '<path d="M15 6l-6 6 6 6"/>',
  heart: '<path d="M12 20s-7-4.5-8.5-8.5A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8.5 4.5C19 15.5 12 20 12 20Z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.3 10.8l7.4-4.5M8.3 13.2l7.4 4.5"/>',
  ruler: '<path d="M3 15l12-12 6 6-12 12H3v-6Z"/><path d="M9 9l2 2M12 6l2 2M6 12l2 2"/>',
  zoom: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  pin: '<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/>',
  eye: '<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  swap: '<path d="M7 7h11l-3-3M17 17H6l3 3"/>',
};
const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

const brandMark = () => `<svg class="brand__mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <path d="M9 33V18.5C9 12.2 13.5 7.4 20 5C26.5 7.4 31 12.2 31 18.5V33" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M13 33V19.5C13 15.2 16 11.8 20 10.2C24 11.8 27 15.2 27 19.5V33" stroke="#7d5c2f" stroke-width="1.15" stroke-linecap="round"/>
  <path d="M22.2 16.2A4.3 4.3 0 1 0 22.2 24.4A3.4 3.4 0 1 1 22.2 16.2Z" fill="#7d5c2f"/>
  <circle cx="24" cy="14.9" r="1" fill="#7d5c2f"/>
  <line x1="7" y1="33" x2="33" y2="33" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
</svg>`;

const logoEl = (tag = 'a') => {
  const inner = `${brandMark()}<span class="brand__txt"><strong>${esc(shop.name)}</strong><small>${esc(shop.city)}</small></span>`;
  return tag === 'a' ? `<a class="brand" href="#/">${inner}</a>` : `<p class="brand">${inner}</p>`;
};

// ---- persisted state ----
const loadJSON = (k) => { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch { return []; } };
const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let cart = loadJSON('shop-cart').filter((x) => x && x.id && x.label && x.qty > 0);
let wish = loadJSON('shop-wish').filter((x) => x && x.slug && x.name);
let recent = loadJSON('shop-recent').filter((x) => x && x.slug && x.name);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rootEl = document.documentElement;
let toastTimer;
const toast = (msg) => {
  const el = $('[data-toast]');
  if (!el) return;
  el.textContent = msg; el.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 2100);
};

// ---- shell + overlays ----
function shellHtml(mainHtml) {
  return `
<p class="announce">${esc(shop.announce)}</p>
<header class="top"><div class="wrap bar">
  ${logoEl('a')}
  <nav class="nav" aria-label="القائمة"><a href="#/" data-scroll="collection">التشكيلة</a><a href="#/" data-scroll="commander">طريقة الطلب</a><a href="#/" data-scroll="infos">التوصيل</a></nav>
  <div class="bar__tools">
    <a class="toolbtn" href="#/" data-focus-search aria-label="بحث">${icon('search')}</a>
    <button class="toolbtn" type="button" data-open-wish aria-label="المفضلة">${icon('heart')}<span class="toolbtn__n" data-wish-count hidden>0</span></button>
    <button class="toolbtn" type="button" data-open-cart aria-label="السلة">${icon('bag')}<span class="toolbtn__n" data-count hidden>0</span></button>
  </div>
</div></header>
<main id="main">${mainHtml}</main>
<footer class="foot"><div class="wrap">
  ${logoEl('p')}
  <p>${esc(shop.tagline)} · الدار البيضاء والمحمدية، المغرب</p>
  <p class="foot__links"><a href="${esc(wa('السلام عليكم!'))}" rel="noopener">واتساب</a><a href="mailto:${esc(shop.email)}">${esc(shop.email)}</a></p>
  <p class="credit">المتجر متاح في الدار البيضاء والمحمدية · المغرب</p>
</div></footer>

<div class="drawer" id="cart" hidden role="dialog" aria-modal="true" aria-labelledby="cart-h">
  <button class="drawer__shade" type="button" data-close-overlay tabindex="-1" aria-label="إغلاق"></button>
  <section class="drawer__panel">
    <header class="drawer__head"><h2 id="cart-h">سلة التسوق</h2><button class="iconbtn" type="button" data-close-overlay aria-label="إغلاق السلة">${icon('close')}</button></header>
    <div class="shipbox" data-ship-box hidden>
      <p class="shipbox__msg" data-ship-msg></p>
      <progress class="shipbar" data-ship-bar max="${shop.freeShipCents}" value="0"></progress>
    </div>
    <p class="drawer__empty" data-empty>سلتك فارغة حالياً. أضيفي قطعك المفضلة من التشكيلة.</p>
    <ul class="lines" data-lines></ul>
    <div class="drawer__foot" data-foot hidden>
      <p class="total"><span>المجموع</span> <strong dir="rtl" data-total></strong></p>
      <fieldset class="mode"><legend>المدينة والتوصيل</legend>
        <label><input type="radio" name="mode" value="توصيل في الدار البيضاء" checked> الدار البيضاء</label>
        <label><input type="radio" name="mode" value="توصيل في المحمدية"> المحمدية</label>
        <label><input type="radio" name="mode" value="استلام مباشر"> استلام مباشر</label>
      </fieldset>
      <div class="fields-row">
        <label class="field">الاسم <input data-buyer autocomplete="given-name" maxlength="40" placeholder="الاسم الكريم"></label>
        <label class="field">الحي <input data-city autocomplete="address-level2" maxlength="60" placeholder="مثلاً: المعاريف، العالية"></label>
      </div>
      <a class="btn btn--sm btn--wa" data-send href="#" rel="noopener">${icon('wa')} إرسال الطلب عبر واتساب</a>
      <p class="note">نؤكد التوفر والمبلغ عبر واتساب. الدفع عند الاستلام داخل الدار البيضاء والمحمدية.</p>
    </div>
  </section>
</div>

<div class="drawer" id="wish" hidden role="dialog" aria-modal="true" aria-labelledby="wish-h">
  <button class="drawer__shade" type="button" data-close-overlay tabindex="-1" aria-label="إغلاق"></button>
  <section class="drawer__panel">
    <header class="drawer__head"><h2 id="wish-h">المفضلة</h2><button class="iconbtn" type="button" data-close-overlay aria-label="إغلاق المفضلة">${icon('close')}</button></header>
    <p class="drawer__empty" data-wish-empty>لا توجد قطع في المفضلة بعد. اضغطي على القلب لحفظ أي قطعة.</p>
    <ul class="wlist" data-wish-list></ul>
  </section>
</div>

<div class="modal" id="quick-view" hidden role="dialog" aria-modal="true" aria-labelledby="qv-h">
  <button class="drawer__shade" type="button" data-close-overlay tabindex="-1" aria-label="إغلاق"></button>
  <section class="modal__box modal__box--wide">
    <header class="drawer__head"><h2 id="qv-h">معاينة سريعة</h2><button class="iconbtn" type="button" data-close-overlay aria-label="إغلاق المعاينة">${icon('close')}</button></header>
    <div class="qv">
      <div class="qv__media">
        <div class="qv__stage"><img data-qv-img src="" alt="" width="480" height="600"></div>
        <div class="qv__thumbs" data-qv-thumbs></div>
      </div>
      <form class="qv__info" data-qv-form>
        <p class="stock"><i class="stock__dot" aria-hidden="true"></i> متوفر في المخزون · توصيل 24 ساعة</p>
        <h3 data-qv-name></h3>
        <div class="qv__price" data-qv-price></div>
        <p class="descr" data-qv-descr></p>
        <div data-qv-sizes></div>
        <div data-qv-colors></div>
        <div class="cta-row">
          <button class="btn btn--sm" type="submit">${icon('bag')} <span>أضيفي للسلة</span></button>
          <a class="btn btn--sm btn--wa-soft" data-qv-wa href="#" rel="noopener">${icon('wa')} <span>واتساب</span></a>
        </div>
        <a class="qv__more" data-qv-link href="#/">عرض كل التفاصيل ودليل المقاسات ←</a>
      </form>
    </div>
  </section>
</div>

<div class="modal" id="size-guide" hidden role="dialog" aria-modal="true" aria-labelledby="sg-h">
  <button class="drawer__shade" type="button" data-close-overlay tabindex="-1" aria-label="إغلاق"></button>
  <section class="modal__box">
    <header class="drawer__head"><h2 id="sg-h">دليل المقاسات</h2><button class="iconbtn" type="button" data-close-overlay aria-label="إغلاق دليل المقاسات">${icon('close')}</button></header>
    <div class="modal__body">
      <p class="muted">قصاتنا واسعة وانسيابية: اختاري المقاس المناسب لطول قامتك.</p>
      <div class="tblwrap">
        <table class="sgtbl">
          <thead><tr><th>المقاس</th><th>المكافئ</th><th>الطول</th><th>القامة المناسبة</th></tr></thead>
          <tbody>
            <tr><td><strong>XS</strong></td><td>52</td><td>132 سم</td><td>150 – 156 سم</td></tr>
            <tr><td><strong>S</strong></td><td>54</td><td>136 سم</td><td>157 – 162 سم</td></tr>
            <tr><td><strong>M</strong></td><td>56</td><td>140 سم</td><td>163 – 167 سم</td></tr>
            <tr><td><strong>L</strong></td><td>58</td><td>144 سم</td><td>168 – 172 سم</td></tr>
            <tr><td><strong>XL</strong></td><td>60</td><td>148 سم</td><td>173 – 177 سم</td></tr>
            <tr><td><strong>XXL</strong></td><td>62</td><td>152 سم</td><td>178 سم فما فوق</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</div>
<p class="toast" data-toast role="status" aria-live="polite"></p>`;
}

function cardHtml(p, eager) {
  const pct = discountPct(p);
  const alt2 = p.photos[1] ? `<img class="card__alt" src="${esc(p.photos[1])}" alt="" width="600" height="750" loading="lazy" aria-hidden="true">` : '';
  const searchBlob = `${p.name} ${p.colors.join(' ')} ${p.descr} ${p.badge}`.toLowerCase();
  return `<li class="card" data-cat="${p.cat_id}" data-price="${p.price}" data-old="${p.old_price}" data-sizes="${esc(p.sizes.join('|'))}" data-search="${esc(searchBlob)}">
  <div class="card__media">
    <a class="card__link" href="#/p/${esc(p.slug)}">
      <span class="card__img${alt2 ? ' card__img--swap' : ''}"><img class="card__main" src="${esc(p.photos[0])}" alt="${esc(p.name)}" width="600" height="750"${eager ? '' : ' loading="lazy"'}>${alt2}<span class="badges">${pct ? `<span class="badge badge--sale">-${pct}%</span>` : ''}${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}</span><span class="vcount">${viewsBadge(p.photos.length)}</span></span>
    </a>
    <div class="card__acts">
      <button class="favbtn" type="button" data-wish-toggle="${esc(p.slug)}" aria-pressed="false" aria-label="حفظ ${esc(p.name)} في المفضلة">${icon('heart')}</button>
      <button class="favbtn" type="button" data-qv-slug="${esc(p.slug)}" aria-label="معاينة سريعة لـ ${esc(p.name)}">${icon('eye')}</button>
    </div>
  </div>
  <a class="card__meta" href="#/p/${esc(p.slug)}">
    <span class="dots" aria-hidden="true">${p.colors.slice(0, 5).map((c) => `<i class="sw sw--${esc(swatchKey(c))}" title="${esc(c)}"></i>`).join('')}</span>
    <span class="card__name">${esc(p.name)}</span>
    ${priceHtml(p)}
  </a>
</li>`;
}

function homeHtml() {
  const hero = products.slice(0, 3);
  const sizesAll = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const maxPriceMad = 300;
  return `
<section class="hero"><div class="wrap hero__grid">
  <div class="hero__copy">
    <h1>${esc(shop.tagline)}</h1>
    <p class="lead">تشكيلة راقية بأسعار مناسبة ابتداءً من 49 د.م. ومقاسات من XS إلى XXL في الدار البيضاء والمحمدية، مع الدفع عند الاستلام واستبدال سهل خلال 7 أيام.</p>
    <p class="actions"><a class="btn btn--sm" href="#/" data-scroll="collection">تصفحي التشكيلة</a><a class="btn btn--sm btn--ghost" href="${esc(wa('السلام عليكم! لدي استفسار حول التشكيلة.'))}" rel="noopener">${icon('wa')} واتساب</a></p>
  </div>
  <div class="hero__art" aria-hidden="true">${hero.map((p) => `<img src="${esc(p.photos[0])}" alt="" width="600" height="750">`).join('')}</div>
</div></section>

<section class="collection" id="collection"><div class="wrap">
  <div class="sec-head">
    <h2>التشكيلة</h2>
    <p class="muted"><span data-shown>${products.length}</span> قطعة</p>
  </div>
  <div class="toolbar" id="recherche">
    <label class="searchbox">${icon('search')}<input type="search" data-search-input placeholder="ابحثي عن عباية، ساتان، زمردي…" autocomplete="off" maxlength="60"></label>
    <label class="sortbox"><span class="sr">الترتيب</span><select data-sort aria-label="الترتيب"><option value="featured">المختارة</option><option value="price-asc">الأقل سعراً</option><option value="price-desc">الأعلى سعراً</option><option value="promo">التخفيضات</option></select></label>
  </div>
  <div class="chips" role="group" aria-label="تصفية حسب الفئة"><button type="button" data-filter="" aria-pressed="true">الكل</button>${categories.map((c) => `<button type="button" data-filter="${c.id}" aria-pressed="false">${esc(c.name)}</button>`).join('')}</div>
  <div class="filter-row">
    <div class="sizebar" role="group" aria-label="تصفية حسب المقاس"><button type="button" data-size-filter="" aria-pressed="true">كل المقاسات</button>${sizesAll.map((s) => `<button type="button" data-size-filter="${s}" aria-pressed="false">${s}</button>`).join('')}</div>
    <label class="pricefilter"><span>السعر حتى <strong data-price-cap-lbl>${maxPriceMad} د.م.</strong></span><input type="range" data-price-cap min="50" max="${maxPriceMad}" step="10" value="${maxPriceMad}"></label>
  </div>
  <ul class="grid" data-grid>${products.map((p, i) => cardHtml(p, i < 4)).join('')}</ul>
  <div class="nores" data-nores hidden><p>لا توجد قطع مطابقة لخيارات البحث الحالية.</p><button class="btn btn--sm btn--ghost" type="button" data-reset-filters>إعادة الضبط</button></div>
</div></section>

<section class="recent" data-recent-sec hidden><div class="wrap"><h2>شاهدتِ مؤخراً</h2><ul class="recent__list" data-recent-list></ul></div></section>

<section class="steps" id="commander"><div class="wrap">
  <h2>طريقة الطلب</h2>
  <ol>
    <li><strong>اختاري قطعك</strong><span>حددي المقاس من XS إلى XXL واللون والكمية، أو جربي المعاينة السريعة.</span></li>
    <li><strong>أرسلي عبر واتساب</strong><span>تصلنا رسالتك جاهزة، ونؤكد لك التوفر وموعد التوصيل في دقائق.</span></li>
    <li><strong>استلمي وادفعي</strong><span>توصيل خلال 24 ساعة في الدار البيضاء والمحمدية، الدفع عند الاستلام واستبدال خلال 7 أيام.</span></li>
  </ol>
</div></section>

<section class="infos" id="infos"><div class="wrap infos__grid">
  <div>${icon('pin')}<h3>مناطق التوصيل</h3><p>الدار البيضاء والمحمدية فقط — توصيل خلال 24 ساعة ومجاني ابتداءً من 350 د.م.</p></div>
  <div>${icon('card')}<h3>الدفع عند الاستلام</h3><p>${esc(shop.payNote)}</p></div>
  <div>${icon('swap')}<h3>استبدال سهل</h3><p>إمكانية استبدال المقاس أو القطعة بكل سهولة خلال 7 أيام في الدار البيضاء والمحمدية.</p></div>
  <div>${icon('clock')}<h3>التواصل والأوقات</h3><p>${esc(shop.hours)} · <a href="${esc(wa('السلام عليكم!'))}" rel="noopener">واتساب</a></p></div>
</div></section>`;
}

function productHtml(p) {
  const cat = categories.find((c) => c.id === p.cat_id);
  const pct = discountPct(p);
  const related = products.filter((x) => x.cat_id === p.cat_id && x.id !== p.id).slice(0, 4);
  const directHref = wa(`السلام عليكم ${shop.name}! أرغب في طلب: ${p.name} (${money(p.price)}).`);
  return `
<div class="wrap">
  <nav class="crumbs" aria-label="مسار التصفح"><a href="#/">الرئيسية</a> / <a href="#/" data-scroll="collection">${esc(cat?.name || 'التشكيلة')}</a></nav>
  <article class="product">
    <div class="product__media" data-gallery>
      <div class="product__img">
        <img data-main-img src="${esc(p.photos[0])}" alt="${esc(`${p.name} — أمام`)}" width="600" height="750">
        <span class="badges">${pct ? `<span class="badge badge--sale">-${pct}%</span>` : ''}${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}</span>
        <button class="zoombtn" type="button" data-zoom aria-label="تكبير الصورة">${icon('zoom')}</button>
        <button class="galbtn galbtn--prev" type="button" data-prev aria-label="الصورة السابقة">${icon('prev')}</button>
        <button class="galbtn galbtn--next" type="button" data-next aria-label="الصورة التالية">${icon('next')}</button>
        <span class="galcount" data-gal-count>1 / ${p.photos.length}</span>
      </div>
      <div class="thumbs" role="group" aria-label="زوايا العرض">${p.photos.map((src, i) => `<button class="thumb" type="button" data-thumb="${i}" data-src="${esc(src)}" data-alt="${esc(`${p.name} — ${angleLabel(src, i)}`)}" aria-pressed="${i === 0 ? 'true' : 'false'}"><img src="${esc(src)}" alt="" width="160" height="200" loading="lazy"><span>${esc(angleLabel(src, i))}</span></button>`).join('')}</div>
    </div>
    <form class="product__info" id="prod-form" data-product="${esc(p.slug)}">
      <p class="stock"><i class="stock__dot" aria-hidden="true"></i> متوفر في المخزون · توصيل 24 ساعة في الدار البيضاء والمحمدية</p>
      <div class="product__head">
        <div><h1>${esc(p.name)}</h1>${priceHtml(p)}</div>
        <div class="product__util">
          <button class="iconbtn" type="button" data-wish-toggle="${esc(p.slug)}" aria-pressed="false" aria-label="حفظ في المفضلة">${icon('heart')}</button>
          <button class="iconbtn" type="button" data-share aria-label="مشاركة المنتج">${icon('share')}</button>
        </div>
      </div>
      <p class="descr">${esc(p.descr)}</p>
      <fieldset class="opts opts--size">
        <legend><span>المقاس</span><button class="linkbtn" type="button" data-open-modal="size-guide">${icon('ruler')} دليل المقاسات</button></legend>
        <div class="opts__grid">${p.sizes.map((v, i) => `<label><input type="radio" name="size" value="${esc(v)}"${i === 0 ? ' checked' : ''}><span>${esc(v)}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset class="opts opts--color">
        <legend>اللون</legend>
        <div class="opts__wrap">${p.colors.map((v, i) => `<label><input type="radio" name="color" value="${esc(v)}"${i === 0 ? ' checked' : ''}><span><i class="sw sw--${esc(swatchKey(v))}" aria-hidden="true"></i>${esc(v)}</span></label>`).join('')}</div>
      </fieldset>
      <div class="qtyrow">
        <span class="qtyrow__lbl">الكمية</span>
        <div class="stepper">
          <button type="button" data-qty-step="-1" aria-label="إنقاص الكمية">−</button>
          <input type="number" name="qty" value="1" min="1" max="20" inputmode="numeric" aria-label="الكمية">
          <button type="button" data-qty-step="1" aria-label="زيادة الكمية">+</button>
        </div>
      </div>
      <div class="cta-row">
        <button class="btn btn--sm" type="submit" data-add>${icon('bag')} <span>أضيفي للسلة</span></button>
        <a class="btn btn--sm btn--wa-soft" data-direct href="${esc(directHref)}" rel="noopener">${icon('wa')} <span>واتساب</span></a>
      </div>
      <ul class="perks">
        <li>${icon('check')} توصيل في الدار البيضاء والمحمدية خلال 24 ساعة</li>
        <li>${icon('check')} توصيل مجاني ابتداءً من 350 د.م.</li>
        <li>${icon('check')} الدفع عند الاستلام واستبدال سهل خلال 7 أيام</li>
      </ul>
      <details class="acc"><summary>العناية والتوصيل</summary><p>غسيل لطيف بدرجة 30° وكي بالبخار الخفيف. ${esc(shop.delivery)}</p></details>
    </form>
  </article>
  ${related.length ? `<section class="related"><h2>قطع قد تعجبك أيضاً</h2><ul class="grid">${related.map((r) => cardHtml(r)).join('')}</ul></section>` : ''}
</div>
<div class="sticky-cta" aria-label="طلب سريع">
  <div class="sticky-cta__price">${priceHtml(p)}</div>
  <div class="sticky-cta__btns">
    <button class="btn btn--xs" type="submit" form="prod-form" data-add-sticky>${icon('bag')} السلة</button>
    <a class="btn btn--xs btn--wa-soft" data-direct-sticky href="${esc(directHref)}" rel="noopener">${icon('wa')} واتساب</a>
  </div>
</div>
<div class="lightbox" id="lightbox" hidden role="dialog" aria-modal="true" aria-label="عرض مكبر">
  <button class="lightbox__close iconbtn" type="button" data-close-lb aria-label="إغلاق العرض المكبر">${icon('close')}</button>
  <button class="galbtn galbtn--prev" type="button" data-lb-prev aria-label="الصورة السابقة">${icon('prev')}</button>
  <button class="galbtn galbtn--next" type="button" data-lb-next aria-label="الصورة التالية">${icon('next')}</button>
  <figure class="lightbox__fig"><img data-lb-img src="${esc(p.photos[0])}" alt="${esc(p.name)}"><figcaption data-lb-cap>أمام</figcaption></figure>
</div>`;
}

// ---- shared cart / wish / recent / overlay controllers ----
const cartTotal = () => cart.reduce((n, x) => n + x.qty * x.price, 0);
function cartWaLink() {
  const mode = $('input[name=mode]:checked')?.value || '';
  const name = $('[data-buyer]')?.value.trim() || '', city = $('[data-city]')?.value.trim() || '';
  const lines = [
    `السلام عليكم ${shop.name}! أرغب في طلب:`,
    ...cart.map((x) => `• ${x.qty} × ${x.label} : ${money(x.qty * x.price)}`),
    `المجموع : ${money(cartTotal())}`,
    '',
    mode + (city ? ` (${city})` : ''),
  ];
  if (name) lines.push(`الاسم : ${name}`);
  return wa(lines.join('\n'));
}

function renderCart() {
  const count = cart.reduce((n, x) => n + x.qty, 0);
  const sum = cartTotal();
  $$('[data-count]').forEach((el) => { el.textContent = count; el.hidden = !count; });
  const empty = $('[data-empty]'), foot = $('[data-foot]');
  if (empty) empty.hidden = count > 0;
  if (foot) foot.hidden = !count;
  if ($('[data-total]')) $('[data-total]').textContent = money(sum);
  const shipBox = $('[data-ship-box]');
  if (shipBox) {
    shipBox.hidden = !count;
    $('[data-ship-bar]').value = Math.min(shop.freeShipCents, sum);
    const rem = Math.max(0, shop.freeShipCents - sum);
    $('[data-ship-msg]').textContent = rem === 0 ? 'التوصيل المجاني متاح لطلبك!' : `أضيفي ${money(rem)} للحصول على التوصيل المجاني`;
  }
  const ul = $('[data-lines]');
  if (ul) ul.replaceChildren(...cart.map((x) => {
    const li = document.createElement('li');
    const img = document.createElement('img'); img.className = 'lineimg'; img.src = x.img; img.alt = '';
    const nm = document.createElement('p'); nm.textContent = x.label;
    const pr = document.createElement('p'); pr.className = 'lineprice'; pr.dir = 'rtl'; pr.textContent = money(x.qty * x.price);
    const qty = document.createElement('div'); qty.className = 'qty';
    const mk = (txt, d) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.addEventListener('click', () => { x.qty = Math.min(20, x.qty + d); cart = cart.filter((k) => k.qty > 0); saveJSON('shop-cart', cart); renderCart(); }); return b; };
    const n = document.createElement('span'); n.textContent = x.qty;
    qty.append(mk('−', -1), n, mk('+', 1));
    li.append(img, nm, pr, qty);
    return li;
  }));
  if ($('[data-send]')) $('[data-send]').href = cartWaLink();
}

function renderWish() {
  const slugs = new Set(wish.map((x) => x.slug));
  $$('[data-wish-count]').forEach((el) => { el.textContent = wish.length; el.hidden = !wish.length; });
  $$('[data-wish-toggle]').forEach((btn) => btn.setAttribute('aria-pressed', String(slugs.has(btn.dataset.wishToggle))));
  const empty = $('[data-wish-empty]'), ul = $('[data-wish-list]');
  if (empty) empty.hidden = wish.length > 0;
  if (ul) ul.replaceChildren(...wish.map((x) => {
    const li = document.createElement('li');
    const img = document.createElement('img'); img.src = x.img; img.alt = x.name;
    const a = document.createElement('a'); a.href = `#/p/${x.slug}`; a.addEventListener('click', closeOverlays);
    const st = document.createElement('strong'); st.textContent = x.name;
    const pr = document.createElement('span'); pr.className = 'price'; pr.dir = 'rtl'; pr.textContent = money(x.price);
    a.append(st, pr);
    const del = document.createElement('button'); del.type = 'button'; del.className = 'iconbtn'; del.textContent = '×';
    del.addEventListener('click', () => { wish = wish.filter((w) => w.slug !== x.slug); saveJSON('shop-wish', wish); renderWish(); });
    li.append(img, a, del);
    return li;
  }));
}

function recordRecent(p) {
  recent = [{ slug: p.slug, name: p.name, price: p.price, img: p.photos[0] }, ...recent.filter((x) => x.slug !== p.slug)].slice(0, 6);
  saveJSON('shop-recent', recent);
}

function renderRecent() {
  const sec = $('[data-recent-sec]'), ul = $('[data-recent-list]');
  if (!sec || !ul) return;
  sec.hidden = !recent.length;
  ul.replaceChildren(...recent.map((x) => {
    const li = document.createElement('li');
    const a = document.createElement('a'); a.href = `#/p/${x.slug}`;
    const img = document.createElement('img'); img.src = x.img; img.alt = x.name; img.loading = 'lazy';
    const st = document.createElement('strong'); st.textContent = x.name;
    const pr = document.createElement('span'); pr.className = 'price'; pr.dir = 'rtl'; pr.textContent = money(x.price);
    a.append(img, st, pr); li.append(a); return li;
  }));
}

function closeOverlays() {
  [$('#cart'), $('#wish'), $('#size-guide'), $('#quick-view'), $('#lightbox')].forEach((el) => { if (el) el.hidden = true; });
  rootEl.classList.remove('locked');
}
function openOverlay(el) {
  if (!el) return;
  el.hidden = false; rootEl.classList.add('locked');
}

function addToCart(p, size, color, qty = 1) {
  const opts = [size && `مقاس ${size}`, color].filter(Boolean);
  const label = p.name + (opts.length ? ` (${opts.join('، ')})` : '');
  const id = [p.slug, size, color].join('|');
  const existing = cart.find((x) => x.id === id);
  if (existing) existing.qty = Math.min(20, existing.qty + qty);
  else cart.push({ id, label, price: p.price, qty, img: p.photos[0] });
  saveJSON('shop-cart', cart); renderCart(); toast('تمت الإضافة إلى السلة');
}

let qvProd = null;
function openQuickView(p) {
  qvProd = p;
  recordRecent(p); renderRecent();
  const qv = $('#quick-view'), main = $('[data-qv-img]', qv);
  main.src = p.photos[0]; main.alt = p.name;
  $('[data-qv-name]', qv).textContent = p.name;
  $('[data-qv-descr]', qv).textContent = p.descr;
  const more = $('[data-qv-link]', qv); more.href = `#/p/${p.slug}`; more.onclick = closeOverlays;
  $('[data-qv-price]', qv).innerHTML = priceHtml(p);
  const th = $('[data-qv-thumbs]', qv);
  th.replaceChildren(...p.photos.map((src, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', String(i === 0));
    b.innerHTML = `<img src="${esc(src)}" alt="">`;
    b.addEventListener('click', () => { main.src = src; $$('button', th).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
    return b;
  }));
  $('[data-qv-sizes]', qv).innerHTML = `<fieldset class="opts opts--size"><legend>المقاس</legend><div class="opts__grid">${p.sizes.map((v, i) => `<label><input type="radio" name="size" value="${esc(v)}"${i === 0 ? ' checked' : ''}><span>${esc(v)}</span></label>`).join('')}</div></fieldset>`;
  $('[data-qv-colors]', qv).innerHTML = `<fieldset class="opts opts--color"><legend>اللون</legend><div class="opts__wrap">${p.colors.map((v, i) => `<label><input type="radio" name="color" value="${esc(v)}"${i === 0 ? ' checked' : ''}><span><i class="sw sw--${esc(swatchKey(v))}" aria-hidden="true"></i>${esc(v)}</span></label>`).join('')}</div></fieldset>`;
  const syncWa = () => {
    const f = new FormData($('[data-qv-form]', qv));
    const opts = [f.get('size') && `مقاس ${f.get('size')}`, f.get('color')].filter(Boolean);
    $('[data-qv-wa]', qv).href = wa(`السلام عليكم ${shop.name}! أرغب في طلب: 1 × ${p.name} (${opts.join('، ')})، ${money(p.price)}.`);
  };
  $('[data-qv-form]', qv).oninput = syncWa;
  $('[data-qv-form]', qv).onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    addToCart(p, f.get('size'), f.get('color'), 1);
    closeOverlays();
  };
  syncWa();
  openOverlay(qv);
}

// ---- mount & bind current view ----
function bindView(currentProd) {
  $$('[data-close-overlay]').forEach((b) => b.addEventListener('click', closeOverlays));
  $('[data-open-cart]')?.addEventListener('click', () => { renderCart(); openOverlay($('#cart')); });
  $('[data-open-wish]')?.addEventListener('click', () => { renderWish(); openOverlay($('#wish')); });
  $$('[data-open-modal]').forEach((b) => b.addEventListener('click', () => openOverlay($('#' + b.dataset.openModal))));
  $$('#cart input').forEach((i) => i.addEventListener('input', () => { $('[data-send]').href = cartWaLink(); }));

  $$('[data-scroll]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.dataset.scroll;
    const target = document.getElementById(id);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    else setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60);
  }));
  $('[data-focus-search]')?.addEventListener('click', (e) => {
    const inp = $('[data-search-input]');
    if (inp) { e.preventDefault(); inp.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => inp.focus(), 220); }
    else setTimeout(() => $('[data-search-input]')?.focus(), 80);
  });

  $$('[data-wish-toggle]').forEach((b) => b.addEventListener('click', () => {
    const p = products.find((x) => x.slug === b.dataset.wishToggle);
    if (!p) return;
    if (wish.some((x) => x.slug === p.slug)) { wish = wish.filter((x) => x.slug !== p.slug); toast('تمت الإزالة من المفضلة'); }
    else { wish.unshift({ slug: p.slug, name: p.name, price: p.price, img: p.photos[0] }); toast('تم الحفظ في المفضلة'); }
    saveJSON('shop-wish', wish); renderWish();
  }));
  $$('[data-qv-slug]').forEach((b) => b.addEventListener('click', () => {
    const p = products.find((x) => x.slug === b.dataset.qvSlug);
    if (p) openQuickView(p);
  }));

  // home filters
  const grid = $('[data-grid]');
  if (grid && !currentProd) {
    const cards = $$('.card', grid);
    const searchIn = $('[data-search-input]'), sortSel = $('[data-sort]');
    const priceCap = $('[data-price-cap]'), priceCapLbl = $('[data-price-cap-lbl]');
    let activeCat = '', activeSize = '', query = '', maxCents = Number(priceCap?.value || 300) * 100;
    const apply = () => {
      const q = query.trim().toLowerCase();
      let list = cards.filter((c) => (!activeCat || c.dataset.cat === activeCat) && (!activeSize || (c.dataset.sizes || '').split('|').includes(activeSize)) && Number(c.dataset.price) <= maxCents && (!q || (c.dataset.search || '').includes(q)));
      const s = sortSel?.value || 'featured';
      if (s === 'price-asc') list.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
      else if (s === 'price-desc') list.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
      else if (s === 'promo') list.sort((a, b) => (Number(b.dataset.old) > Number(b.dataset.price) ? 1 : 0) - (Number(a.dataset.old) > Number(a.dataset.price) ? 1 : 0));
      else list = cards.filter((c) => list.includes(c));
      const vis = new Set(list);
      cards.forEach((c) => { c.hidden = !vis.has(c); });
      list.forEach((c) => grid.appendChild(c));
      if ($('[data-shown]')) $('[data-shown]').textContent = list.length;
      if ($('[data-nores]')) $('[data-nores]').hidden = list.length > 0;
    };
    $$('[data-filter]').forEach((b) => b.addEventListener('click', () => { $$('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); activeCat = b.dataset.filter || ''; apply(); }));
    $$('[data-size-filter]').forEach((b) => b.addEventListener('click', () => { $$('[data-size-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); activeSize = b.dataset.sizeFilter || ''; apply(); }));
    priceCap?.addEventListener('input', () => { maxCents = Number(priceCap.value) * 100; if (priceCapLbl) priceCapLbl.textContent = `${priceCap.value} د.م.`; apply(); });
    searchIn?.addEventListener('input', () => { query = searchIn.value; apply(); });
    sortSel?.addEventListener('change', apply);
    $('[data-reset-filters]')?.addEventListener('click', () => {
      activeCat = ''; activeSize = ''; query = '';
      if (searchIn) searchIn.value = '';
      if (sortSel) sortSel.value = 'featured';
      if (priceCap) { priceCap.value = priceCap.max; maxCents = Number(priceCap.max) * 100; if (priceCapLbl) priceCapLbl.textContent = `${priceCap.max} د.م.`; }
      $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(!b.dataset.filter)));
      $$('[data-size-filter]').forEach((b) => b.setAttribute('aria-pressed', String(!b.dataset.sizeFilter)));
      apply();
    });
  }

  // product gallery + form
  if (currentProd) {
    recordRecent(currentProd);
    const gal = $('[data-gallery]'), mainImg = $('[data-main-img]', gal), thumbs = $$('[data-thumb]', gal);
    const lb = $('#lightbox'), lbImg = $('[data-lb-img]'), lbCap = $('[data-lb-cap]'), counter = $('[data-gal-count]', gal);
    let idx = 0;
    const show = (i) => {
      idx = (i + thumbs.length) % thumbs.length;
      const t = thumbs[idx];
      mainImg.src = t.dataset.src; mainImg.alt = t.dataset.alt;
      if (lbImg) { lbImg.src = t.dataset.src; lbImg.alt = t.dataset.alt; }
      if (lbCap) lbCap.textContent = `${t.textContent.trim()} (${idx + 1}/${thumbs.length})`;
      thumbs.forEach((b, k) => b.setAttribute('aria-pressed', String(k === idx)));
      if (counter) counter.textContent = `${idx + 1} / ${thumbs.length}`;
    };
    thumbs.forEach((b, i) => b.addEventListener('click', () => show(i)));
    $('[data-prev]', gal)?.addEventListener('click', () => show(idx - 1));
    $('[data-next]', gal)?.addEventListener('click', () => show(idx + 1));
    $('[data-lb-prev]')?.addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]')?.addEventListener('click', () => show(idx + 1));
    let sx = 0, sy = 0;
    $('.product__img', gal)?.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    $('.product__img', gal)?.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx > 0 ? 1 : -1));
    }, { passive: true });
    const openLb = () => { show(idx); openOverlay(lb); };
    mainImg.addEventListener('click', openLb);
    $('[data-zoom]', gal)?.addEventListener('click', openLb);
    $('[data-close-lb]')?.addEventListener('click', closeOverlays);
    lb?.addEventListener('click', (e) => { if (e.target === lb) closeOverlays(); });

    const form = $('#prod-form'), qtyIn = $('input[name=qty]', form);
    $$('[data-qty-step]', form).forEach((b) => b.addEventListener('click', () => {
      qtyIn.value = Math.max(1, Math.min(20, (parseInt(qtyIn.value) || 1) + Number(b.dataset.qtyStep)));
      form.dispatchEvent(new Event('input', { bubbles: true }));
    }));
    $('[data-share]', form)?.addEventListener('click', async () => {
      try {
        if (navigator.share) await navigator.share({ title: currentProd.name, url: location.href });
        else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); toast('تم نسخ الرابط'); }
      } catch {}
    });
    const syncDirect = () => {
      const f = new FormData(form);
      const qty = Math.max(1, Math.min(20, parseInt(f.get('qty')) || 1));
      const opts = [f.get('size') && `مقاس ${f.get('size')}`, f.get('color')].filter(Boolean);
      const href = wa(`السلام عليكم ${shop.name}! أرغب في طلب: ${qty} × ${currentProd.name} (${opts.join('، ')})، ${money(qty * currentProd.price)}.`);
      [$('[data-direct]'), $('[data-direct-sticky]')].filter(Boolean).forEach((a) => { a.href = href; });
    };
    form.addEventListener('input', syncDirect);
    syncDirect();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const qty = Math.max(1, Math.min(20, parseInt(f.get('qty')) || 1));
      addToCart(currentProd, f.get('size'), f.get('color'), qty);
      [$('[data-add]'), $('[data-add-sticky]')].filter(Boolean).forEach((b) => { b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1000); });
    });
  }

  renderCart(); renderWish(); renderRecent();
}

function renderRoute() {
  const hash = location.hash || '#/';
  const m = /^#\/p\/([a-z0-9-]+)$/i.exec(hash);
  const prod = m && products.find((x) => x.slug === m[1]);
  document.body.className = prod ? 'page-product' : '';
  $('#app').innerHTML = shellHtml(prod ? productHtml(prod) : homeHtml());
  bindView(prod || null);
  scrollTo(0, 0);
}

addEventListener('hashchange', renderRoute);
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOverlays(); });
renderRoute();
