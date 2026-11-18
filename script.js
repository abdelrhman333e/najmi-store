(() => {
  'use strict';

  const WA_NUMBER = '201027339331';

  const I18N = {
    ar: {
      skip: 'تخطي إلى المنتجات', brand: 'نجمي ستور', cur: 'جنيه', close: 'إغلاق',
      'nav.products': 'المنتجات', 'nav.offers': 'العروض', 'nav.about': 'عن المتجر', 'nav.contact': 'تواصل معنا',
      'hero.title': 'بناطيل قطن شبابية بـ 225 جنيه',
      'hero.lead': 'اختر اللون واطلب مباشرة على واتساب. توصيل سريع داخل مصر.',
      'cta.order': 'اطلب على واتساب', 'cta.offers': 'شاهد العروض',
      'products.title': 'منتجاتنا',
      'products.sub': 'أربعة ألوان بنفس الخامة ونفس السعر. اضغط على أي بنطلون لتشوف التفاصيل.',
      'card.details': 'التفاصيل', 'card.order': 'اطلب',
      'offers.title': 'العروض',
      'offers.one.title': 'بنطلون واحد', 'offers.one.note': 'خصم 10% على السعر الأصلي.', 'offers.one.cta': 'اختر لونك',
      'offers.five.title': '5 بناطيل', 'offers.five.note': 'يعني البنطلون بـ 200 جنيه. وفّر 125 جنيه.', 'offers.five.cta': 'اطلب العرض',
      'about.title': 'عن نجمي ستور',
      'about.sub': 'نوفر ملابس بجودة عالية وأسعار مناسبة، ونتابع معك الطلب لحد ما يوصل.',
      'about.p1': 'منتجات أصلية 100%', 'about.p2': 'ضمان استرجاع الأموال', 'about.p3': 'توصيل سريع وآمن', 'about.p4': 'خدمة عملاء ممتازة',
      'contact.title': 'تواصل معنا', 'contact.sub': 'أسرع طريقة هي واتساب. نرد عليك بالمقاسات والتوصيل.',
      'contact.wa': 'راسلنا على واتساب', 'contact.call': 'اتصال مباشر',
      'footer.rights': 'جميع الحقوق محفوظة.',
      aria: { swatches: 'اختر اللون', lang: 'Switch to English', theme: 'تبديل الوضع', menu: 'القائمة' },
      msgProduct: (n) => `أهلاً نجمي ستور، عايز أطلب ${n} بسعر 225 جنيه.\nالمقاس: `,
      msgOffer: 'أهلاً نجمي ستور، عايز عرض الـ 5 بناطيل بـ 1000 جنيه.\nالألوان والمقاسات: ',
      msgGeneral: 'أهلاً نجمي ستور، عندي استفسار.',
      langBtn: 'EN'
    },
    en: {
      skip: 'Skip to products', brand: 'Najmi Store', cur: 'EGP', close: 'Close',
      'nav.products': 'Products', 'nav.offers': 'Offers', 'nav.about': 'About', 'nav.contact': 'Contact',
      'hero.title': 'Cotton trousers for 225 EGP',
      'hero.lead': 'Pick a colour and order straight on WhatsApp. Fast delivery across Egypt.',
      'cta.order': 'Order on WhatsApp', 'cta.offers': 'See offers',
      'products.title': 'Products',
      'products.sub': 'Four colours, same fabric, same price. Tap any pair for details.',
      'card.details': 'Details', 'card.order': 'Order',
      'offers.title': 'Offers',
      'offers.one.title': 'One pair', 'offers.one.note': '10% off the original price.', 'offers.one.cta': 'Pick a colour',
      'offers.five.title': '5 pairs', 'offers.five.note': 'That is 200 EGP a pair. You save 125 EGP.', 'offers.five.cta': 'Order the offer',
      'about.title': 'About Najmi Store',
      'about.sub': 'Quality clothing at fair prices, and we stay with you until the order arrives.',
      'about.p1': '100% authentic products', 'about.p2': 'Money-back guarantee', 'about.p3': 'Fast, safe delivery', 'about.p4': 'Excellent customer service',
      'contact.title': 'Contact us', 'contact.sub': 'WhatsApp is the fastest way. We reply with sizes and delivery.',
      'contact.wa': 'Message us on WhatsApp', 'contact.call': 'Call us',
      'footer.rights': 'All rights reserved.',
      aria: { swatches: 'Choose a colour', lang: 'التبديل إلى العربية', theme: 'Toggle theme', menu: 'Menu' },
      msgProduct: (n) => `Hi Najmi Store, I'd like to order the ${n} (225 EGP).\nSize: `,
      msgOffer: "Hi Najmi Store, I'd like the 5 trousers for 1000 EGP offer.\nColours and sizes: ",
      msgGeneral: 'Hi Najmi Store, I have a question.',
      langBtn: 'AR'
    }
  };

  const PRODUCTS = [
    { id: 'black', img: 'assets/img/black.png', tint: '#1c1f26',
      name: { ar: 'بنطلون أسود', en: 'Black trouser' },
      blurb: { ar: 'شبابي عصري بخامة ممتازة ومقاسات متعددة.', en: 'Modern youth cut, excellent fabric, multiple sizes.' } },
    { id: 'olive', img: 'assets/img/z.png', tint: '#6f7342',
      name: { ar: 'بنطلون زيتي', en: 'Olive trouser' },
      blurb: { ar: 'مريح وأنيق لجميع المناسبات.', en: 'Comfortable and stylish for any occasion.' } },
    { id: 'gray', img: 'assets/img/r.png', tint: '#8b9199',
      name: { ar: 'بنطلون رمادي', en: 'Gray trouser' },
      blurb: { ar: 'ستايل عملي وجودة عالية.', en: 'Practical style and high quality.' } },
    { id: 'mint', img: 'assets/img/m.png', tint: '#8fd5b8',
      name: { ar: 'بنطلون Mint Green', en: 'Mint Green trouser' },
      blurb: { ar: 'خامة قطنية مريحة.', en: 'Comfortable cotton fabric.' } }
  ];
  const DETAILS = {
    ar: 'شروال سمر ميلتون، قطن 100%.',
    en: 'Summer Milton fabric, 100% cotton.'
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }
  };

  let lang = store.get('lang') === 'en' ? 'en' : 'ar';
  let theme = store.get('theme') ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let current = 0;

  const t = (k) => I18N[lang][k];
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  // Show the colour block when an image file is missing.
  function bindImg(img) {
    const host = img.closest('.noimg-host');
    img.onerror = () => host && host.classList.add('noimg');
    img.onload = () => host && host.classList.remove('noimg');
  }
  function setImg(img, src, alt) {
    const host = img.closest('.noimg-host');
    if (host) host.classList.remove('noimg');
    img.alt = alt;
    img.src = src;
  }

  /* ---------- Hero ---------- */
  function buildSwatches() {
    const wrap = $('#swatches');
    wrap.innerHTML = '';
    PRODUCTS.forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.style.setProperty('--c', p.tint);
      b.setAttribute('role', 'radio');
      b.dataset.i = i;
      b.addEventListener('click', () => { current = i; renderHero(); });
      wrap.appendChild(b);
    });
  }
  function renderHero() {
    const p = PRODUCTS[current];
    const name = p.name[lang];
    $('#stage').style.setProperty('--tint', p.tint);
    setImg($('#stage-img'), p.img, name);
    $('#stage-name').textContent = name;
    $('#hero-order').href = waLink(I18N[lang].msgProduct(name));
    $$('.swatch').forEach((b, i) => {
      const on = i === current;
      b.setAttribute('aria-checked', on);
      b.setAttribute('aria-label', PRODUCTS[i].name[lang]);
      b.tabIndex = on ? 0 : -1;
    });
  }

  // arrow keys inside the swatch group
  $('#swatches').addEventListener('keydown', (e) => {
    const dir = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const rtl = root.dir === 'rtl';
    const step = (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && rtl ? -dir : dir;
    current = (current + step + PRODUCTS.length) % PRODUCTS.length;
    renderHero();
    $$('.swatch')[current].focus();
  });

  /* ---------- Product grid + dialog ---------- */
  const dlg = $('#dlg');
  function renderGrid() {
    const grid = $('#grid');
    grid.innerHTML = '';
    PRODUCTS.forEach((p) => {
      const name = p.name[lang];
      const card = document.createElement('article');
      card.className = 'card';
      card.style.setProperty('--tint', p.tint);
      card.innerHTML = `
        <button class="card-art noimg-host" type="button" aria-label="${name}">
          <img loading="lazy" alt="${name}" width="480" height="480">
        </button>
        <div class="card-body">
          <h3>${name}</h3>
          <p>${p.blurb[lang]}</p>
          <p class="card-price"><strong>225</strong> ${t('cur')} <s>250</s></p>
          <div class="card-actions">
            <a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="${waLink(I18N[lang].msgProduct(name))}">
              <span class="ico ico-wa" aria-hidden="true"></span>${t('card.order')}
            </a>
            <button class="btn btn-ghost btn-sm" type="button">${t('card.details')}</button>
          </div>
        </div>`;
      const img = $('img', card);
      bindImg(img);
      img.src = p.img;
      $('.card-art', card).addEventListener('click', () => openDialog(p));
      $('.btn-ghost', card).addEventListener('click', () => openDialog(p));
      grid.appendChild(card);
    });
  }
  function openDialog(p) {
    const name = p.name[lang];
    dlg.style.setProperty('--tint', p.tint);
    setImg($('#dlg-img'), p.img, name);
    $('#dlg-name').textContent = name;
    $('#dlg-desc').textContent = `${p.blurb[lang]} ${DETAILS[lang]}`;
    $('#dlg-order').href = waLink(I18N[lang].msgProduct(name));
    dlg.showModal();
    document.body.style.overflow = 'hidden';
  }
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  $('#dlg-close').addEventListener('click', () => dlg.close());
  bindImg($('#dlg-img'));
  bindImg($('#stage-img'));

  /* ---------- Language, theme, menu ---------- */
  function applyLang() {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach((el) => {
      const v = I18N[lang][el.dataset.i18n];
      if (v !== undefined) el.textContent = v;
    });
    const a = I18N[lang].aria;
    $('#lang').textContent = I18N[lang].langBtn;
    $('#lang').setAttribute('aria-label', a.lang);
    $('#theme').setAttribute('aria-label', a.theme);
    $('#menu').setAttribute('aria-label', a.menu);
    $('#swatches').setAttribute('aria-label', a.swatches);
    $('#offer-order').href = waLink(I18N[lang].msgOffer);
    $('#contact-wa').href = waLink(I18N[lang].msgGeneral);
    $('#fab').href = waLink(I18N[lang].msgGeneral);
    renderHero();
    renderGrid();
  }
  function applyTheme() {
    root.dataset.theme = theme;
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#0B1220' : '#1F4BFF';
  }

  $('#lang').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    store.set('lang', lang);
    applyLang();
  });
  $('#theme').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    store.set('theme', theme);
    applyTheme();
  });

  const header = $('#header');
  const menuBtn = $('#menu');
  function setMenu(open) {
    header.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Init ---------- */
  $('#year').textContent = new Date().getFullYear();
  buildSwatches();
  applyTheme();
  applyLang();
})();