/* دُكّانة — app core: art, state, components, storefront views. */
(function () {
  'use strict';

  /* ---------------- helpers ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => (Math.round(n * 100) / 100).toFixed(2) + '\u00A0ج.م';
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

  function hexMix(a, b, t) {
    const pa = [1, 3, 5].map((i) => parseInt(a.substr(i, 2), 16));
    const pb = [1, 3, 5].map((i) => parseInt(b.substr(i, 2), 16));
    const m = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
    return '#' + m.map((v) => ('0' + v.toString(16)).slice(-2)).join('');
  }

  /* ---------------- generated product art ---------------- */
  const ART = {
    tomato: (c1, c2, acc) =>
      `<circle cx="50" cy="58" r="24" fill="url(#g)"/>` +
      `<ellipse cx="40" cy="48" rx="6.5" ry="4.6" fill="#fff" opacity=".32"/>` +
      `<path d="M50 34l4 5 6-2-2 6 6 3-6 3 2 6-6-2-4 5-4-5-6 2 2-6-6-3 6-3-2-6 6 2z" fill="${acc}"/>`,
    banana: (c1, c2) =>
      `<path d="M28 40c0 22 12 34 30 34 8 0 14-3 18-8-10 3-19 0-25-6-6-6-9-14-9-20 0-3-2-5-5-5s-9 2-9 5z" fill="url(#g)"/>` +
      `<path d="M30 42c2 18 13 28 28 28" stroke="#fff" stroke-width="2.2" fill="none" opacity=".25"/>` +
      `<rect x="68" y="62" width="6" height="6" rx="2" fill="${c2}"/>`,
    carrot: (c1, c2, acc) =>
      `<path d="M62 34c4 2 6 7 3 12L40 76c-2 3-6 3-8 0-2-3-1-6 2-8l22-30c2-3 4-5 6-4z" fill="url(#g)"/>` +
      `<path d="M62 34c-1-8 2-13 8-16-1 8-3 13-8 16z" fill="${acc}"/>` +
      `<path d="M56 40c-6-6-7-12-6-18 6 4 9 10 9 17z" fill="${acc}" opacity=".85"/>` +
      `<path d="M48 56l4 3M42 64l4 3" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35"/>`,
    pepper: (c1, c2, acc) =>
      `<path d="M50 38c10 0 18 8 18 19s-8 19-18 19-18-8-18-19 8-19 18-19z" fill="url(#g)"/>` +
      `<ellipse cx="42" cy="50" rx="6" ry="4.4" fill="#fff" opacity=".28"/>` +
      `<path d="M50 38c-1-5 1-8 5-10-1 6-2 9-5 10z" fill="${acc}"/>` +
      `<path d="M50 38c-3-3-7-4-11-3 3 3 7 4 11 3z" fill="${acc}" opacity=".85"/>`,
    fruit: (c1, c2, acc) =>
      `<circle cx="50" cy="57" r="24" fill="url(#g)"/>` +
      `<ellipse cx="41" cy="47" rx="7" ry="5" fill="#fff" opacity=".3"/>` +
      `<path d="M50 33c0-7 5-11 11-12 0 7-5 11-11 12z" fill="${acc}"/>` +
      `<rect x="49" y="28" width="2.6" height="8" rx="1.3" fill="#6B4A2A"/>`,
    long: (c1, c2) =>
      `<g transform="rotate(-26 50 56)"><rect x="24" y="43" width="52" height="26" rx="13" fill="url(#g)"/>` +
      `<rect x="33" y="47" width="24" height="6" rx="3" fill="#fff" opacity=".26"/></g>`,
    berry: (c1, c2, acc) =>
      `<path d="M50 34c-1-7 4-11 10-12 0 7-4 11-10 12z" fill="${acc}"/>` +
      `<circle cx="38" cy="55" r="13" fill="url(#g)"/><circle cx="62" cy="55" r="13" fill="url(#g)"/>` +
      `<circle cx="50" cy="69" r="13" fill="url(#g)"/><circle cx="45" cy="51" r="2.2" fill="#fff" opacity=".55"/>`,
    bunch: (c1, c2) =>
      `<path d="M50 80V40" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M50 52c-8-2-13-8-14-16 8 1 13 8 14 16z" fill="url(#g)"/>` +
      `<path d="M50 52c8-2 13-8 14-16-8 1-13 8-14 16z" fill="url(#g)"/>` +
      `<path d="M50 68c-7-2-11-7-12-13 7 1 11 7 12 13z" fill="${c1}" opacity=".9"/>`,
    carton: (c1, c2, acc) =>
      `<path d="M37 32 L50 19 L63 32 V77 a4 4 0 0 1-4 4 H41 a4 4 0 0 1-4-4z" fill="url(#g)"/>` +
      `<path d="M37 32 L50 19 L63 32z" fill="#fff" opacity=".35"/>` +
      `<rect x="42" y="46" width="16" height="20" rx="2" fill="#fff" opacity=".92"/>` +
      `<rect x="45" y="51" width="10" height="3" rx="1.5" fill="${acc}" opacity=".9"/>` +
      `<rect x="45" y="57" width="10" height="2.4" rx="1.2" fill="${acc}" opacity=".45"/>`,
    jar: (c1, c2, acc) =>
      `<rect x="35" y="23" width="30" height="9" rx="4" fill="${acc}"/>` +
      `<path d="M36 32h28v42a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8z" fill="url(#g)"/>` +
      `<rect x="41" y="45" width="18" height="18" rx="3" fill="#fff" opacity=".9"/>` +
      `<rect x="44" y="50" width="12" height="3" rx="1.5" fill="${acc}" opacity=".8"/>`,
    box: (c1, c2, acc) =>
      `<path d="M32 26h36v52a4 4 0 0 1-4 4H36a4 4 0 0 1-4-4z" fill="url(#g)"/>` +
      `<rect x="32" y="26" width="36" height="8" fill="#fff" opacity=".26"/>` +
      `<rect x="37" y="44" width="26" height="16" rx="2" fill="#fff" opacity=".9"/>` +
      `<circle cx="50" cy="52" r="5" fill="${acc}" opacity=".85"/>`,
    bar: (c1, c2) =>
      `<rect x="26" y="42" width="48" height="30" rx="9" fill="url(#g)"/>` +
      `<rect x="26" y="42" width="48" height="9" rx="4.5" fill="#fff" opacity=".3"/>` +
      `<rect x="36" y="58" width="28" height="4" rx="2" fill="#fff" opacity=".5"/>`,
    eggs: (c1, c2, acc) =>
      `<rect x="22" y="48" width="56" height="26" rx="7" fill="${acc}"/>` +
      `<rect x="22" y="48" width="56" height="7" rx="3.5" fill="#fff" opacity=".25"/>` +
      `<ellipse cx="37" cy="49" rx="9.5" ry="8" fill="#FBF1DC"/>` +
      `<ellipse cx="63" cy="49" rx="9.5" ry="8" fill="#FBF1DC"/>` +
      `<ellipse cx="50" cy="46" rx="9.5" ry="8" fill="#FFFDF6"/>`,
    loaf: (c1, c2) =>
      `<path d="M24 63c0-17 11-27 26-27s26 10 26 27c0 5-3 7-7 7H31c-4 0-7-2-7-7z" fill="url(#g)"/>` +
      `<path d="M39 45l6 6M49 41l6 6M59 45l6 6" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".35"/>`,
    slices: (c1, c2) =>
      `<g transform="rotate(-7 50 56)"><rect x="28" y="38" width="44" height="40" rx="8" fill="${c2}"/>` +
      `<rect x="32" y="42" width="36" height="32" rx="6" fill="url(#g)"/>` +
      `<rect x="38" y="48" width="24" height="20" rx="4" fill="#fff" opacity=".32"/></g>`,
    roll: (c1, c2) =>
      `<path d="M28 64c2-14 10-22 22-22s20 8 22 22c-4 5-9 3-11-2-2-4-6-6-11-6s-9 2-11 6c-2 5-7 7-11 2z" fill="url(#g)"/>` +
      `<path d="M36 60c2-8 7-12 14-12s12 4 14 12" stroke="#fff" stroke-width="2" fill="none" opacity=".3"/>`,
    cake: (c1, c2, acc) =>
      `<path d="M30 70V46l20-11 20 11v24z" fill="url(#g)"/>` +
      `<path d="M30 46l20-11 20 11-20 9z" fill="#fff" opacity=".45"/>` +
      `<circle cx="50" cy="34" r="4" fill="${acc}"/>` +
      `<rect x="34" y="58" width="32" height="3" rx="1.5" fill="#fff" opacity=".35"/>`,
    drum: (c1, c2) =>
      `<g transform="rotate(-18 50 58)"><ellipse cx="44" cy="60" rx="17" ry="13" fill="url(#g)"/>` +
      `<ellipse cx="38" cy="55" rx="7" ry="4" fill="#fff" opacity=".22"/>` +
      `<rect x="58" y="56" width="13" height="7" rx="3.5" fill="#F3E6D2"/>` +
      `<circle cx="72" cy="55" r="4.2" fill="#F3E6D2"/><circle cx="72" cy="63" r="4.2" fill="#F3E6D2"/></g>`,
    tray: (c1, c2) =>
      `<rect x="20" y="42" width="60" height="34" rx="9" fill="#E9EFEC"/>` +
      `<rect x="24" y="46" width="52" height="26" rx="7" fill="url(#g)"/>` +
      `<path d="M32 58c5-7 12-7 18 0s13 7 18 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".26"/>`,
    bottle: (c1, c2, acc) =>
      `<rect x="43" y="13" width="14" height="9" rx="3" fill="${c2}"/>` +
      `<path d="M44 22h12v6c7 3 10 8 10 15v29a5 5 0 0 1-5 5H39a5 5 0 0 1-5-5V43c0-7 3-12 10-15z" fill="url(#g)"/>` +
      `<rect x="35" y="50" width="30" height="17" rx="2" fill="#fff" opacity=".92"/>` +
      `<rect x="39" y="55" width="22" height="3" rx="1.5" fill="${acc}"/>` +
      `<rect x="39" y="61" width="14" height="2.4" rx="1.2" fill="${acc}" opacity=".5"/>`,
    sack: (c1, c2, acc) =>
      `<path d="M34 33c10-5 22-5 32 0v42a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6z" fill="url(#g)"/>` +
      `<path d="M34 33c10 6 22 6 32 0" stroke="#fff" stroke-width="2.2" fill="none" opacity=".45"/>` +
      `<rect x="40" y="49" width="20" height="15" rx="2" fill="#fff" opacity=".9"/>` +
      `<rect x="44" y="54" width="12" height="3" rx="1.5" fill="${acc}" opacity=".8"/>`,
    pouch: (c1, c2, acc) =>
      `<path d="M35 30h30v48a4 4 0 0 1-4 4H39a4 4 0 0 1-4-4z" fill="url(#g)"/>` +
      `<rect x="35" y="30" width="30" height="7" rx="2" fill="#fff" opacity=".5"/>` +
      `<circle cx="50" cy="56" r="10" fill="#fff" opacity=".9"/>` +
      `<circle cx="50" cy="56" r="5" fill="${acc}" opacity=".8"/>`,
    can: (c1, c2, acc) =>
      `<rect x="34" y="26" width="32" height="50" rx="7" fill="url(#g)"/>` +
      `<ellipse cx="50" cy="27" rx="16" ry="5" fill="#E4EBE8"/>` +
      `<rect x="34" y="41" width="32" height="19" fill="#fff" opacity=".9"/>` +
      `<rect x="38" y="47" width="24" height="3" rx="1.5" fill="${acc}"/>` +
      `<rect x="38" y="53" width="16" height="2.4" rx="1.2" fill="${acc}" opacity=".5"/>`,
    tube: (c1, c2, acc) =>
      `<path d="M41 20h18v10c7 3 9 8 9 15v29a4 4 0 0 1-4 4H36a4 4 0 0 1-4-4V45c0-7 2-12 9-15z" fill="url(#g)"/>` +
      `<rect x="33" y="49" width="34" height="13" rx="2" fill="#fff" opacity=".9"/>` +
      `<rect x="38" y="54" width="24" height="3" rx="1.5" fill="${acc}"/>`,
    paper: (c1, c2) =>
      `<g transform="rotate(-8 50 56)"><rect x="34" y="34" width="32" height="44" rx="10" fill="url(#g)"/>` +
      `<ellipse cx="50" cy="34" rx="16" ry="6" fill="#fff" opacity=".9"/>` +
      `<ellipse cx="50" cy="34" rx="7" ry="2.6" fill="${c2}" opacity=".6"/>` +
      `<rect x="40" y="46" width="20" height="3" rx="1.5" fill="#fff" opacity=".55"/>` +
      `<rect x="40" y="53" width="20" height="3" rx="1.5" fill="#fff" opacity=".55"/>` +
      `<rect x="40" y="60" width="14" height="3" rx="1.5" fill="#fff" opacity=".55"/></g>`
  };

  const artCache = {};
  function art(p) {
    if (artCache[p.id]) return artCache[p.id];
    const a = p.art;
    const body = (ART[a.k] || ART.fruit)(a.c1, a.c2, a.acc);
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="${a.c1}"/><stop offset="1" stop-color="${a.c2}"/></linearGradient>` +
      `<radialGradient id="bg" cx="50%" cy="26%" r="80%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3EEE1"/></radialGradient>` +
      `<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${a.c1}" stop-opacity=".26"/><stop offset=".72" stop-color="${a.c1}" stop-opacity="0"/></radialGradient></defs>` +
      `<rect width="100" height="100" fill="url(#bg)"/>` +
      `<circle cx="50" cy="58" r="42" fill="url(#glow)"/>` +
      `<ellipse cx="50" cy="84" rx="24" ry="4.2" fill="#0E1F19" opacity=".08"/>` +
      body + `</svg>`;
    artCache[p.id] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    return artCache[p.id];
  }

  /* ---------------- icons ---------------- */
  const ICON = {
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9.5 21v-6h5v6"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
    receipt: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.4 7-6.4s7 2.5 7 6.4"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 13l4.5 4.5L19 7"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>'
  };

  /* ---------------- state ---------------- */
  const KEY = 'dokkana.v1';
  const seedStock = (id) => {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
    return 9 + (h % 23);
  };
  const db = {
    cart: {}, orders: [], inv: {}, promo: null, slot: 'express', pay: 'cod', seq: 1042,
    address: { name: '', phone: '', area: 'التجمع الخامس', street: '', building: '', notes: '' }
  };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      Object.keys(db).forEach((k) => { if (s[k] !== undefined) db[k] = s[k]; });
    }
  } catch (e) { /* fresh start */ }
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
    const code = db.promo;
    if (!code) return 0;
    const pr = PROMOS.filter((p) => p.code === code)[0];
    if (!pr) return 0;
    if (pr.kind === 'pct') return Math.min(pr.max || 1e9, sub * pr.value / 100);
    if (pr.code === 'FRESH10') {
      const has = cartLines().some((l) => l.p.cat === 'produce');
      return has ? pr.value : 0;
    }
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
    const inv = invOf(id);
    if (!available(id)) { toast('الصنف ده خلص من المخزن'); return; }
    const q = (db.cart[id] || 0) + n;
    if (q > inv.stock) { toast('المتاح من الصنف ده ' + inv.stock + ' بس'); return; }
    db.cart[id] = q; save(); render();
  }
  function dec(id) {
    const q = (db.cart[id] || 0) - 1;
    if (q <= 0) delete db.cart[id]; else db.cart[id] = q;
    save(); render();
  }
  function removeItem(id) { delete db.cart[id]; save(); render(); }

  /* ---------------- slots ---------------- */
  function h12(h) { const s = h % 12 || 12; return s + ':00 ' + (h < 12 ? 'ص' : 'م'); }
  function slots() {
    const now = new Date();
    const out = [{ id: 'express', label: 'أسرع وقت', sub: 'خلال ٣٠–٤٥ دقيقة', day: '' }];
    const today = [];
    for (let h = 10; h <= 20; h += 2) if (h >= now.getHours() + 2) today.push(h);
    today.slice(0, 3).forEach((h) => out.push({ id: 't' + h, label: h12(h) + ' – ' + h12(h + 2), sub: 'النهاردة', day: 'النهاردة' }));
    [10, 12, 16, 18].forEach((h) => out.push({ id: 'm' + h, label: h12(h) + ' – ' + h12(h + 2), sub: 'بكرة', day: 'بكرة' }));
    return out;
  }
  const slotOf = (id) => slots().filter((s) => s.id === id)[0] || slots()[0];

  /* ---------------- toast ---------------- */
  let toastT = null;
  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg; el.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('on'), 1900);
  }

  /* ---------------- components ---------------- */
  const addBtn = (id) => `<button class="add" data-act="add" data-id="${id}" aria-label="أضف للسلة">${ICON.plus}</button>`;
  const stepper = (id, q) =>
    `<div class="stepper"><button data-act="dec" data-id="${id}" aria-label="قلل الكمية">−</button><b>${q}</b><button data-act="inc" data-id="${id}" aria-label="زود الكمية">+</button></div>`;

  function pcard(p, extra) {
    const inv = invOf(p.id), q = db.cart[p.id] || 0, oos = !available(p.id);
    const off = p.old > 0 && inv.price < p.old ? Math.round((1 - inv.price / p.old) * 100) : 0;
    return `<div class="pcard ${extra || ''}">
      <a class="thumb" href="#/p/${p.id}">
        <img src="${art(p)}" alt="${esc(p.name)}" width="100" height="100" loading="lazy">
        ${off ? `<span class="badge">${off}٪-</span>` : ''}
        ${oos ? '<span class="oos">خلص</span>' : ''}
      </a>
      <div class="pmeta">
        <a class="pname" href="#/p/${p.id}">${esc(p.name)}</a>
        <span class="punit">${esc(p.unit)}</span>
        <div class="prow">
          <div class="price"><b>${money(inv.price)}</b></div>
          ${oos ? '' : q > 0 ? stepper(p.id, q) : addBtn(p.id)}
        </div>
      </div>
    </div>`;
  }

  function topbar() {
    const a = db.address;
    const line = a.street ? a.street + '، ' + a.area : 'اختاري عنوان التوصيل — ' + a.area;
    return `<header class="topbar">
      <a class="loc" href="#/account">
        <span class="pin">${ICON.pin}</span>
        <span class="loc-txt"><b>التوصيل إلى</b><span>${esc(line)}</span></span>
        <span class="chev"><span class="pill">٣٠–٤٥ دقيقة</span>${ICON.chev}</span>
      </a>
      <a class="searchbox" href="#/search">
        ${ICON.search}<span class="muted" style="font-size:13px">دوّري على منتج: لبن، طماطم، عيش…</span>
      </a>
    </header>`;
  }

  function tabbar(tab) {
    const t = (k, href, label, ico) => `<a class="tab ${tab === k ? 'on' : ''}" href="${href}">${ico}<span>${label}</span></a>`;
    return `<nav class="tabbar">
      ${t('home', '#/', 'الرئيسية', ICON.home)}
      ${t('cats', '#/c/produce', 'الأقسام', ICON.grid)}
      ${t('orders', '#/orders', 'طلباتي', ICON.receipt)}
      ${t('account', '#/account', 'حسابي', ICON.user)}
    </nav>`;
  }

  function cartbar() {
    const t = totals();
    if (!t.count) return '';
    return `<div class="cartbar"><a class="cartbar-in" href="#/cart">
      <span class="n">${t.count}</span>
      <span class="t"><b>${money(t.sub)}</b><span>${t.fee ? '+ ' + money(t.fee) + ' توصيل' : 'توصيل مجاني'}</span></span>
      <span class="go">السلة</span>
    </a></div>`;
  }

  function shell(inner, opt) {
    opt = opt || {};
    return `${opt.top === false ? '' : topbar()}<main>${inner}</main>${opt.cart === false ? '' : cartbar()}${opt.tabs === false ? '' : tabbar(opt.tab || 'home')}`;
  }

  function pageHead(title, back) {
    return `<div class="page-head"><a class="back" href="${back || '#/'}" aria-label="رجوع">${ICON.back}</a><h1>${esc(title)}</h1></div>`;
  }

  function catRail(active) {
    return `<div class="cats">` + CATS.map((c) =>
      `<a class="cat ${active === c.id ? 'on' : ''}" href="#/c/${c.id}">
        <span class="ico" style="color:${c.hue}"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${CAT_ICONS[c.id]}</svg></span>
        <span>${c.name}</span></a>`).join('') + `</div>`;
  }

  /* ---------------- views: storefront ---------------- */
  function viewHome() {
    const best = PRODUCTS.slice().sort((a, b) => b.pop - a.pop).slice(0, 10);
    const sections = ['produce', 'dairy', 'bakery', 'meat'].map((cid) => {
      const c = CATS.filter((x) => x.id === cid)[0];
      const items = PRODUCTS.filter((p) => p.cat === cid).sort((a, b) => b.pop - a.pop).slice(0, 4);
      return `<section class="sect wrap">
        <div class="sect-head"><h2>${c.name}</h2><a href="#/c/${cid}">شوف الكل</a></div>
        <div class="pgrid">${items.map((p) => pcard(p)).join('')}</div>
      </section>`;
    }).join('');

    return shell(`
      <section class="wrap" style="padding-top:14px">
        <button class="hero" data-act="usepromo" data-code="WELCOME20">
          <span>
            <span class="kick">أول طلب</span>
            <b>خصم ٢٠٪ لحد ٥٠ ج.م</b>
            <span class="sub">استخدمي كود WELCOME20 عند الدفع</span>
          </span>
          <span class="cta">فعّلي الكود</span>
        </button>
        <div class="minipromos">
          <button class="mp" data-act="usepromo" data-code="FRESH10"><b>١٠ ج.م على الخضار</b><span>كود FRESH10</span></button>
          <div class="mp2"><b>توصيل مجاني</b><span>على الطلبات فوق ٢٥٠ ج.م</span></div>
        </div>
      </section>
      ${catRail()}
      <section class="sect wrap">
        <div class="sect-head"><h2>الأكثر مبيعاً</h2><a href="#/c/produce">كل الأقسام</a></div>
        <div class="hscroll">${best.map((p) => pcard(p, 'hcard')).join('')}</div>
      </section>
      ${sections}
      <section class="wrap sect">
        <div class="card" style="display:flex;flex-direction:column;gap:9px">
          <div class="row"><span class="small muted">توصيل ٣٠–٤٥ دقيقة داخل التجمع والمعادي</span><b class="small">🛵</b></div>
          <div class="row"><span class="small muted">خضار وفاكهة تتقطف كل يوم من السوق</span><b class="small">🥬</b></div>
          <div class="row"><span class="small muted">دفع كاش عند الاستلام أو بالمحفظة</span><b class="small">💵</b></div>
        </div>
        <p class="small muted" style="text-align:center;margin:14px 0 4px">دُكّانة — نسخة تجريبية. الأسعار والمنتجات للعرض فقط.</p>
      </section>`, { tab: 'home' });
  }

  function viewCat(cid) {
    const c = CATS.filter((x) => x.id === cid)[0] || CATS[0];
    const items = PRODUCTS.filter((p) => p.cat === c.id).sort((a, b) => b.pop - a.pop);
    return shell(`
      ${pageHead(c.name)}
      ${catRail(c.id)}
      <section class="wrap sect">
        <div class="sect-head"><h2>${items.length} صنف</h2><span class="small muted">الأسعار شاملة الضريبة</span></div>
        <div class="pgrid">${items.map((p) => pcard(p)).join('')}</div>
      </section>`, { tab: 'cats' });
  }

  function viewSearch() {
    const q = (db.q || '').trim();
    const list = q ? PRODUCTS.filter((p) => (p.name + ' ' + p.unit + ' ' + p.desc).indexOf(q) > -1) : [];
    const sugg = ['لبن', 'عيش', 'طماطم', 'فراخ', 'أرز', 'شاي', 'جبنة', 'بيض'];
    return shell(`
      <div class="page-head" style="padding-bottom:0">
        <a class="back" href="#/" aria-label="رجوع">${ICON.back}</a>
        <div class="searchbox" style="flex:1">
          ${ICON.search}
          <input id="q" value="${esc(q)}" placeholder="دوّري على منتج" autocomplete="off">
          ${q ? '<button class="clear" data-act="clearq">مسح</button>' : ''}
        </div>
      </div>
      <section class="wrap sect" id="results">${resultsHtml(q, list, sugg)}</section>`, { tab: 'home', cart: true });
  }

  function resultsHtml(q, list, sugg) {
    if (!q) {
      return `<div class="sect-head"><h2>الأكثر بحثاً</h2></div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">${sugg.map((s) => `<button class="abar" data-act="sugg" data-q="${s}">${s}</button>`).join('')}</div>`;
    }
    if (!list.length) return `<div class="empty"><div class="em">🔍</div><b>مفيش نتائج لـ«${esc(q)}»</b><span class="small">جرّبي كلمة تانية زي «لبن» أو «عيش»</span></div>`;
    return `<div class="sect-head"><h2>${list.length} نتيجة</h2></div><div class="pgrid">${list.map((p) => pcard(p)).join('')}</div>`;
  }

  function viewProduct(pid) {
    const p = prod(pid);
    if (!p) return shell(`<div class="empty"><b>الصنف مش موجود</b></div>`);
    const inv = invOf(p.id), q = db.cart[p.id] || 0, oos = !available(p.id);
    const rel = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    return shell(`
      ${pageHead('تفاصيل الصنف', '#/c/' + p.cat)}
      <div class="pdp-img"><img src="${art(p)}" alt="${esc(p.name)}"></div>
      <section class="wrap" style="margin-top:14px">
        <div class="row" style="align-items:flex-start">
          <div>
            <h1 style="font-size:20px;font-weight:700">${esc(p.name)}</h1>
            <span class="small muted">${esc(p.unit)} · ${CATS.filter((c) => c.id === p.cat)[0].name}</span>
          </div>
          <div class="price" style="flex-direction:column;align-items:flex-end;gap:0">
            <b style="font-size:19px">${money(inv.price)}</b>
            ${p.old > inv.price ? `<s>${money(p.old)}</s>` : ''}
          </div>
        </div>
        <p class="small" style="margin-top:10px;color:var(--ink-2);line-height:1.7">${esc(p.desc)}</p>
        <div class="card" style="margin-top:14px;display:flex;align-items:center;justify-content:space-between">
          <div><b class="small">${oos ? 'غير متوفر حالياً' : 'متوفر'}</b><div class="small muted">${oos ? 'هنرجّعه قريب' : 'متاح ' + inv.stock + ' قطعة في الفرع'}</div></div>
          ${oos ? '' : q > 0 ? stepper(p.id, q) : `<button class="btn sm" data-act="add" data-id="${p.id}">أضف للسلة</button>`}
        </div>
      </section>
      <section class="wrap sect">
        <div class="sect-head"><h2>حاجات تشبهه</h2><a href="#/c/${p.cat}">شوف الكل</a></div>
        <div class="pgrid">${rel.map((x) => pcard(x)).join('')}</div>
      </section>`, { tab: 'home' });
  }
  /* ---------------- views: cart & checkout ---------------- */
  const STEPS = [
    { k: 'placed', t: 'تم استلام الطلب', d: 'وصلنا طلبك وبدأنا نجهزه' },
    { k: 'packing', t: 'جاري التجهيز', d: 'بنجهز الطلب من الفرع' },
    { k: 'out', t: 'مع المندوب', d: 'المندوب في الطريق إليك' },
    { k: 'delivered', t: 'تم التوصيل', d: 'وصل الطلب — بالهنا والشفا' }
  ];
  const ST_LABEL = { placed: 'تم الاستلام', packing: 'جاري التجهيز', out: 'مع المندوب', delivered: 'تم التوصيل', cancelled: 'ملغي' };

  function cartLineHtml(l) {
    return `<div class="citem">
      <a class="thumb" href="#/p/${l.p.id}"><img src="${art(l.p)}" alt="${esc(l.p.name)}" width="58" height="58"></a>
      <div class="nm"><b>${esc(l.p.name)}</b><span>${esc(l.p.unit)} · ${money(l.price)}</span></div>
      <div class="rt"><span class="p">${money(l.price * l.q)}</span>${stepper(l.p.id, l.q)}</div>
    </div>`;
  }

  function totalsHtml(t) {
    return `<div class="totals">
      <div class="r"><span>المجموع الفرعي</span><b>${money(t.sub)}</b></div>
      <div class="r"><span>التوصيل</span>${t.fee ? `<b>${money(t.fee)}</b>` : `<b class="free">مجاني</b>`}</div>
      ${t.disc ? `<div class="r"><span>خصم (${db.promo})</span><b class="free">- ${money(t.disc)}</b></div>` : ''}
      <div class="r big"><span>الإجمالي</span><span>${money(t.total)}</span></div>
    </div>`;
  }

  function viewCart() {
    const t = totals();
    if (!t.count) {
      return shell(pageHead('السلة', '#/') + `<div class="empty"><div class="em">🧺</div><b>السلة فاضية</b><span class="small">ابدأي من الأقسام وأضيفي اللي تحتاجيه</span>
        <div style="margin-top:16px"><a class="btn" href="#/">اتفرجي على المنتجات</a></div></div>`, { tab: 'home', cart: false });
    }
    const promo = db.promo || '';
    return shell(`
      ${pageHead('السلة', '#/')}
      <section class="wrap">
        <div class="card">${t.lines.map(cartLineHtml).join('')}</div>

        <div class="card" style="margin-top:12px">
          <div class="row" style="margin-bottom:8px"><b class="small">كود الخصم</b><span class="small muted">WELCOME20 أو FRESH10</span></div>
          <div style="display:flex;gap:8px">
            <input id="promo" value="${esc(promo)}" placeholder="اكتبي الكود" style="flex:1;min-width:0;padding:11px 12px;border:1px solid var(--line);border-radius:12px;background:#fff;outline:0;font-size:13px">
            <button class="btn sm" data-act="applypromo" style="padding:0 18px">تطبيق</button>
          </div>
          ${db.promo && !t.disc ? '<p class="err" style="margin-top:8px">الكود مش مطابق لشروط الطلب</p>' : ''}
        </div>

        <div class="card" style="margin-top:12px">${totalsHtml(t)}</div>
        <p class="small muted" style="margin:10px 2px 0">${t.sub < FREE_DELIVERY_OVER ? 'زوّدي ' + money(FREE_DELIVERY_OVER - t.sub) + ' وتوصيلك يبقى مجاني' : 'توصيل مجاني على الطلب ده ✓'}</p>

        <div style="margin:14px 0 6px">
          <a class="btn ${t.sub < MIN_ORDER ? 'disabled' : ''}" ${t.sub < MIN_ORDER ? 'aria-disabled="true" style="pointer-events:none;background:#DDE4DF;color:#8A9A92;box-shadow:none"' : 'href="#/checkout"'}>كمّلي للدفع · ${money(t.total)}</a>
          ${t.sub < MIN_ORDER ? `<p class="err" style="text-align:center;margin-top:8px">أقل قيمة للطلب ${money(MIN_ORDER)}</p>` : ''}
        </div>
      </section>`, { tab: 'home', cart: false });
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
        <div class="field"><label>رقم المبنى / الدور</label><input id="${prefix}-building" value="${esc(a.building)}" placeholder="مثال: ١٢ — الدور ٣"></div>
      </div>
      <div class="field"><label>الشارع والعلامة المميزة</label><input id="${prefix}-street" value="${esc(a.street)}" placeholder="مثال: شارع التسعين الشمالي، جنب صيدلية العزبي"></div>
      <div class="field"><label>ملاحظات للمندوب (اختياري)</label><textarea id="${prefix}-notes" placeholder="مثال: كلمني قبل ما توصل">${esc(a.notes)}</textarea></div>
    </div>`;
  }

  function slotOptions() {
    return slots().map((s) => `<button class="opt ${db.slot === s.id ? 'on' : ''}" data-act="setslot" data-id="${s.id}">
      <span class="radio"></span>
      <span class="tx"><b>${s.label}</b><span>${s.sub}</span></span>
    </button>`).join('');
  }

  function viewCheckout() {
    const t = totals();
    if (!t.count) { location.hash = '#/cart'; return ''; }
    return shell(`
      ${pageHead('إتمام الطلب', '#/cart')}
      <section class="wrap stack" style="padding-bottom:10px">
        <div class="card">
          <div class="row" style="margin-bottom:10px"><b class="small">عنوان التوصيل</b><span class="small muted">بيتحفظ لطلباتك الجاية</span></div>
          ${addressForm('ad')}
        </div>

        <div class="card">
          <div class="row" style="margin-bottom:10px"><b class="small">ميعاد التوصيل</b><span class="small muted">اختاري الوقت اللي يناسبك</span></div>
          ${slotOptions()}
        </div>

        <div class="card">
          <div class="row" style="margin-bottom:10px"><b class="small">طريقة الدفع</b></div>
          <button class="opt ${db.pay === 'cod' ? 'on' : ''}" data-act="setpay" data-id="cod"><span class="radio"></span><span class="tx"><b>كاش عند الاستلام</b><span>ادفعي للمندوب لما الطلب يوصل</span></span></button>
          <button class="opt" disabled style="opacity:.55"><span class="radio"></span><span class="tx"><b>محفظة إلكترونية</b><span>قريباً</span></span></button>
          <button class="opt" disabled style="opacity:.55"><span class="radio"></span><span class="tx"><b>بطاقة بنكية</b><span>قريباً</span></span></button>
        </div>

        <div class="card">${totalsHtml(t)}</div>
        <div style="padding:4px 0 10px"><button class="btn" data-act="place">تأكيد الطلب · ${money(t.total)}</button></div>
      </section>`, { tab: 'home', cart: false });
  }

  function placeOrder() {
    if ($('#ad-name')) readAddr('ad');
    const a = db.address;
    const errs = [];
    if (!a.name.trim()) errs.push('الاسم');
    if (!/^01\d{9}$/.test((a.phone || '').replace(/\s/g, ''))) errs.push('رقم موبايل صحيح (11 رقم يبدأ ب01)');
    if (!a.street.trim()) errs.push('الشارع');
    if (errs.length) { toast('ناقص: ' + errs.join('، ')); return; }
    const t = totals();
    if (!t.count) return;
    if (t.sub < MIN_ORDER) { toast('أقل قيمة للطلب ' + money(MIN_ORDER)); return; }
    const sl = slotOf(db.slot);
    const now = Date.now();
    const order = {
      id: 'DK-' + (db.seq++), at: now, status: 'placed', items: t.lines.map((l) => ({ id: l.p.id, name: l.p.name, unit: l.p.unit, q: l.q, price: l.price })),
      sub: t.sub, fee: t.fee, disc: t.disc, total: t.total, promo: db.promo,
      address: { name: a.name, phone: a.phone, area: a.area, street: a.street, building: a.building, notes: a.notes },
      slot: sl.id, slotLabel: sl.id === 'express' ? 'خلال ٣٠–٤٥ دقيقة' : (sl.sub + ' · ' + sl.label),
      pay: db.pay, history: [{ s: 'placed', at: now }]
    };
    t.lines.forEach((l) => { const inv = invOf(l.p.id); inv.stock = Math.max(0, inv.stock - l.q); });
    db.orders.unshift(order);
    db.cart = {}; db.promo = null; db.slot = 'express';
    save();
    location.hash = '#/order/' + order.id + '?new=1';
  }

  /* ---------------- views: orders ---------------- */
  function viewOrder(id, isNew) {
    const o = db.orders.filter((x) => x.id === id)[0];
    if (!o) return shell(pageHead('الطلب') + `<div class="empty"><b>الطلب مش موجود</b><a class="small" href="#/orders">كل طلباتي</a></div>`, { tab: 'orders' });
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
      ? `<div class="done-wrap"><div class="done-ico">${ICON.check}</div><h1>تم استلام طلبك</h1>
          <p>هنبدأ نجهزه حالاً — ${esc(o.slotLabel)}</p><span class="ordno">${o.id}</span></div>`
      : `<div class="done-wrap" style="padding-top:18px"><h1 style="font-size:18px">طلب ${o.id}</h1><p>${esc(o.slotLabel)}</p></div>`;

    return shell(`
      ${head}
      <section class="wrap sect">
        <div class="card">
          <div class="row" style="margin-bottom:6px"><b class="small">حالة الطلب</b><span class="ost ${o.status}">${ST_LABEL[o.status]}</span></div>
          <div class="tl">${tl}</div>
        </div>

        <div class="card" style="margin-top:12px">
          <div class="row" style="margin-bottom:8px"><b class="small">الطلب (${o.items.length} أصناف)</b><span class="small muted">${new Date(o.at).toLocaleString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span></div>
          ${o.items.map((it) => `<div class="citem"><div class="nm"><b>${esc(it.name)}</b><span>${esc(it.unit)} × ${it.q}</span></div><div class="rt"><span class="p">${money(it.price * it.q)}</span></div></div>`).join('')}
          <div class="divider"></div>
          ${totalsHtml({ sub: o.sub, fee: o.fee, disc: o.disc, total: o.total })}
        </div>

        <div class="card" style="margin-top:12px">
          <b class="small">التوصيل إلى</b>
          <p class="small muted" style="margin-top:4px;line-height:1.7">${esc(o.address.name)} · ${esc(o.address.phone)}<br>${esc(o.address.street)}${o.address.building ? '، ' + esc(o.address.building) : ''}، ${esc(o.address.area)}${o.address.notes ? '<br>ملاحظات: ' + esc(o.address.notes) : ''}</p>
          <div class="divider"></div>
          <div class="row"><span class="small muted">طريقة الدفع</span><b class="small">${o.pay === 'cod' ? 'كاش عند الاستلام' : 'محفظة'}</b></div>
        </div>

        <div style="display:flex;gap:9px;margin:14px 0 6px">
          <a class="btn ghost" href="#/orders">كل طلباتي</a>
          <button class="btn" data-act="reorder" data-id="${o.id}">اطلب تاني</button>
        </div>
      </section>`, { tab: 'orders', cart: false });
  }

  function viewOrders() {
    if (!db.orders.length) {
      return shell(pageHead('طلباتي') + `<div class="empty"><div class="em">🧾</div><b>لسه مفيش طلبات</b><span class="small">أول طلب هيظهر هنا مع حالة التوصيل</span><div style="margin-top:16px"><a class="btn" href="#/">ابدأي التسوق</a></div></div>`, { tab: 'orders', cart: false });
    }
    return shell(pageHead('طلباتي') + `<section class="wrap stack">
      ${db.orders.map((o) => `<a class="ocard" href="#/order/${o.id}">
        <div class="oh"><span class="oid">${o.id}</span><span class="ost ${o.status}">${ST_LABEL[o.status]}</span></div>
        <div class="oi">${new Date(o.at).toLocaleString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${o.items.length} أصناف · ${money(o.total)}</div>
        <div class="oi">${o.items.slice(0, 3).map((i) => esc(i.name)).join('، ')}${o.items.length > 3 ? '…' : ''}</div>
      </a>`).join('')}
    </section>`, { tab: 'orders', cart: false });
  }

  /* ---------------- views: account ---------------- */
  function viewAccount() {
    const n = db.orders.length;
    return shell(`
      ${pageHead('حسابي')}
      <section class="wrap stack">
        <div class="card" style="display:flex;align-items:center;gap:12px">
          <div style="width:52px;height:52px;border-radius:16px;background:var(--brand-l);display:grid;place-items:center;color:var(--brand);font-weight:700;font-size:18px">${esc((db.address.name || 'ن').trim().charAt(0))}</div>
          <div><b>${esc(db.address.name || 'ضيف')}</b><div class="small muted">${esc(db.address.phone || 'لسه مفيش رقم محفوظ')}</div></div>
        </div>

        <div class="card">
          <div class="row" style="margin-bottom:10px"><b class="small">عنوان التوصيل</b><span class="small muted">بيتحفظ على الجهاز</span></div>
          ${addressForm('ac')}
          <div style="margin-top:12px"><button class="btn" data-act="saveaddr" data-prefix="ac">حفظ العنوان</button></div>
        </div>

        <div class="card" style="padding:0">
          <a class="srow" style="padding:14px" href="#/orders"><div class="nm"><b>طلباتي</b><span>${n ? n + ' طلب محفوظ' : 'لسه مفيش طلبات'}</span></div><span class="muted">›</span></a>
          <a class="srow" style="padding:14px" href="#/admin"><div class="nm"><b>لوحة إدارة الفرع</b><span>الطلبات والمخزون والأسعار</span></div><span class="muted">›</span></a>
          <button class="srow" style="padding:14px;width:100%;text-align:start" data-act="reset"><div class="nm"><b style="color:var(--red)">مسح بيانات النسخة التجريبية</b><span>السلة والطلبات والتعديلات</span></div><span class="muted">›</span></button>
        </div>
        <p class="small muted" style="text-align:center;margin:6px 0 10px">دُكّانة · نسخة تجريبية للعرض</p>
      </section>`, { tab: 'account', cart: true });
  }

  /* ---------------- views: admin ---------------- */
  const NEXT = { placed: 'packing', packing: 'out', out: 'delivered' };
  const NEXT_LABEL = { placed: 'ابدأ التجهيز', packing: 'خرج مع المندوب', out: 'تم التوصيل' };

  function viewAdmin(tab) {
    tab = tab === 'stock' ? 'stock' : 'orders';
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const tOrders = db.orders.filter((o) => o.at >= today.getTime());
    const revenue = tOrders.reduce((n, o) => n + (o.status === 'cancelled' ? 0 : o.total), 0);
    const low = PRODUCTS.filter((p) => { const i = invOf(p.id); return i.off || i.stock <= 4; }).length;

    const stats = `<div class="stats">
      <div class="stat"><b>${tOrders.length}</b><span>طلبات النهاردة</span></div>
      <div class="stat"><b>${Math.round(revenue)}</b><span>إيراد النهاردة (ج.م)</span></div>
      <div class="stat"><b>${low}</b><span>أصناف ناقصة</span></div>
    </div>`;

    const bar = `<div class="adminbar">
      <a class="abar ${tab === 'orders' ? 'on' : ''}" href="#/admin/orders">الطلبات (${db.orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled').length} مفتوح)</a>
      <a class="abar ${tab === 'stock' ? 'on' : ''}" href="#/admin/stock">المخزون والأسعار</a>
    </div>`;

    let body;
    if (tab === 'orders') {
      body = db.orders.length ? db.orders.map((o) => `<div class="ocard">
        <div class="oh"><span class="oid">${o.id}</span><span class="ost ${o.status}">${ST_LABEL[o.status]}</span></div>
        <div class="oi">${esc(o.address.name)} · ${esc(o.address.phone)} · ${esc(o.address.area)}</div>
        <div class="oi">${new Date(o.at).toLocaleString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${esc(o.slotLabel)} · ${money(o.total)}</div>
        <div class="oi">${o.items.map((i) => esc(i.name) + ' ×' + i.q).join('، ')}</div>
        <div class="acts">
          ${NEXT[o.status] ? `<button class="btn sm" data-act="adv" data-id="${o.id}">${NEXT_LABEL[o.status]}</button>` : ''}
          ${o.status !== 'delivered' && o.status !== 'cancelled' ? `<button class="btn sm ghost" data-act="cancel" data-id="${o.id}">إلغاء</button>` : ''}
          <a class="btn sm ghost" href="#/order/${o.id}">عرض</a>
        </div>
      </div>`).join('') : `<div class="empty"><b>مفيش طلبات لسه</b><span class="small">الطلبات اللي تتعمل من التطبيق هتظهر هنا</span></div>`;
    } else {
      body = `<div class="card"><div class="srow" style="padding:0 0 8px;border-bottom:1px solid var(--line)">
          <span style="flex:1;font-size:10.5px;color:var(--muted);font-weight:600">الصنف</span>
          <span style="width:66px;text-align:center;font-size:10.5px;color:var(--muted);font-weight:600">السعر</span>
          <span style="width:66px;text-align:center;font-size:10.5px;color:var(--muted);font-weight:600">المخزون</span>
          <span style="width:40px;text-align:center;font-size:10.5px;color:var(--muted);font-weight:600">متاح</span>
        </div>` + PRODUCTS.map((p) => {
        const i = invOf(p.id);
        return `<div class="srow">
          <span class="thumb"><img src="${art(p)}" alt="" width="42" height="42"></span>
          <div class="nm"><b>${esc(p.name)}</b><span>${esc(p.unit)} · متاح ${i.stock}</span></div>
          <input type="number" min="0" step="0.5" value="${i.price}" data-price="${p.id}" aria-label="سعر ${esc(p.name)}">
          <input type="number" min="0" step="1" value="${i.stock}" data-stock="${p.id}" aria-label="مخزون ${esc(p.name)}">
          <button class="sw ${i.off ? '' : 'on'}" data-act="toggle" data-id="${p.id}" aria-label="إتاحة ${esc(p.name)}"></button>
        </div>`;
      }).join('') + `</div>`;
    }

    return shell(`
      ${pageHead('لوحة إدارة دُكّانة', '#/account')}
      ${stats}${bar}
      <section class="wrap">${body}
        <p class="small muted" style="text-align:center;margin:14px 0 6px">كل تعديل هنا بيتحفظ على الجهاز وبيظهر في المتجر فوراً.</p>
      </section>`, { tab: 'account', cart: false, top: false });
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
    if (act === 'add') { e.preventDefault(); add(id); }
    else if (act === 'inc') { e.preventDefault(); add(id); }
    else if (act === 'dec') { e.preventDefault(); dec(id); }
    else if (act === 'usepromo') { e.preventDefault(); db.promo = el.getAttribute('data-code'); save(); toast('اتفعّل كود ' + db.promo + ' — هيظهر في السلة'); render(); }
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
    else if (act === 'adv') {
      const o = db.orders.filter((x) => x.id === id)[0];
      if (o && NEXT[o.status]) { o.status = NEXT[o.status]; o.history.push({ s: o.status, at: Date.now() }); save(); render(); toast('الطلب ' + o.id + ': ' + ST_LABEL[o.status]); }
    }
    else if (act === 'cancel') {
      const o = db.orders.filter((x) => x.id === id)[0];
      if (o) { o.status = 'cancelled'; o.history.push({ s: 'cancelled', at: Date.now() }); save(); render(); toast('الطلب اتلغى'); }
    }
    else if (act === 'toggle') {
      const i = invOf(id); i.off = !i.off; save(); render(); toast(i.off ? 'اتقفل من المتجر' : 'رجع للمتجر');
    }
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
  window.addEventListener('storage', function (ev) { if (ev.key === KEY) { location.reload(); } });

  /* keep the order page live while the admin advances it in another tab */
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
