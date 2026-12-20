/* دُكّانة — app core: photos, state, components, storefront views. */
(function () {
  'use strict';

  /* ---------------- helpers ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => (Math.round(n * 100) / 100).toFixed(2) + '\u00A0ج.م';
  const num = (n) => (Math.round(n * 100) / 100).toFixed(2);

  /* ---------------- photography (one sprite, 8 × 9 tiles) ---------------- */
  const COLS = 8, ROWS = 9;
  function ph(p, cls) {
    const i = PRODUCTS.indexOf(p);
    const c = i % COLS, r = Math.floor(i / COLS);
    const x = (c / (COLS - 1)) * 100, y = (r / (ROWS - 1)) * 100;
    return `<div class="ph ${cls || ''}" style="background-position:${x.toFixed(3)}% ${y.toFixed(3)}%" role="img" aria-label="${esc(p.name)}"></div>`;
  }

  /* ---------------- icons ---------------- */
  const ICON = {
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9.5 21v-6h5v6"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
    receipt: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.4 7-6.4s7 2.5 7 6.4"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 13l4.5 4.5L19 7"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
    leaf: '<svg viewBox="0 0 24 24"><path d="M20 4C10 4 4 9 4 17c0 1 0 2 1 3 8 0 15-5 15-16z"/><path d="M6 18c3-4 7-7 11-9"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 2"/></svg>',
    cash: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="11" rx="2"/><circle cx="12" cy="12.5" r="2.4"/></svg>',
    box: '<svg viewBox="0 0 24 24"><path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M5 20V9M12 20V5M19 20v-7"/></svg>',
    basket: '<svg viewBox="0 0 24 24"><path d="M4 10h16l-2 9a2 2 0 0 1-2 1.6H8A2 2 0 0 1 6 19z"/><path d="M8 10l3-5M16 10l-3-5"/></svg>',
    bagEmpty: '<svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M10 13h4"/></svg>'
  };

  /* ---------------- state ---------------- */
  const KEY = 'dokkana.v2';
  const seedStock = (id) => {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
    return 9 + (h % 23);
  };
  const db = {
    cart: {}, orders: [], inv: {}, promo: null, slot: 'express', pay: 'cod', seq: 1042, q: '',
    address: { name: '', phone: '', area: 'التجمع الخامس', street: '', building: '', notes: '' }
  };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const s = JSON.parse(raw); Object.keys(db).forEach((k) => { if (s[k] !== undefined) db[k] = s[k]; }); }
  } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }

  const prod = (id) => PRODUCTS.filter((p) => p.id === id)[0];
  function invOf(id) {
    if (!db.inv[id]) db.inv[id] = { price: prod(id).price, stock: seedStock(id), off: false };
    return db.inv[id];
  }
  const priceOf = (id) => invOf(id).price;
  const available = (id) => { const i = invOf(id); return !i.off && i.stock > 0; };
  const cartCount = () => Object.keys(db.cart).reduce((n, id) => n + (db.cart[id] || 0), 0);
  const cartLines = () => Object.keys(db.cart).filter((id) => db.cart[id] > 0 && prod(id)).map((id) => ({ p: prod(id), q: db.cart[id], price: priceOf(id) }));

  function promoDiscount(sub) {
    const pr = PROMOS.filter((p) => p.code === db.promo)[0];
    if (!pr) return 0;
    if (pr.kind === 'pct') return Math.min(pr.max || 1e9, sub * pr.value / 100);
    if (pr.code === 'FRESH10') return cartLines().some((l) => l.p.cat === 'produce') ? pr.value : 0;
    return pr.value;
  }
  function totals() {
    const lines = cartLines();
    const sub = lines.reduce((n, l) => n + l.price * l.q, 0);
    const fee = sub === 0 || sub >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
    const disc = Math.min(sub, promoDiscount(sub));
    return { lines, sub, fee, disc, count: cartCount(), total: Math.max(0, sub - disc) + fee };
  }

  function add(id, n) {
    n = n || 1;
    if (!available(id)) { toast('الصنف ده خلص من المخزن'); return; }
    const inv = invOf(id);
    const q = (db.cart[id] || 0) + n;
    if (q > inv.stock) { toast('المتاح من الصنف ده ' + inv.stock + ' بس'); return; }
    db.cart[id] = q; save(); render(); toast('اتضاف للسلة');
  }
  function dec(id) {
    const q = (db.cart[id] || 0) - 1;
    if (q <= 0) delete db.cart[id]; else db.cart[id] = q;
    save(); render();
  }

  /* ---------------- delivery slots ---------------- */
  function h12(h) { const s = h % 12 || 12; return s + ':00 ' + (h < 12 ? 'ص' : 'م'); }
  function slots() {
    const now = new Date();
    const out = [{ id: 'express', label: 'أسرع وقت', sub: 'خلال ٣٠–٤٥ دقيقة', day: 'النهاردة' }];
    for (let h = 10; h <= 20; h += 2) if (h >= now.getHours() + 2) out.push({ id: 't' + h, label: h12(h) + ' – ' + h12(h + 2), sub: 'النهاردة', day: 'النهاردة' });
    [10, 12, 16, 18].forEach((h) => out.push({ id: 'm' + h, label: h12(h) + ' – ' + h12(h + 2), sub: 'بكرة', day: 'بكرة' }));
    return out.slice(0, 9);
  }
  const slotOf = (id) => slots().filter((s) => s.id === id)[0] || slots()[0];

  /* ---------------- toast ---------------- */
  let toastT = null;
  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg; el.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('on'), 1800);
  }

  /* ---------------- components ---------------- */
  const addBtn = (id, off) => `<button class="add ${off ? 'off' : ''}" data-act="add" data-id="${id}" aria-label="أضف للسلة" ${off ? 'disabled' : ''}>${ICON.plus}</button>`;
  const stepper = (id, q) => `<div class="stepper"><button data-act="dec" data-id="${id}" aria-label="قلل">−</button><b class="num">${q}</b><button data-act="inc" data-id="${id}" aria-label="زود">+</button></div>`;

  function pcard(p) {
    const inv = invOf(p.id), q = db.cart[p.id] || 0, oos = !available(p.id);
    const off = p.old > 0 && inv.price < p.old ? Math.round((1 - inv.price / p.old) * 100) : 0;
    return `<article class="pcard">
      <a href="#/p/${p.id}" style="position:relative;display:block">
        ${ph(p)}
        ${off ? `<span class="tag">${off}٪</span>` : ''}
        ${oos ? '<span class="sold">خلص</span>' : ''}
      </a>
      <div class="body">
        <a class="nm" href="#/p/${p.id}">${esc(p.name)}</a>
        <span class="un">${esc(p.unit)}</span>
        <div class="foot">
          <div class="price"><b class="num">${money(inv.price)}</b>${off ? `<s class="num">${money(p.old)}</s>` : ''}</div>
          ${oos ? addBtn(p.id, true) : q > 0 ? stepper(p.id, q) : addBtn(p.id)}
        </div>
      </div>
    </article>`;
  }

  function header() {
    const a = db.address;
    const line = a.street ? a.street + '، ' + a.area : 'اختاري عنوان التوصيل — ' + a.area;
    const n = cartCount();
    return `<header class="hdr"><div class="hdr-in">
      <div class="hdr-top">
        <a class="loc" href="#/account">
          <span class="loc-ico">${ICON.pin}</span>
          <span class="loc-tx"><b>التوصيل إلى</b><span>${esc(line)}</span></span>
        </a>
        <a class="hdr-btn" href="#/cart" aria-label="السلة">${ICON.bag}${n ? `<span class="cnt num">${n}</span>` : ''}</a>
      </div>
      <a class="search" href="#/search">${ICON.search}<span style="font-size:13.5px;color:#9AA69F">دوّري على منتج: لبن، طماطم، عيش…</span></a>
    </div></header>`;
  }

  function nav(tab) {
    const item = (k, href, label, ico, extra) => `<a class="${tab === k ? 'on' : ''}" href="${href}">${ico}<span>${label}</span>${extra || ''}</a>`;
    const n = cartCount();
    return `<nav class="nav">
      ${item('home', '#/', 'الرئيسية', ICON.home)}
      ${item('cats', '#/c/produce', 'الأقسام', ICON.grid)}
      ${item('cart', '#/cart', 'السلة', ICON.bag, n ? `<span class="badge num">${n}</span>` : '')}
      ${item('orders', '#/orders', 'طلباتي', ICON.receipt)}
      ${item('account', '#/account', 'حسابي', ICON.user)}
    </nav>`;
  }

  function cartbar() {
    const t = totals();
    if (!t.count) return '';
    return `<div class="cartbar"><a href="#/cart">
      <span class="n num">${t.count}</span>
      <span class="t"><b class="num">${money(t.sub)}</b><span>${t.fee ? '+ ' + money(t.fee) + ' توصيل' : 'توصيل مجاني'}</span></span>
      <span class="go">السلة</span>
    </a></div>`;
  }

  function shell(inner, opt) {
    opt = opt || {};
    return `${opt.top === false ? '' : header()}<main class="view">${inner}</main>${opt.cart === false ? '' : cartbar()}${opt.nav === false ? '' : nav(opt.tab || 'home')}`;
  }

  function pageHead(title, back) {
    return `<div class="page-hd"><a class="back" href="${back || '#/'}" aria-label="رجوع">${ICON.back}</a><h1>${esc(title)}</h1></div>`;
  }

  function emptyState(icon, title, text, cta, href) {
    return `<div class="empty"><div class="art">${icon}</div><b>${title}</b><p>${text}</p>${cta ? `<a class="btn" href="${href}">${cta}</a>` : ''}</div>`;
  }

  /* ---------------- views ---------------- */
  function viewHome() {
    const best = PRODUCTS.slice().sort((a, b) => b.pop - a.pop).slice(0, 10);
    const deals = PRODUCTS.filter((p) => p.old > invOf(p.id).price).slice(0, 10);
    const cats = CATS.map((c) => {
      const rep = PRODUCTS.filter((p) => p.cat === c.id)[0];
      return `<a class="cat-tile" href="#/c/${c.id}">${ph(rep)}<span>${c.name}</span></a>`;
    }).join('');

    const sections = ['produce', 'dairy', 'bakery', 'meat'].map((cid) => {
      const c = CATS.filter((x) => x.id === cid)[0];
      const items = PRODUCTS.filter((p) => p.cat === cid).sort((a, b) => b.pop - a.pop).slice(0, 4);
      return `<section class="sec page">
        <div class="sec-hd"><h2>${c.name}</h2><a href="#/c/${cid}">شوف الكل ${ICON.next}</a></div>
        <div class="grid2">${items.map(pcard).join('')}</div>
      </section>`;
    }).join('');

    return shell(`
      <div class="page" style="padding-top:14px">
        <button class="hero" data-act="usepromo" data-code="WELCOME20">
          <span>
            <span class="kick">أول طلب</span>
            <b>خصم ٢٠٪ لحد ٥٠ ج.م</b>
            <p>كود WELCOME20 عند الدفع</p>
          </span>
          <span class="cta">فعّلي الكود</span>
        </button>
        <div class="chips">
          <span class="chip">${ICON.clock} توصيل ٣٠–٤٥ دقيقة</span>
          <span class="chip">${ICON.leaf} خضار تتقطف كل يوم</span>
          <span class="chip">${ICON.cash} دفع عند الاستلام</span>
        </div>
      </div>

      <section class="sec page">
        <div class="sec-hd"><h2>الأقسام</h2><a href="#/c/produce">كل المنتجات ${ICON.next}</a></div>
        <div class="cat-grid">${cats}</div>
      </section>

      ${deals.length ? `<section class="sec page">
        <div class="sec-hd"><h2>عروض النهاردة</h2><span class="tiny muted">أسعار أقل من المعتاد</span></div>
        <div class="rail">${deals.map(pcard).join('')}</div>
      </section>` : ''}

      <section class="sec page">
        <div class="sec-hd"><h2>الأكثر مبيعاً</h2><span class="tiny muted">بيتكرر طلبه كل أسبوع</span></div>
        <div class="rail">${best.map(pcard).join('')}</div>
      </section>

      ${sections}

      <section class="sec page">
        <div class="card" style="display:flex;flex-direction:column;gap:12px">
          <div class="row"><span class="small muted">توصيل داخل التجمع والمعادي في ٣٠–٤٥ دقيقة</span>${ICON.truck}</div>
          <div class="row"><span class="small muted">خضار وفاكهة من سوق العبور كل صباح</span>${ICON.leaf}</div>
          <div class="row"><span class="small muted">دفع كاش عند الاستلام أو محفظة إلكترونية</span>${ICON.cash}</div>
        </div>
        <p class="tiny muted" style="text-align:center;margin:16px 0 6px">دُكّانة — نسخة تجريبية. الأسعار والمنتجات للعرض فقط.</p>
      </section>`, { tab: 'home' });
  }

  function viewCat(cid) {
    const c = CATS.filter((x) => x.id === cid)[0] || CATS[0];
    const items = PRODUCTS.filter((p) => p.cat === c.id).sort((a, b) => b.pop - a.pop);
    return shell(`
      ${pageHead(c.name)}
      <div class="chips" style="padding:4px 16px 10px">
        ${CATS.map((x) => `<a class="chip" href="#/c/${x.id}" style="${x.id === c.id ? 'background:var(--brand);color:#fff;border-color:var(--brand)' : ''}">${x.name}</a>`).join('')}
      </div>
      <section class="page">
        <div class="sec-hd"><h2>${items.length} صنف</h2><span class="tiny muted">الأسعار شاملة الضريبة</span></div>
        <div class="grid2">${items.map(pcard).join('')}</div>
      </section>`, { tab: 'cats' });
  }

  function viewSearch() {
    const q = (db.q || '').trim();
    const list = q ? PRODUCTS.filter((p) => (p.name + ' ' + p.unit + ' ' + p.desc).indexOf(q) > -1) : [];
    const sugg = ['لبن', 'عيش', 'طماطم', 'فراخ', 'أرز', 'شاي', 'جبنة', 'بيض'];
    return shell(`
      <div class="page-hd" style="padding-bottom:8px">
        <a class="back" href="#/" aria-label="رجوع">${ICON.back}</a>
        <div class="search" style="margin:0;flex:1;height:44px">
          ${ICON.search}
          <input id="q" value="${esc(q)}" placeholder="دوّري على منتج" autocomplete="off">
          ${q ? '<button class="clear tiny" data-act="clearq" style="color:var(--muted)">مسح</button>' : ''}
        </div>
      </div>
      <section class="page" id="results">${resultsHtml(q, list, sugg)}</section>`, { tab: 'home', cart: true });
  }

  function resultsHtml(q, list, sugg) {
    if (!q) return `<div class="sec-hd"><h2>الأكثر بحثاً</h2></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">${sugg.map((s) => `<button class="chip" data-act="sugg" data-q="${s}">${s}</button>`).join('')}</div>`;
    if (!list.length) return emptyState(ICON.search, 'مفيش نتائج لـ«' + esc(q) + '»', 'جرّبي كلمة تانية زي «لبن» أو «عيش» أو شوفي الأقسام', 'كل الأقسام', '#/c/produce');
    return `<div class="sec-hd"><h2>${list.length} نتيجة</h2></div><div class="grid2">${list.map(pcard).join('')}</div>`;
  }

  function viewProduct(pid) {
    const p = prod(pid);
    if (!p) return shell(emptyState(ICON.box, 'الصنف مش موجود', 'يمكن اتشال من المتجر', 'رجوع للرئيسية', '#/'));
    const inv = invOf(p.id), q = db.cart[p.id] || 0, oos = !available(p.id);
    const off = p.old > inv.price ? Math.round((1 - inv.price / p.old) * 100) : 0;
    const rel = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    return shell(`
      <div class="page-hd"><a class="back" href="#/c/${p.cat}" aria-label="رجوع">${ICON.back}</a><h1 style="font-size:14px;font-weight:600;color:var(--muted)">${CATS.filter((c) => c.id === p.cat)[0].name}</h1></div>
      <section class="pdp">
        <div class="pdp-img">${ph(p)}</div>
        <h1>${esc(p.name)}</h1>
        <div class="meta">${esc(p.unit)} · ${CATS.filter((c) => c.id === p.cat)[0].name}</div>
        <div class="price-row"><b class="num">${money(inv.price)}</b>${off ? `<s class="num">${money(p.old)}</s><span class="off">وفّري ${off}٪</span>` : ''}</div>
        <p class="desc">${esc(p.desc)}</p>
        <div class="facts">
          <div class="fact"><span>التوفر</span><b>${oos ? 'خلص مؤقتاً' : 'متاح ' + inv.stock + ' قطعة'}</b></div>
          <div class="fact"><span>التوصيل</span><b>٣٠–٤٥ دقيقة</b></div>
          <div class="fact"><span>الدفع</span><b>كاش عند الاستلام</b></div>
          <div class="fact"><span>الاسترجاع</span><b>لو مش طازة، بنستبدله</b></div>
        </div>
      </section>
      <section class="sec page">
        <div class="sec-hd"><h2>حاجات تشبهه</h2><a href="#/c/${p.cat}">شوف الكل ${ICON.next}</a></div>
        <div class="grid2">${rel.map(pcard).join('')}</div>
      </section>
      <div class="buybar">
        <div class="p"><b class="num">${money(inv.price)}</b><span>${esc(p.unit)}</span></div>
        ${oos ? `<button class="btn off" disabled>خلص مؤقتاً</button>` : q > 0 ? stepper(p.id, q) : `<button class="btn" data-act="add" data-id="${p.id}">أضف للسلة</button>`}
      </div>`, { tab: 'home', cart: false, nav: false });
  }
  /* ---------------- cart & checkout ---------------- */
  const STEPS = [
    { k: 'placed', t: 'تم استلام الطلب', d: 'وصلنا طلبك وبدأنا نجهزه' },
    { k: 'packing', t: 'جاري التجهيز', d: 'بنجهز الطلب من الفرع' },
    { k: 'out', t: 'مع المندوب', d: 'المندوب في الطريق إليك' },
    { k: 'delivered', t: 'تم التوصيل', d: 'وصل الطلب — بالهنا والشفا' }
  ];
  const ST_LABEL = { placed: 'تم الاستلام', packing: 'جاري التجهيز', out: 'مع المندوب', delivered: 'تم التوصيل', cancelled: 'ملغي' };

  function lineHtml(l) {
    return `<div class="line">
      <a href="#/p/${l.p.id}">${ph(l.p)}</a>
      <div class="info"><b>${esc(l.p.name)}</b><span>${esc(l.p.unit)} · <span class="num">${money(l.price)}</span></span></div>
      <div class="right"><span class="p num">${money(l.price * l.q)}</span>${stepper(l.p.id, l.q)}</div>
    </div>`;
  }

  function sumsHtml(t) {
    return `<div class="sums">
      <div class="r"><span>المجموع الفرعي</span><b class="num">${money(t.sub)}</b></div>
      <div class="r"><span>التوصيل</span>${t.fee ? `<b class="num">${money(t.fee)}</b>` : '<b class="free">مجاني</b>'}</div>
      ${t.disc ? `<div class="r"><span>خصم ${db.promo}</span><b class="free num">- ${money(t.disc)}</b></div>` : ''}
      <div class="r total"><span>الإجمالي</span><span class="num">${money(t.total)}</span></div>
    </div>`;
  }

  function viewCart() {
    const t = totals();
    if (!t.count) {
      return shell(pageHead('السلة') + emptyState(ICON.bagEmpty, 'السلة فاضية', 'ابدأي من الأقسام وأضيفي اللي تحتاجيه، وهتلاقيه هنا', 'اتفرجي على المنتجات', '#/'), { tab: 'cart', cart: false });
    }
    return shell(`
      ${pageHead('السلة')}
      <section class="page stack">
        <div class="card" style="padding:16px">${t.lines.map(lineHtml).join('')}</div>

        <div class="card">
          <div class="row" style="margin-bottom:10px"><b class="small">كود الخصم</b><span class="tiny muted">WELCOME20 · FRESH10</span></div>
          <div style="display:flex;gap:8px">
            <input id="promo" value="${esc(db.promo || '')}" placeholder="اكتبي الكود" style="flex:1;min-width:0;padding:11px 13px;border:1px solid var(--line);border-radius:12px;background:#fff;outline:0;font-size:13.5px">
            <button class="btn sm" data-act="applypromo" style="height:44px;padding:0 18px">تطبيق</button>
          </div>
          ${db.promo && !t.disc ? '<p class="err" style="margin-top:8px">الكود مش مطابق لشروط الطلب</p>' : ''}
        </div>

        <div class="card">${sumsHtml(t)}</div>
        <p class="note">${t.sub < FREE_DELIVERY_OVER ? 'زوّدي ' + money(FREE_DELIVERY_OVER - t.sub) + ' وتوصيلك يبقى مجاني' : 'توصيل مجاني على الطلب ده ✓'}</p>

        <div style="padding:6px 0 12px">
          <a class="btn ${t.sub < MIN_ORDER ? 'off' : ''}" href="#/checkout">كمّلي للدفع · <span class="num">${money(t.total)}</span></a>
          ${t.sub < MIN_ORDER ? `<p class="err" style="text-align:center;margin-top:8px">أقل قيمة للطلب ${money(MIN_ORDER)}</p>` : ''}
        </div>
      </section>`, { tab: 'cart', cart: false });
  }

  function addressForm(prefix) {
    const a = db.address;
    return `<div class="stack">
      <div class="f2">
        <div class="field"><label>الاسم</label><input id="${prefix}-name" value="${esc(a.name)}" placeholder="اسمك الكامل"></div>
        <div class="field"><label>الموبايل</label><input id="${prefix}-phone" inputmode="tel" value="${esc(a.phone)}" placeholder="01xxxxxxxxx"></div>
      </div>
      <div class="f2">
        <div class="field"><label>المنطقة</label>
          <select id="${prefix}-area">${['التجمع الخامس', 'التجمع الأول', 'المعادي', 'مدينة نصر', 'الشيخ زايد', 'المهندسين'].map((x) => `<option ${a.area === x ? 'selected' : ''}>${x}</option>`).join('')}</select>
        </div>
        <div class="field"><label>المبنى / الدور</label><input id="${prefix}-building" value="${esc(a.building)}" placeholder="١٢ — الدور ٣"></div>
      </div>
      <div class="field"><label>الشارع والعلامة المميزة</label><input id="${prefix}-street" value="${esc(a.street)}" placeholder="شارع التسعين الشمالي، جنب صيدلية العزبي"></div>
      <div class="field"><label>ملاحظات للمندوب</label><textarea id="${prefix}-notes" placeholder="مثال: كلمني قبل ما توصل">${esc(a.notes)}</textarea></div>
    </div>`;
  }

  function secHead(n, title, hint) {
    return `<div class="row" style="margin-bottom:12px">
      <div style="display:flex;align-items:center;gap:9px">
        <span style="width:22px;height:22px;border-radius:8px;background:var(--brand-100);color:var(--brand-700);font-size:11.5px;font-weight:700;display:grid;place-items:center" class="num">${n}</span>
        <b style="font-size:14px">${title}</b>
      </div>
      ${hint ? `<span class="tiny muted">${hint}</span>` : ''}
    </div>`;
  }

  function viewCheckout() {
    const t = totals();
    if (!t.count) { location.hash = '#/cart'; return ''; }
    const sl = slots();
    return shell(`
      ${pageHead('إتمام الطلب', '#/cart')}
      <section class="page stack" style="padding-bottom:8px">
        <div class="card">${secHead('١', 'عنوان التوصيل', 'يتحفظ لطلباتك الجاية')}${addressForm('ad')}</div>

        <div class="card">${secHead('٢', 'ميعاد التوصيل', 'اختاري الوقت اللي يناسبك')}
          <div class="slot-grid">${sl.map((s) => `<button class="slot ${db.slot === s.id ? 'on' : ''}" data-act="setslot" data-id="${s.id}">
            <b>${s.label}</b><span>${s.day}${s.id === 'express' ? '' : ''}</span></button>`).join('')}</div>
        </div>

        <div class="card">${secHead('٣', 'طريقة الدفع')}
          <button class="opt ${db.pay === 'cod' ? 'on' : ''}" data-act="setpay" data-id="cod"><span class="dot"></span><span class="tx"><b>كاش عند الاستلام</b><span>ادفعي للمندوب لما الطلب يوصل</span></span></button>
          <button class="opt" style="opacity:.6"><span class="dot"></span><span class="tx"><b>محفظة إلكترونية</b><span>قريباً</span></span><span class="soon">قريباً</span></button>
          <button class="opt" style="opacity:.6"><span class="dot"></span><span class="tx"><b>بطاقة بنكية</b><span>قريباً</span></span><span class="soon">قريباً</span></button>
        </div>

        <div class="card">${secHead('٤', 'ملخص الطلب', t.lines.length + ' أصناف')}${sumsHtml(t)}</div>

        <div style="padding:6px 0 14px"><button class="btn" data-act="place">تأكيد الطلب · <span class="num">${money(t.total)}</span></button></div>
      </section>`, { tab: 'cart', cart: false });
  }

  function placeOrder() {
    if ($('#ad-name')) readAddr('ad');
    const a = db.address;
    const errs = [];
    if (!a.name.trim()) errs.push('الاسم');
    if (!/^01\d{9}$/.test((a.phone || '').replace(/\s/g, ''))) errs.push('رقم موبايل صحيح');
    if (!a.street.trim()) errs.push('الشارع');
    if (errs.length) { toast('ناقص: ' + errs.join('، ')); return; }
    const t = totals();
    if (!t.count) return;
    if (t.sub < MIN_ORDER) { toast('أقل قيمة للطلب ' + money(MIN_ORDER)); return; }
    const sl = slotOf(db.slot);
    const now = Date.now();
    const order = {
      id: 'DK-' + (db.seq++), at: now, status: 'placed',
      items: t.lines.map((l) => ({ id: l.p.id, name: l.p.name, unit: l.p.unit, q: l.q, price: l.price })),
      sub: t.sub, fee: t.fee, disc: t.disc, total: t.total, promo: db.promo,
      address: { name: a.name, phone: a.phone, area: a.area, street: a.street, building: a.building, notes: a.notes },
      slot: sl.id, slotLabel: sl.id === 'express' ? 'خلال ٣٠–٤٥ دقيقة' : sl.sub + ' · ' + sl.label,
      pay: db.pay, history: [{ s: 'placed', at: now }]
    };
    t.lines.forEach((l) => { const inv = invOf(l.p.id); inv.stock = Math.max(0, inv.stock - l.q); });
    db.orders.unshift(order);
    db.cart = {}; db.promo = null; db.slot = 'express';
    save();
    location.hash = '#/order/' + order.id + '?new=1';
  }

  /* ---------------- orders ---------------- */
  function viewOrder(id, isNew) {
    const o = db.orders.filter((x) => x.id === id)[0];
    if (!o) return shell(pageHead('الطلب') + emptyState(ICON.receipt, 'الطلب مش موجود', 'يمكن الرابط قديم أو الطلب اتمسح', 'كل طلباتي', '#/orders'), { tab: 'orders' });
    const idx = STEPS.map((s) => s.k).indexOf(o.status);
    const tl = STEPS.map((s, i) => {
      const done = i <= idx && o.status !== 'cancelled';
      const now = i === idx && o.status !== 'cancelled';
      const at = (o.history.filter((h) => h.s === s.k)[0] || {}).at;
      return `<div class="st ${done ? 'done' : ''} ${now ? 'now' : ''}">
        <span class="bul">${ICON.check}</span>
        <div class="tx"><b>${s.t}</b><span>${at ? new Date(at).toLocaleTimeString('ar-EG-u-nu-latn', { hour: '2-digit', minute: '2-digit' }) : s.d}</span></div>
      </div>`;
    }).join('');
    const head = isNew
      ? `<div class="hero-done"><div class="done-ico">${ICON.check}</div><h1>تم استلام طلبك</h1><p>هنبدأ نجهزه حالاً — ${esc(o.slotLabel)}</p><span class="ordno">${o.id}</span></div>`
      : `<div class="hero-done" style="padding-top:18px"><h1 style="font-size:18px">طلب ${o.id}</h1><p>${esc(o.slotLabel)}</p></div>`;

    return shell(`
      ${head}
      <section class="page sec stack">
        <div class="card">
          <div class="row" style="margin-bottom:14px"><b class="small">حالة الطلب</b><span class="pill ${o.status}">${ST_LABEL[o.status]}</span></div>
          <div class="tl">${tl}</div>
        </div>

        <div class="card">
          <div class="row" style="margin-bottom:12px"><b class="small">الطلب (${o.items.length} أصناف)</b><span class="tiny muted">${new Date(o.at).toLocaleString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span></div>
          ${o.items.map((it) => `<div class="line"><div class="info"><b>${esc(it.name)}</b><span>${esc(it.unit)} × ${it.q}</span></div><div class="right"><span class="p num">${money(it.price * it.q)}</span></div></div>`).join('')}
          <div class="divider"></div>
          ${sumsHtml({ sub: o.sub, fee: o.fee, disc: o.disc, total: o.total })}
        </div>

        <div class="card">
          <b class="small">التوصيل إلى</b>
          <p class="small muted" style="margin-top:6px;line-height:1.8">${esc(o.address.name)} · <span class="num">${esc(o.address.phone)}</span><br>${esc(o.address.street)}${o.address.building ? '، ' + esc(o.address.building) : ''}، ${esc(o.address.area)}${o.address.notes ? '<br>ملاحظات: ' + esc(o.address.notes) : ''}</p>
          <div class="divider"></div>
          <div class="row"><span class="small muted">طريقة الدفع</span><b class="small">${o.pay === 'cod' ? 'كاش عند الاستلام' : 'محفظة'}</b></div>
        </div>

        <div style="display:flex;gap:10px;padding:2px 0 14px">
          <a class="btn ghost" href="#/orders">كل طلباتي</a>
          <button class="btn" data-act="reorder" data-id="${o.id}">اطلب تاني</button>
        </div>
      </section>`, { tab: 'orders', cart: false });
  }

  function viewOrders() {
    if (!db.orders.length) {
      return shell(pageHead('طلباتي') + emptyState(ICON.receipt, 'لسه مفيش طلبات', 'أول طلب هيتعمل هتلاقي هنا حالته وميعاد وصوله', 'ابدأي التسوق', '#/'), { tab: 'orders', cart: false });
    }
    return shell(pageHead('طلباتي') + `<section class="page stack">
      ${db.orders.map((o) => `<a class="ocard" href="#/order/${o.id}">
        <div class="top"><span class="id">${o.id}</span><span class="pill ${o.status}">${ST_LABEL[o.status]}</span></div>
        <div class="cust">${new Date(o.at).toLocaleString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${o.items.length} أصناف · <b class="num">${money(o.total)}</b></div>
        <div class="items">${o.items.slice(0, 3).map((i) => esc(i.name)).join('، ')}${o.items.length > 3 ? '…' : ''}</div>
      </a>`).join('')}
    </section>`, { tab: 'orders', cart: false });
  }

  /* ---------------- account ---------------- */
  function viewAccount() {
    const n = db.orders.length;
    return shell(`
      ${pageHead('حسابي')}
      <section class="page stack">
        <div class="card" style="display:flex;align-items:center;gap:13px">
          <div style="width:52px;height:52px;border-radius:16px;background:var(--brand-100);display:grid;place-items:center;color:var(--brand-700);font-weight:700;font-size:18px">${esc((db.address.name || 'ن').trim().charAt(0))}</div>
          <div><b>${esc(db.address.name || 'ضيف')}</b><div class="small muted num">${esc(db.address.phone || 'لسه مفيش رقم محفوظ')}</div></div>
        </div>

        <div class="card">
          <div class="row" style="margin-bottom:12px"><b class="small">عنوان التوصيل</b><span class="tiny muted">يتحفظ على الجهاز</span></div>
          ${addressForm('ac')}
          <div style="margin-top:14px"><button class="btn" data-act="saveaddr" data-prefix="ac">حفظ العنوان</button></div>
        </div>

        <div class="card" style="padding:6px 16px">
          <a class="row" style="padding:14px 0;border-bottom:1px solid var(--line-2)" href="#/orders"><div><b class="small">طلباتي</b><div class="tiny muted">${n ? n + ' طلب محفوظ' : 'لسه مفيش طلبات'}</div></div><span class="muted">${ICON.next}</span></a>
          <a class="row" style="padding:14px 0;border-bottom:1px solid var(--line-2)" href="#/admin"><div><b class="small">لوحة إدارة الفرع</b><div class="tiny muted">الطلبات والمخزون والأسعار</div></div><span class="muted">${ICON.next}</span></a>
          <button class="row" style="padding:14px 0;width:100%;text-align:start" data-act="reset"><div><b class="small" style="color:var(--red)">مسح بيانات النسخة التجريبية</b><div class="tiny muted">السلة والطلبات والتعديلات</div></div><span class="muted">${ICON.next}</span></button>
        </div>
        <p class="tiny muted" style="text-align:center;margin:4px 0 10px">دُكّانة · نسخة تجريبية للعرض</p>
      </section>`, { tab: 'account', cart: true });
  }

  /* ---------------- admin ---------------- */
  const NEXT = { placed: 'packing', packing: 'out', out: 'delivered' };
  const NEXT_LABEL = { placed: 'ابدأ التجهيز', packing: 'خرج مع المندوب', out: 'تم التوصيل' };

  function viewAdmin(tab) {
    tab = tab === 'stock' ? 'stock' : 'orders';
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const tOrders = db.orders.filter((o) => o.at >= today.getTime());
    const revenue = tOrders.reduce((n, o) => n + (o.status === 'cancelled' ? 0 : o.total), 0);
    const low = PRODUCTS.filter((p) => { const i = invOf(p.id); return i.off || i.stock <= 4; }).length;
    const open = db.orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled').length;

    let body;
    if (tab === 'orders') {
      body = db.orders.length ? db.orders.map((o) => `<div class="ocard">
        <div class="top"><span class="id">${o.id}</span><span class="pill ${o.status}">${ST_LABEL[o.status]}</span></div>
        <div class="cust">${esc(o.address.name)} · <span class="num">${esc(o.address.phone)}</span> · ${esc(o.address.area)}</div>
        <div class="cust">${new Date(o.at).toLocaleString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${esc(o.slotLabel)} · <b class="num">${money(o.total)}</b></div>
        <div class="items">${o.items.map((i) => esc(i.name) + ' ×' + i.q).join('، ')}</div>
        <div class="acts">
          ${NEXT[o.status] ? `<button class="btn sm" data-act="adv" data-id="${o.id}">${NEXT_LABEL[o.status]}</button>` : ''}
          ${o.status !== 'delivered' && o.status !== 'cancelled' ? `<button class="btn sm ghost" data-act="cancel" data-id="${o.id}">إلغاء</button>` : ''}
          <a class="btn sm ghost" href="#/order/${o.id}">عرض</a>
        </div>
      </div>`).join('') : emptyState(ICON.chart, 'مفيش طلبات لسه', 'أول ما حد يطلب من التطبيق، الطلب هيظهر هنا للتجهيز', '', '');
    } else {
      body = `<div class="inv">
        <div class="inv-row" style="background:#FBFAF6">
          <span style="width:44px"></span>
          <span style="flex:1;font-size:10.5px;font-weight:700;color:var(--muted)">الصنف</span>
          <span style="width:62px;text-align:center;font-size:10.5px;font-weight:700;color:var(--muted)">السعر</span>
          <span style="width:62px;text-align:center;font-size:10.5px;font-weight:700;color:var(--muted)">المخزون</span>
          <span style="width:42px;text-align:center;font-size:10.5px;font-weight:700;color:var(--muted)">متاح</span>
        </div>
        ${PRODUCTS.map((p) => { const i = invOf(p.id); return `<div class="inv-row">
          ${ph(p)}
          <div class="nm"><b>${esc(p.name)}</b><span>${esc(p.unit)}</span></div>
          <input type="number" min="0" step="0.5" value="${i.price}" data-price="${p.id}" aria-label="سعر ${esc(p.name)}" class="num">
          <input type="number" min="0" step="1" value="${i.stock}" data-stock="${p.id}" aria-label="مخزون ${esc(p.name)}" class="num">
          <button class="sw ${i.off ? '' : 'on'}" data-act="toggle" data-id="${p.id}" aria-label="إتاحة ${esc(p.name)}"></button>
        </div>`; }).join('')}
      </div>`;
    }

    return shell(`
      <div class="adm-hd">
        <div class="t"><a class="back" href="#/account" aria-label="رجوع">${ICON.back}</a>
          <div><h1>لوحة إدارة دُكّانة</h1><div class="sub">فرع التجمع الخامس · مفتوح</div></div>
        </div>
        <div class="kpis">
          <div class="kpi"><b class="num">${tOrders.length}</b><span>طلبات النهاردة</span></div>
          <div class="kpi"><b class="num">${Math.round(revenue)}</b><span>إيراد النهاردة (ج.م)</span></div>
          <div class="kpi"><b class="num">${low}</b><span>أصناف ناقصة</span></div>
        </div>
      </div>
      <section class="page" style="padding-top:0">
        <div class="seg">
          <button class="${tab === 'orders' ? 'on' : ''}" data-act="admintab" data-id="orders">الطلبات${open ? ' · ' + open : ''}</button>
          <button class="${tab === 'stock' ? 'on' : ''}" data-act="admintab" data-id="stock">المخزون والأسعار</button>
        </div>
        <div style="padding-top:14px">${body}</div>
        <p class="tiny muted" style="text-align:center;margin:16px 0 6px">كل تعديل هنا بيتحفظ على الجهاز وبيظهر في المتجر فوراً.</p>
      </section>`, { top: false, cart: false, nav: true, tab: 'account' });
  }

  /* ---------------- router ---------------- */
  function parseHash() {
    const h = (location.hash || '#/').replace(/^#/, '');
    const qi = h.indexOf('?');
    const path = qi > -1 ? h.slice(0, qi) : h;
    const qs = qi > -1 ? h.slice(qi + 1) : '';
    const parts = path.split('/').filter(Boolean);
    return { name: parts[0] || 'home', id: parts[1], qs: qs };
  }

  function render() {
    const r = parseHash();
    let html = '';
    if (r.name === 'home') html = viewHome();
    else if (r.name === 'c') html = viewCat(r.id);
    else if (r.name === 'search') html = viewSearch();
    else if (r.name === 'p') html = viewProduct(r.id);
    else if (r.name === 'cart') html = viewCart();
    else if (r.name === 'checkout') html = viewCheckout();
    else if (r.name === 'order') html = viewOrder(r.id, r.qs.indexOf('new=1') > -1);
    else if (r.name === 'orders') html = viewOrders();
    else if (r.name === 'account') html = viewAccount();
    else if (r.name === 'admin') html = viewAdmin(r.id);
    else html = viewHome();
    if (!html) return;
    $('#app').innerHTML = html;
    if (r.name === 'search') { const q = $('#q'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }
    syncCartbar();
  }

  function syncCartbar() {
    const cb = document.querySelector('.cartbar');
    if (!cb) return;
    const h = location.hash;
    const home = !h || h === '#' || h === '#/';
    cb.classList.toggle('hide', home && (window.scrollY || 0) < 170);
  }

  /* ---------------- events ---------------- */
  function readAddr(prefix) {
    const g = (k) => { const el = $('#' + prefix + '-' + k); return el ? el.value : ''; };
    db.address = {
      name: g('name').trim(), phone: g('phone').replace(/\s/g, ''), area: g('area'),
      street: g('street').trim(), building: g('building').trim(), notes: g('notes').trim()
    };
  }

  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.getAttribute('data-act');
    const id = el.getAttribute('data-id');
    if (act === 'add' || act === 'inc') { e.preventDefault(); add(id); }
    else if (act === 'dec') { e.preventDefault(); dec(id); }
    else if (act === 'usepromo') { e.preventDefault(); db.promo = el.getAttribute('data-code'); save(); toast('كود ' + db.promo + ' اتفعّل — هيظهر في السلة'); render(); }
    else if (act === 'applypromo') {
      const v = ($('#promo') ? $('#promo').value : '').trim().toUpperCase();
      if (!v) { db.promo = null; save(); render(); return; }
      if (!PROMOS.some((p) => p.code === v)) { toast('الكود غير صحيح'); return; }
      db.promo = v; save(); render(); toast('اتطبق كود ' + v);
    }
    else if (act === 'sugg') { db.q = el.getAttribute('data-q'); save(); render(); }
    else if (act === 'clearq') { db.q = ''; save(); render(); }
    else if (act === 'setslot') { db.slot = id; save(); render(); }
    else if (act === 'setpay') { db.pay = id; save(); render(); }
    else if (act === 'place') { placeOrder(); }
    else if (act === 'saveaddr') { readAddr(el.getAttribute('data-prefix')); save(); toast('العنوان اتحفظ'); render(); }
    else if (act === 'admintab') { location.hash = '#/admin/' + id; }
    else if (act === 'adv') {
      const o = db.orders.filter((x) => x.id === id)[0];
      if (o && NEXT[o.status]) { o.status = NEXT[o.status]; o.history.push({ s: o.status, at: Date.now() }); save(); render(); toast('الطلب ' + o.id + ': ' + ST_LABEL[o.status]); }
    }
    else if (act === 'cancel') {
      const o = db.orders.filter((x) => x.id === id)[0];
      if (o) { o.status = 'cancelled'; o.history.push({ s: 'cancelled', at: Date.now() }); save(); render(); toast('الطلب اتلغى'); }
    }
    else if (act === 'toggle') { const i = invOf(id); i.off = !i.off; save(); render(); toast(i.off ? 'اتقفل من المتجر' : 'رجع للمتجر'); }
    else if (act === 'reorder') {
      const o = db.orders.filter((x) => x.id === id)[0];
      if (o) { o.items.forEach((it) => { if (prod(it.id) && available(it.id)) db.cart[it.id] = Math.min(invOf(it.id).stock, (db.cart[it.id] || 0) + it.q); }); save(); location.hash = '#/cart'; toast('الأصناف رجعت للسلة'); }
    }
    else if (act === 'reset') {
      if (confirm('مسح كل بيانات النسخة التجريبية (السلة، الطلبات، تعديلات المخزون)؟')) { localStorage.removeItem(KEY); location.hash = '#/'; location.reload(); }
    }
  });

  document.addEventListener('input', function (e) {
    const t = e.target;
    if (t.id === 'q') {
      db.q = t.value;
      const box = $('#results');
      if (box) {
        const q = t.value.trim();
        const list = q ? PRODUCTS.filter((p) => (p.name + ' ' + p.unit + ' ' + p.desc).indexOf(q) > -1) : [];
        box.innerHTML = resultsHtml(q, list, ['لبن', 'عيش', 'طماطم', 'فراخ', 'أرز', 'شاي', 'جبنة', 'بيض']);
      }
    }
  });

  document.addEventListener('change', function (e) {
    const t = e.target;
    if (t.dataset.price) { const i = invOf(t.dataset.price); const v = parseFloat(t.value); if (isFinite(v) && v >= 0) { i.price = Math.round(v * 100) / 100; save(); toast('السعر اتحدث'); } }
    if (t.dataset.stock) { const i = invOf(t.dataset.stock); const v = parseInt(t.value, 10); if (isFinite(v) && v >= 0) { i.stock = v; save(); toast('المخزون اتحدث'); } }
  });

  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });
  window.addEventListener('scroll', syncCartbar, { passive: true });
  window.addEventListener('storage', function (ev) { if (ev.key === KEY) location.reload(); });

  setInterval(function () {
    const r = parseHash();
    if (r.name !== 'order') return;
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const s = JSON.parse(raw);
      const mine = db.orders.filter((o) => o.id === r.id)[0];
      const live = (s.orders || []).filter((o) => o.id === r.id)[0];
      if (mine && live && live.status !== mine.status) { db.orders = s.orders; render(); }
    } catch (e) {}
  }, 4000);

  render();
})();
