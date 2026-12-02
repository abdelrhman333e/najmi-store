(() => {
  'use strict';

  const WA_NUMBER = '201027339331';
  const PRICE = 225;
  const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
  const I18N = {
    ar: {
      skip: 'تخطي إلى المنتجات', brand: 'نجمي ستور', cur: 'جنيه', close: 'إغلاق',
      'nav.products': 'المنتجات', 'nav.offers': 'العروض', 'nav.about': 'عن المتجر', 'nav.contact': 'تواصل معنا', 'nav.profile': 'حسابي',
      'hero.title': 'بناطيل قطن شبابية بـ 225 جنيه', 'hero.lead': 'اختر اللون واطلب مباشرة على واتساب. توصيل سريع داخل مصر.',
      'cta.order': 'اطلب على واتساب', 'cta.offers': 'شاهد العروض', 'products.title': 'منتجاتنا',
      'products.sub': 'أربعة ألوان بنفس الخامة ونفس السعر. اضغط على أي بنطلون لتشوف التفاصيل.',
      'card.details': 'التفاصيل', 'card.order': 'اطلب', 'offers.title': 'العروض',
      'offers.one.title': 'بنطلون واحد', 'offers.one.note': 'خصم 10% على السعر الأصلي.', 'offers.one.cta': 'اختر لونك',
      'offers.five.title': '5 بناطيل', 'offers.five.note': 'يعني البنطلون بـ 200 جنيه. وفّر 125 جنيه.', 'offers.five.cta': 'اطلب العرض',
      'about.title': 'عن نجمي ستور', 'about.sub': 'نوفر ملابس بجودة عالية وأسعار مناسبة، ونتابع معك الطلب لحد ما يوصل.',
      'about.p1': 'منتجات أصلية 100%', 'about.p2': 'ضمان استرجاع الأموال', 'about.p3': 'توصيل سريع وآمن', 'about.p4': 'خدمة عملاء ممتازة',
      'contact.title': 'تواصل معنا', 'contact.sub': 'أسرع طريقة هي واتساب. نرد عليك بالمقاسات والتوصيل.',
      'contact.wa': 'راسلنا على واتساب', 'contact.call': 'اتصال مباشر', 'footer.rights': 'جميع الحقوق محفوظة.',
      'cart.title': 'السلة', 'cart.total': 'الإجمالي', 'cart.clear': 'إفراغ السلة', 'cart.add': 'أضف للسلة',
      'cart.empty': 'سلتك فارغة الآن.', 'cart.added': 'تمت الإضافة إلى السلة.', 'cart.remove': 'إزالة',
      'cart.decrease': 'تقليل الكمية', 'cart.increase': 'زيادة الكمية', 'cart.item': 'قطعة', 'cart.color': 'اللون', 'cart.size': 'المقاس',
      'cart.each': 'سعر القطعة', 'cart.subtotal': 'المجموع',
      checkout: 'اطلب عبر واتساب', 'checkout.empty': 'أضف منتجات إلى السلة أولاً.', 'checkout.sent': 'تم فتح واتساب لإرسال طلبك.',
      'profile.eyebrow': 'مساحتك الخاصة', 'profile.title': 'ملفي الشخصي', 'profile.note': 'بياناتك محفوظة على هذا الجهاز فقط.',
      'profile.back': 'العودة للتسوق', 'profile.favorites': 'المفضلة', 'profile.saved': 'محفوظة لوقت لاحق', 'profile.orders': 'الطلبات السابقة',
      clear: 'مسح الكل', 'favorite.add': 'أضف للمفضلة', 'favorite.remove': 'إزالة من المفضلة',
      'favorite.empty': 'لم تحفظ منتجات في المفضلة بعد.', 'favorite.saved': 'أضيف إلى المفضلة.', 'favorite.removed': 'تمت الإزالة من المفضلة.',
      'save.later': 'احفظ لوقت لاحق', 'save.remove': 'إزالة من المحفوظات', 'save.empty': 'لا توجد منتجات محفوظة لوقت لاحق.',
      'save.added': 'تم الحفظ لوقت لاحق.', 'save.removed': 'تمت الإزالة من المحفوظات.', 'save.move': 'أضف إلى السلة',
      'profile.orders.empty': 'لا توجد طلبات سابقة بعد.', 'profile.empty': 'لا توجد عناصر هنا بعد.', 'order.date': 'التاريخ', 'order.remove': 'إزالة هذا الطلب',
      'select.color': 'اللون', 'select.size': 'المقاس', 'size.choose': 'اختر المقاس', 'aria.cart': 'فتح سلة التسوق', 'size.required': 'اختر المقاس أولاً.',
      aria: { swatches: 'اختر اللون', lang: 'Switch to English', theme: 'تبديل الوضع', menu: 'القائمة' },
      msgProduct: (n) => `أهلاً نجمي ستور، عايز أطلب ${n} بسعر 225 جنيه.\nالمقاس: `,
      msgOffer: 'أهلاً نجمي ستور، عايز عرض الـ 5 بناطيل بـ 1000 جنيه.\nالألوان والمقاسات: ',
      msgGeneral: 'أهلاً نجمي ستور، عندي استفسار.', langBtn: 'EN'
    },
    en: {
      skip: 'Skip to products', brand: 'Najmi Store', cur: 'EGP', close: 'Close',
      'nav.products': 'Products', 'nav.offers': 'Offers', 'nav.about': 'About', 'nav.contact': 'Contact', 'nav.profile': 'Profile',
      'hero.title': 'Cotton trousers for 225 EGP', 'hero.lead': 'Pick a colour and order straight on WhatsApp. Fast delivery across Egypt.',
      'cta.order': 'Order on WhatsApp', 'cta.offers': 'See offers', 'products.title': 'Products',
      'products.sub': 'Four colours, same fabric, same price. Tap any pair for details.',
      'card.details': 'Details', 'card.order': 'Order', 'offers.title': 'Offers',
      'offers.one.title': 'One pair', 'offers.one.note': '10% off the original price.', 'offers.one.cta': 'Pick a colour',
      'offers.five.title': '5 pairs', 'offers.five.note': 'That is 200 EGP a pair. You save 125 EGP.', 'offers.five.cta': 'Order the offer',
      'about.title': 'About Najmi Store', 'about.sub': 'Quality clothing at fair prices, and we stay with you until the order arrives.',
      'about.p1': '100% authentic products', 'about.p2': 'Money-back guarantee', 'about.p3': 'Fast, safe delivery', 'about.p4': 'Excellent customer service',
      'contact.title': 'Contact us', 'contact.sub': 'WhatsApp is the fastest way. We reply with sizes and delivery.',
      'contact.wa': 'Message us on WhatsApp', 'contact.call': 'Call us', 'footer.rights': 'All rights reserved.',
      'cart.title': 'Shopping cart', 'cart.total': 'Total', 'cart.clear': 'Clear cart', 'cart.add': 'Add to cart',
      'cart.empty': 'Your cart is empty.', 'cart.added': 'Added to your cart.', 'cart.remove': 'Remove',
      'cart.decrease': 'Decrease quantity', 'cart.increase': 'Increase quantity', 'cart.item': 'items', 'cart.color': 'Color', 'cart.size': 'Size',
      'cart.each': 'Unit price', 'cart.subtotal': 'Subtotal',
      checkout: 'Order via WhatsApp', 'checkout.empty': 'Add products to your cart first.', 'checkout.sent': 'WhatsApp opened to send your order.',
      'profile.eyebrow': 'Your space', 'profile.title': 'My profile', 'profile.note': 'Your information is saved on this device only.',
      'profile.back': 'Back to shopping', 'profile.favorites': 'Favorites', 'profile.saved': 'Saved for later', 'profile.orders': 'Previous orders',
      clear: 'Clear all', 'favorite.add': 'Add to favorites', 'favorite.remove': 'Remove from favorites',
      'favorite.empty': 'You have not saved any favorites yet.', 'favorite.saved': 'Added to favorites.', 'favorite.removed': 'Removed from favorites.',
      'save.later': 'Save for later', 'save.remove': 'Remove saved item', 'save.empty': 'Nothing saved for later.',
      'save.added': 'Saved for later.', 'save.removed': 'Removed from saved items.', 'save.move': 'Move to cart',
      'profile.orders.empty': 'No previous orders yet.', 'profile.empty': 'Nothing here yet.', 'order.date': 'Date', 'order.remove': 'Remove this order',
      'select.color': 'Color', 'select.size': 'Size', 'size.choose': 'Choose a size', 'aria.cart': 'Open shopping cart', 'size.required': 'Choose a size first.',
      aria: { swatches: 'Choose a colour', lang: 'Switch to Arabic', theme: 'Toggle theme', menu: 'Menu' },
      msgProduct: (n) => `Hi Najmi Store, I'd like to order the ${n} (225 EGP).\nSize: `,
      msgOffer: "Hi Najmi Store, I'd like the 5 trousers for 1000 EGP offer.\nColours and sizes: ",
      msgGeneral: 'Hi Najmi Store, I have a question.', langBtn: 'AR'
    }
  };

  const PRODUCTS = [
    { id: 'black', img: 'assets/img/black.png', tint: '#1c1f26', name: { ar: 'بنطلون أسود', en: 'Black trouser' }, blurb: { ar: 'شبابي عصري بخامة ممتازة ومقاسات متعددة.', en: 'Modern youth cut, excellent fabric, multiple sizes.' } },
    { id: 'olive', img: 'assets/img/z.png', tint: '#6f7342', name: { ar: 'بنطلون زيتي', en: 'Olive trouser' }, blurb: { ar: 'مريح وأنيق لجميع المناسبات.', en: 'Comfortable and stylish for any occasion.' } },
    { id: 'gray', img: 'assets/img/r.png', tint: '#8b9199', name: { ar: 'بنطلون رمادي', en: 'Gray trouser' }, blurb: { ar: 'ستايل عملي وجودة عالية.', en: 'Practical style and high quality.' } },
    { id: 'mint', img: 'assets/img/m.png', tint: '#8fd5b8', name: { ar: 'بنطلون Mint Green', en: 'Mint Green trouser' }, blurb: { ar: 'خامة قطنية مريحة.', en: 'Comfortable cotton fabric.' } }
  ];
  const DETAILS = { ar: 'شروال سمر ميلتون، قطن 100%.', en: 'Summer Milton fabric, 100% cotton.' };
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const storage = {
    get(key) {
      try { return localStorage.getItem(key); }
      catch (error) { console.warn('Local storage is unavailable.', error); return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); return true; }
      catch (error) { console.warn('Could not save store data.', error); return false; }
    }
  };
  const validIds = new Set(PRODUCTS.map((product) => product.id));
  const readList = (key, validator) => {
    const value = storage.get(key);
    if (!value) return [];
    try {
      const parsed = JSON.parse(value);
      if (!Array.isArray(parsed)) throw new TypeError('Expected a list.');
      return parsed.filter(validator);
    } catch (error) {
      console.warn(`Could not read saved ${key} data.`, error);
      return [];
    }
  };
  let lang = storage.get('lang') === 'en' ? 'en' : 'ar';
  let theme = storage.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let current = 0;
  let activeProduct = PRODUCTS[0];
  let cart = readList('najmi.cart', (item) => item && validIds.has(item.productId) && Number.isInteger(item.quantity) && item.quantity > 0)
    .map((item) => ({ productId: item.productId, size: typeof item.size === 'string' ? item.size.slice(0, 24) : '', quantity: Math.min(item.quantity, 99) }));
  let favorites = readList('najmi.favorites', (id) => validIds.has(id));
  let savedForLater = readList('najmi.saved', (id) => validIds.has(id));
  let orders = readList('najmi.orders', (order) => order && Number.isFinite(order.createdAt) && Array.isArray(order.items));
  const t = (key) => I18N[lang][key];
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const productFor = (id) => PRODUCTS.find((product) => product.id === id);
  const productName = (product) => product.name[lang];
  const sizeOptions = (selected = '') => `<option value="" disabled ${selected ? '' : 'selected'}>${t('size.choose')}</option>${SIZES.map((size) => `<option value="${size}" ${selected === size ? 'selected' : ''}>${size}</option>`).join('')}`;
  const announce = (message) => {
    let notice = $('#store-notice');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'store-notice';
      notice.className = 'store-notice';
      notice.setAttribute('role', 'status');
      notice.setAttribute('aria-live', 'polite');
      document.body.appendChild(notice);
    }
    notice.textContent = message;
    notice.classList.add('visible');
    clearTimeout(announce.timer);
    announce.timer = setTimeout(() => notice.classList.remove('visible'), 2600);
  };
  const persist = (key, data) => {
    if (!storage.set(key, JSON.stringify(data))) announce(lang === 'ar' ? 'تعذر حفظ البيانات على هذا الجهاز.' : 'Could not save data on this device.');
  };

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
  function buildSwatches() {
    const wrap = $('#swatches');
    wrap.replaceChildren();
    PRODUCTS.forEach((product, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'swatch';
      button.style.setProperty('--c', product.tint);
      button.setAttribute('role', 'radio');
      button.dataset.index = String(index);
      button.addEventListener('click', () => { current = index; renderHero(); });
      wrap.appendChild(button);
    });
  }
  function renderHero() {
    const product = PRODUCTS[current];
    const name = productName(product);
    $('#stage').style.setProperty('--tint', product.tint);
    setImg($('#stage-img'), product.img, name);
    $('#stage-name').textContent = name;
    $('#hero-order').href = waLink(I18N[lang].msgProduct(name));
    $$('.swatch').forEach((button, index) => {
      const selected = index === current;
      button.setAttribute('aria-checked', String(selected));
      button.setAttribute('aria-label', productName(PRODUCTS[index]));
      button.tabIndex = selected ? 0 : -1;
    });
  }
  $('#swatches').addEventListener('keydown', (event) => {
    const direction = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    const rtl = root.dir === 'rtl';
    const step = (event.key === 'ArrowRight' || event.key === 'ArrowLeft') && rtl ? -direction : direction;
    current = (current + step + PRODUCTS.length) % PRODUCTS.length;
    renderHero();
    $$('.swatch')[current].focus();
  });

  const dlg = $('#dlg');
  let dialogScrollX = 0;
  let dialogScrollY = 0;
  let previousCartCount;
  function lockPageScroll() {
    document.body.style.position = 'fixed';
    document.body.style.top = `${-dialogScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
  }
  function restoreDialogScroll() {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const previousScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(dialogScrollX, dialogScrollY);
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    }));
  }
  function syncFavoriteButton(button, productId) {
    const isFavorite = favorites.includes(productId);
    button.setAttribute('aria-pressed', String(isFavorite));
    button.setAttribute('aria-label', isFavorite ? t('favorite.remove') : t('favorite.add'));
    button.title = isFavorite ? t('favorite.remove') : t('favorite.add');
    button.classList.toggle('is-favorite', isFavorite);
    if (button.classList.contains('favorite-toggle')) button.textContent = isFavorite ? t('favorite.remove') : t('favorite.add');
  }
  function syncSavedButton(button, productId) {
    const isSaved = savedForLater.includes(productId);
    button.setAttribute('aria-pressed', String(isSaved));
    button.setAttribute('aria-label', isSaved ? t('save.remove') : t('save.later'));
    button.title = isSaved ? t('save.remove') : t('save.later');
    button.classList.toggle('is-saved', isSaved);
    if (button.id === 'dlg-save') button.textContent = isSaved ? t('save.remove') : t('save.later');
  }
  function renderGrid() {
    const grid = $('#grid');
    grid.replaceChildren();
    PRODUCTS.forEach((product) => {
      const name = productName(product);
      const card = document.createElement('article');
      card.className = 'card reveal';
      card.style.setProperty('--tint', product.tint);
      card.innerHTML = `
        <div class="card-media">
          <button class="card-art noimg-host" type="button" aria-label="${name}"><img loading="lazy" alt="${name}" width="480" height="480"></button>
          <button class="card-heart" type="button" aria-pressed="false" data-favorite="${product.id}"><span aria-hidden="true">♥</span></button>
          <button class="card-save" type="button" data-save="${product.id}" aria-label="${t('save.later')}">♡</button>
        </div>
        <div class="card-body">
          <h3>${name}</h3><p>${product.blurb[lang]}</p>
          <p class="card-price"><strong>${PRICE}</strong> ${t('cur')} <s>250</s></p>
          <label class="card-size-label" for="size-${product.id}">${t('select.size')}</label>
          <select class="card-size" id="size-${product.id}" data-size="${product.id}" required>${sizeOptions()}</select>
          <div class="card-actions">
            <button class="btn btn-primary btn-sm" type="button" data-add="${product.id}">${t('cart.add')}</button>
            <button class="btn btn-ghost btn-sm btn-details" type="button" data-details="${product.id}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>
              <span>${t('card.details')}</span>
            </button>
            <a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="${waLink(I18N[lang].msgProduct(name))}"><span class="ico ico-wa" aria-hidden="true"></span>${t('card.order')}</a>
          </div>
        </div>`;
      const image = $('img', card);
      bindImg(image);
      image.src = product.img;
      const favoriteButton = $('[data-favorite]', card);
      syncFavoriteButton(favoriteButton, product.id);
      syncSavedButton($('[data-save]', card), product.id);
      $('[data-add]', card).addEventListener('click', () => {
        const sizeSelect = $('[data-size]', card);
        if (!sizeSelect.value) {
          sizeSelect.focus();
          announce(t('size.required'));
          return;
        }
        addToCart(product, sizeSelect.value);
      });
      $('[data-details]', card).addEventListener('click', () => openDialog(product));
      $('.card-art', card).addEventListener('click', () => openDialog(product));
      favoriteButton.addEventListener('click', () => toggleFavorite(product.id));
      $('[data-save]', card).addEventListener('click', () => toggleSaved(product.id));
      grid.appendChild(card);
      observeReveal(card);
    });
  }
  function openDialog(product) {
    const previousSize = dlg.open ? $('#dlg-size').value : '';
    activeProduct = product;
    const name = productName(product);
    dlg.style.setProperty('--tint', product.tint);
    setImg($('#dlg-img'), product.img, name);
    $('#dlg-name').textContent = name;
    $('#dlg-desc').textContent = `${product.blurb[lang]} ${DETAILS[lang]}`;
    const sizeSelect = $('#dlg-size');
    sizeSelect.innerHTML = sizeOptions(previousSize);
    const colorSelect = $('#dlg-color');
    colorSelect.replaceChildren();
    PRODUCTS.forEach((variant) => {
      const option = document.createElement('option');
      option.value = variant.id;
      option.textContent = productName(variant);
      colorSelect.appendChild(option);
    });
    colorSelect.value = product.id;
    $('#dlg-size').value = previousSize;
    syncFavoriteButton($('#dlg-favorite'), product.id);
    syncSavedButton($('#dlg-save'), product.id);
    if (!dlg.open) {
      dialogScrollX = window.scrollX;
      dialogScrollY = window.scrollY;
      dlg.showModal();
      lockPageScroll();
    }
  }
  function selectedVariant() {
    return productFor($('#dlg-color').value) || activeProduct;
  }
  function addToCart(product, size) {
    if (!SIZES.includes(size)) {
      announce(t('size.required'));
      return false;
    }
    const normalizedSize = size;
    const existing = cart.find((item) => item.productId === product.id && item.size === normalizedSize);
    if (existing) existing.quantity = Math.min(99, existing.quantity + 1);
    else cart.push({ productId: product.id, size: normalizedSize, quantity: 1 });
    persist('najmi.cart', cart);
    renderShoppingData();
    announce(t('cart.added'));
    return true;
  }
  function toggleFavorite(productId) {
    favorites = favorites.includes(productId) ? favorites.filter((id) => id !== productId) : [...favorites, productId];
    persist('najmi.favorites', favorites);
    renderShoppingData();
    announce(favorites.includes(productId) ? t('favorite.saved') : t('favorite.removed'));
  }
  function toggleSaved(productId) {
    savedForLater = savedForLater.includes(productId) ? savedForLater.filter((id) => id !== productId) : [...savedForLater, productId];
    persist('najmi.saved', savedForLater);
    renderShoppingData();
    announce(savedForLater.includes(productId) ? t('save.added') : t('save.removed'));
  }
  function changeQuantity(itemIndex, amount) {
    const item = cart[itemIndex];
    if (!item) return;
    item.quantity += amount;
    if (item.quantity <= 0) cart.splice(itemIndex, 1);
    else item.quantity = Math.min(99, item.quantity);
    persist('najmi.cart', cart);
    renderShoppingData();
  }
  function removeCartItem(itemIndex) {
    if (itemIndex < 0 || itemIndex >= cart.length) return;
    cart.splice(itemIndex, 1);
    persist('najmi.cart', cart);
    renderShoppingData();
  }
  function makeButton(label, className, action, ariaLabel = '') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.textContent = label;
    if (ariaLabel) button.setAttribute('aria-label', ariaLabel);
    button.addEventListener('click', action);
    return button;
  }
  function renderCartItems(container, inProfile = false) {
    container.replaceChildren();
    if (!cart.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = t('cart.empty');
      container.appendChild(empty);
      return;
    }
    cart.forEach((item, index) => {
      const product = productFor(item.productId);
      if (!product) return;
      const row = document.createElement('article');
      row.className = 'cart-row';
      const imageWrap = document.createElement('div');
      imageWrap.className = 'cart-thumb noimg-host';
      imageWrap.style.setProperty('--tint', product.tint);
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.alt = productName(product);
      image.src = product.img;
      bindImg(image);
      imageWrap.appendChild(image);
      const details = document.createElement('div');
      details.className = 'cart-row-details';
      const name = document.createElement('h3');
      name.textContent = productName(product);
      const variant = document.createElement('p');
      variant.textContent = `${t('cart.color')}: ${productName(product)} · ${t('cart.size')}: ${item.size || '—'}`;
      const price = document.createElement('strong');
      price.className = 'cart-row-price';
      price.textContent = `${t('cart.each')}: ${PRICE} ${t('cur')} · ${t('cart.subtotal')}: ${PRICE * item.quantity} ${t('cur')}`;
      details.append(name, variant, price);
      const actions = document.createElement('div');
      actions.className = 'cart-row-actions';
      const quantity = document.createElement('div');
      quantity.className = 'quantity-control';
      const quantityText = document.createElement('span');
      quantityText.textContent = String(item.quantity);
      quantityText.setAttribute('aria-live', 'polite');
      quantity.append(
        makeButton('−', 'quantity-btn', () => changeQuantity(index, -1), t('cart.decrease')),
        quantityText,
        makeButton('+', 'quantity-btn', () => changeQuantity(index, 1), t('cart.increase'))
      );
      actions.appendChild(quantity);
      actions.appendChild(makeButton(t('cart.remove'), 'text-action', () => removeCartItem(index)));
      if (inProfile) actions.appendChild(makeButton(t('save.later'), 'text-action', () => {
        removeCartItem(index);
        if (!savedForLater.includes(product.id)) {
          savedForLater = [...savedForLater, product.id];
          persist('najmi.saved', savedForLater);
          renderShoppingData();
        }
      }));
      row.append(imageWrap, details, actions);
      container.appendChild(row);
    });
  }
  function renderSavedProducts(container, ids, kind) {
    container.replaceChildren();
    if (!ids.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = kind === 'favorites' ? t('favorite.empty') : t('save.empty');
      container.appendChild(empty);
      return;
    }
    ids.forEach((id) => {
      const product = productFor(id);
      if (!product) return;
      const row = document.createElement('article');
      row.className = 'profile-product';
      const photo = document.createElement('div');
      photo.className = 'profile-thumb noimg-host';
      photo.style.setProperty('--tint', product.tint);
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.src = product.img;
      image.alt = productName(product);
      bindImg(image);
      photo.appendChild(image);
      const detail = document.createElement('div');
      detail.className = 'profile-product-info';
      const title = document.createElement('h3');
      title.textContent = productName(product);
      const price = document.createElement('p');
      price.textContent = `${PRICE} ${t('cur')}`;
      detail.append(title, price);
      const actions = document.createElement('div');
      actions.className = 'profile-item-actions';
      const sizeSelect = document.createElement('select');
      sizeSelect.className = 'card-size profile-size';
      sizeSelect.required = true;
      sizeSelect.setAttribute('aria-label', `${t('select.size')}: ${productName(product)}`);
      sizeSelect.innerHTML = sizeOptions();
      const moveButton = makeButton(t('save.move'), 'btn btn-primary btn-sm', () => {
        if (!SIZES.includes(sizeSelect.value)) {
          sizeSelect.focus();
          announce(t('size.required'));
          return;
        }
        if (addToCart(product, sizeSelect.value) && kind === 'saved') {
          savedForLater = savedForLater.filter((savedId) => savedId !== product.id);
          persist('najmi.saved', savedForLater);
          renderShoppingData();
        }
      });
      actions.append(sizeSelect, moveButton);
      const removeLabel = kind === 'favorites' ? t('favorite.remove') : t('save.remove');
      actions.appendChild(makeButton(t('cart.remove'), 'text-action', () => {
        const list = kind === 'favorites' ? favorites : savedForLater;
        const next = list.filter((savedId) => savedId !== product.id);
        if (kind === 'favorites') { favorites = next; persist('najmi.favorites', favorites); }
        else { savedForLater = next; persist('najmi.saved', savedForLater); }
        renderShoppingData();
      }, removeLabel));
      row.append(photo, detail, actions);
      container.appendChild(row);
    });
  }
  function renderOrders() {
    const container = $('#profile-orders');
    container.replaceChildren();
    if (!orders.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = t('profile.orders.empty');
      container.appendChild(empty);
      return;
    }
    orders.forEach((order, index) => {
      const row = document.createElement('article');
      row.className = 'order-entry';
      const date = document.createElement('time');
      date.dateTime = new Date(order.createdAt).toISOString();
      date.textContent = `${t('order.date')}: ${new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(order.createdAt)}`;
      row.appendChild(date);
      const list = document.createElement('ul');
      (Array.isArray(order.items) ? order.items : []).forEach((item) => {
        const line = document.createElement('li');
        const product = productFor(item.productId);
        const name = product ? productName(product) : item.productId;
        line.textContent = `${t('cart.color')}: ${name}${item.size ? ` · ${t('cart.size')}: ${item.size}` : ''} · ${t('cart.each')}: ${PRICE} ${t('cur')} × ${item.quantity} — ${t('cart.subtotal')}: ${PRICE * item.quantity} ${t('cur')}`;
        list.appendChild(line);
      });
      const total = document.createElement('strong');
      total.textContent = `${t('cart.total')}: ${order.total} ${t('cur')}`;
      row.append(list, total, makeButton(t('cart.remove'), 'text-action', () => {
        orders.splice(index, 1);
        persist('najmi.orders', orders);
        renderOrders();
      }, t('order.remove')));
      container.appendChild(row);
    });
  }
  function cartTotal() { return cart.reduce((total, item) => total + PRICE * item.quantity, 0); }
  function renderShoppingData() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    $('#cart-count').textContent = String(count);
    $('#cart-open').setAttribute('aria-label', `${t('aria.cart')}: ${count}`);
    $('#fab-count').textContent = String(count);
    $('#fab-count').hidden = count === 0;
    $('#fab').setAttribute('aria-label', `${t('aria.cart')}: ${count}`);
    if (previousCartCount !== undefined && count !== previousCartCount) {
      [$('#cart-count'), $('#fab-count')].forEach((badge) => {
        badge.classList.remove('count-pop');
        void badge.offsetWidth;
        badge.classList.add('count-pop');
      });
    }
    previousCartCount = count;
    renderCartItems($('#cart-items'));
    renderCartItems($('#profile-cart'), true);
    $('#cart-total').textContent = `${cartTotal()} ${t('cur')}`;
    $('#profile-cart-total').textContent = `${cartTotal()} ${t('cur')}`;
    renderSavedProducts($('#profile-favorites'), favorites, 'favorites');
    renderSavedProducts($('#profile-saved'), savedForLater, 'saved');
    renderOrders();
    $$('.card-heart').forEach((button) => syncFavoriteButton(button, button.dataset.favorite));
    $$('[data-save]').forEach((button) => syncSavedButton(button, button.dataset.save));
    syncFavoriteButton($('#dlg-favorite'), activeProduct.id);
    syncSavedButton($('#dlg-save'), selectedVariant().id);
  }
  function orderMessage() {
    const lines = cart.map((item) => {
      const product = productFor(item.productId);
      const name = productName(product);
      const size = item.size || (lang === 'ar' ? 'غير محدد' : 'Not specified');
      return `• ${name} | ${t('cart.color')}: ${name} | ${t('cart.size')}: ${size} | ${t('cart.each')}: ${PRICE} ${t('cur')} | ${lang === 'ar' ? 'الكمية' : 'Qty'}: ${item.quantity} | ${t('cart.subtotal')}: ${PRICE * item.quantity} ${t('cur')}`;
    });
    const heading = lang === 'ar' ? 'أهلاً نجمي ستور، أريد طلب المنتجات التالية:' : 'Hello Najmi Store, I would like to order:';
    const total = lang === 'ar' ? 'الإجمالي' : 'Total';
    return `${heading}\n${lines.join('\n')}\n\n${total}: ${cartTotal()} ${t('cur')}`;
  }
  function checkout() {
    if (!cart.length) { announce(t('checkout.empty')); return; }
    if (cart.some((item) => !SIZES.includes(item.size))) { announce(t('size.required')); return; }
    const opened = window.open(waLink(orderMessage()), '_blank');
    if (!opened) {
      announce(lang === 'ar' ? 'تعذر فتح واتساب. تحقق من إعدادات النوافذ المنبثقة.' : 'WhatsApp could not open. Check your pop-up settings.');
      return;
    }
    opened.opener = null;
    orders = [{ createdAt: Date.now(), total: cartTotal(), items: cart.map((item) => ({ ...item })) }, ...orders].slice(0, 50);
    persist('najmi.orders', orders);
    renderShoppingData();
    announce(t('checkout.sent'));
  }

  function applyLang() {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach((element) => {
      const value = I18N[lang][element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });
    const aria = I18N[lang].aria;
    $('#lang').textContent = I18N[lang].langBtn;
    $('#lang').setAttribute('aria-label', aria.lang);
    $('#theme').setAttribute('aria-label', aria.theme);
    $('#menu').setAttribute('aria-label', aria.menu);
    $('#profile-link').setAttribute('aria-label', lang === 'ar' ? 'الملف الشخصي' : 'Profile');
    $('#dlg-close').setAttribute('aria-label', t('close'));
    $('#swatches').setAttribute('aria-label', aria.swatches);
    $('#dlg-size').innerHTML = sizeOptions($('#dlg-size').value);
    $('#offer-order').href = waLink(I18N[lang].msgOffer);
    $('#contact-wa').href = waLink(I18N[lang].msgGeneral);
    renderHero();
    renderGrid();
    if (dlg.open) openDialog(activeProduct);
    renderShoppingData();
  }
  function applyTheme() {
    root.dataset.theme = theme;
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#0B1220' : '#1F4BFF';
  }
  $('#lang').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    storage.set('lang', lang);
    applyLang();
  });
  $('#theme').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    storage.set('theme', theme);
    applyTheme();
  });
  const header = $('#header');
  const menuBtn = $('#menu');
  function setMenu(open) {
    header.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('open')));
  $$('#nav a').forEach((anchor) => anchor.addEventListener('click', (event) => {
    setMenu(false);
    if (anchor.getAttribute('href') === '#profile') {
      event.preventDefault();
      showProfile(true);
    } else showProfile(false);
  }));
  $('#profile-link').addEventListener('click', (event) => { event.preventDefault(); showProfile(true); });
  function showProfile(show) {
    const profile = $('#profile-view');
    profile.hidden = !show;
    $$('#products, #offers, #about, #contact, .hero').forEach((section) => { section.hidden = show; });
    document.body.classList.toggle('profile-active', show);
    if (show) {
      history.replaceState(null, '', '#profile');
      profile.scrollIntoView({ behavior: 'smooth', block: 'start' });
      renderShoppingData();
    } else if (location.hash === '#profile') {
      history.replaceState(null, '', '#products');
    }
  }
  window.addEventListener('hashchange', () => showProfile(location.hash === '#profile'));
  $('#cart-open').addEventListener('click', () => $('#cart-dialog').showModal());
  $('#fab').addEventListener('click', () => $('#cart-dialog').showModal());
  $('#cart-close').addEventListener('click', () => $('#cart-dialog').close());
  $('#cart-clear').addEventListener('click', () => { cart = []; persist('najmi.cart', cart); renderShoppingData(); });
  $('#cart-checkout').addEventListener('click', checkout);
  $('#profile-checkout').addEventListener('click', checkout);
  $('#dlg-add').addEventListener('click', () => {
    const sizeSelect = $('#dlg-size');
    if (!sizeSelect.value) {
      sizeSelect.focus();
      announce(t('size.required'));
      return;
    }
    if (addToCart(selectedVariant(), sizeSelect.value)) dlg.close();
  });
  $('#dlg-favorite').addEventListener('click', () => toggleFavorite(selectedVariant().id));
  $('#dlg-save').addEventListener('click', () => { toggleSaved(selectedVariant().id); dlg.close(); });
  $('#dlg-color').addEventListener('change', () => {
    const product = selectedVariant();
    activeProduct = product;
    dlg.style.setProperty('--tint', product.tint);
    setImg($('#dlg-img'), product.img, productName(product));
    $('#dlg-name').textContent = productName(product);
    $('#dlg-desc').textContent = `${product.blurb[lang]} ${DETAILS[lang]}`;
    syncFavoriteButton($('#dlg-favorite'), product.id);
  });
  dlg.addEventListener('close', restoreDialogScroll);
  dlg.addEventListener('click', (event) => { if (event.target === dlg) dlg.close(); });
  $('#dlg-close').addEventListener('click', () => dlg.close());
  $('#cart-dialog').addEventListener('click', (event) => { if (event.target === $('#cart-dialog')) $('#cart-dialog').close(); });
  $$('[data-clear]').forEach((button) => button.addEventListener('click', () => {
    const section = button.dataset.clear;
    if (section === 'favorites') { favorites = []; persist('najmi.favorites', favorites); }
    if (section === 'saved') { savedForLater = []; persist('najmi.saved', savedForLater); }
    if (section === 'cart') { cart = []; persist('najmi.cart', cart); }
    if (section === 'orders') { orders = []; persist('najmi.orders', orders); }
    renderShoppingData();
  }));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });
  bindImg($('#dlg-img'));
  bindImg($('#stage-img'));

  let revealObserver;
  function observeReveal(element) {
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add('is-visible');
  }
  function initReveal() {
    const elements = $$('.hero-copy, .stage, .block, .offer, .contact-row, .points li');
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
      elements.forEach((element) => { element.classList.add('reveal'); revealObserver.observe(element); });
    } else elements.forEach((element) => element.classList.add('is-visible'));
  }

  $('#year').textContent = new Date().getFullYear();
  buildSwatches();
  applyTheme();
  applyLang();
  initReveal();
  if (location.hash === '#profile') showProfile(true);
})();
