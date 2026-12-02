(() => {
  'use strict';

  // رقم واتساب المتجر وعروض الباقات الثابتة.
  const WA_NUMBER = '201027339331';
  const BUNDLE_PRICE = 1000;
  const BUNDLE_ORIGINAL_PRICE = 1125;
  const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

  // أسعار الشحن التجريبية: عدّل المحافظات والأسعار هنا قبل نشر المتجر.
  const DEMO_SHIPPING_RATES = [
    { id: 'cairo', ar: 'القاهرة', en: 'Cairo', price: 50 },
    { id: 'giza', ar: 'الجيزة', en: 'Giza', price: 55 },
    { id: 'alexandria', ar: 'الإسكندرية', en: 'Alexandria', price: 65 },
    { id: 'qalyubia', ar: 'القليوبية', en: 'Qalyubia', price: 60 },
    { id: 'sharqia', ar: 'الشرقية', en: 'Sharqia', price: 65 },
    { id: 'gharbia', ar: 'الغربية', en: 'Gharbia', price: 65 },
    { id: 'monufia', ar: 'المنوفية', en: 'Monufia', price: 65 },
    { id: 'beheira', ar: 'البحيرة', en: 'Beheira', price: 70 },
    { id: 'kafr-el-sheikh', ar: 'كفر الشيخ', en: 'Kafr El Sheikh', price: 70 },
    { id: 'dakahlia', ar: 'الدقهلية', en: 'Dakahlia', price: 70 },
    { id: 'damietta', ar: 'دمياط', en: 'Damietta', price: 75 },
    { id: 'port-said', ar: 'بورسعيد', en: 'Port Said', price: 75 },
    { id: 'ismailia', ar: 'الإسماعيلية', en: 'Ismailia', price: 75 },
    { id: 'suez', ar: 'السويس', en: 'Suez', price: 75 },
    { id: 'north-sinai', ar: 'شمال سيناء', en: 'North Sinai', price: 110 },
    { id: 'south-sinai', ar: 'جنوب سيناء', en: 'South Sinai', price: 120 },
    { id: 'faiyum', ar: 'الفيوم', en: 'Faiyum', price: 70 },
    { id: 'beni-suef', ar: 'بني سويف', en: 'Beni Suef', price: 75 },
    { id: 'minya', ar: 'المنيا', en: 'Minya', price: 80 },
    { id: 'asyut', ar: 'أسيوط', en: 'Asyut', price: 85 },
    { id: 'sohag', ar: 'سوهاج', en: 'Sohag', price: 90 },
    { id: 'qena', ar: 'قنا', en: 'Qena', price: 95 },
    { id: 'luxor', ar: 'الأقصر', en: 'Luxor', price: 95 },
    { id: 'aswan', ar: 'أسوان', en: 'Aswan', price: 100 },
    { id: 'red-sea', ar: 'البحر الأحمر', en: 'Red Sea', price: 105 },
    { id: 'new-valley', ar: 'الوادي الجديد', en: 'New Valley', price: 110 },
    { id: 'matrouh', ar: 'مطروح', en: 'Matrouh', price: 105 }
  ];
  const I18N = {
    ar: {
      skip: 'تخطي إلى المنتجات', brand: 'نجمي ستور', cur: 'جنيه', close: 'إغلاق',
      'nav.home': 'الرئيسية', 'nav.products': 'المنتجات', 'nav.offers': 'العروض', 'nav.about': 'عني', 'nav.contact': 'التواصل', 'nav.profile': 'حسابي',
      'nav.delivery': 'التوصيل', 'nav.reviews': 'آراء',
      'hero.title': 'بناطيل قطن شبابية بـ', 'hero.lead': 'اختر اللون واطلب مباشرة على واتساب. توصيل سريع داخل مصر.',
      'cta.order': 'اطلب على واتساب', 'cta.offers': 'شاهد العروض', 'products.title': 'منتجاتنا',
      'products.sub': 'خمسة ألوان؛ تفاصيل اللون والمقاس والسعر موضحة في كل منتج.',
      'products.search': 'ابحث عن منتج', 'products.search.placeholder': 'اكتب اسم اللون أو المنتج', 'products.filters': 'فلاتر المنتجات',
      'products.filter.color': 'اللون', 'products.filter.allColors': 'كل الألوان',
      'products.filter.size': 'المقاس المتاح', 'products.filter.allSizes': 'كل المقاسات',
      'products.filter.clear': 'مسح الفلاتر', 'products.filter.empty': 'لا توجد منتجات مطابقة لاختياراتك.',
      'card.details': 'التفاصيل', 'card.order': 'اطلب', 'offers.title': 'العروض',
      'size.help': 'المقاسات قد تختلف من موديل لآخر؛ اسألنا قبل الطلب.',
      'size.guide': 'اسأل عن المقاس على واتساب',
      'offers.one.title': 'بنطلون واحد', 'offers.one.note': 'يختلف السعر حسب المنتج؛ راجع سعر اللون الذي تختاره.', 'offers.one.cta': 'اختر لونك',
      'offers.five.title': '5 بناطيل', 'offers.five.note': '5 بناطيل بـ {price} جنيه. وفّر {saving} جنيه.', 'offers.five.cta': 'اطلب العرض',
      'about.title': 'عن نجمي ستور', 'about.sub': 'نوفر ملابس بجودة عالية وأسعار مناسبة، ونتابع معك الطلب لحد ما يوصل.',
      'about.p1': 'منتجات أصلية 100%', 'about.p2': 'ضمان استرجاع الأموال', 'about.p3': 'توصيل سريع وآمن', 'about.p4': 'خدمة عملاء ممتازة',
      'delivery.title': 'التوصيل والاستبدال والاسترجاع',
      'delivery.sub': 'اختر محافظتك لمعاينة تكلفة التوصيل التجريبية.',
      'delivery.governorate': 'المحافظة', 'delivery.choose': 'اختر المحافظة',
      'delivery.policy.title': 'الاستبدال والاسترجاع',
      'delivery.policy.demo': 'الاسترجاع متاح خلال 14 يومًا من تاريخ الشراء، والاستبدال متاح خلال 30 يومًا من تاريخ الشراء. يمكن الاستبدال بمنتج بنفس السعر، أو دفع فرق السعر إذا كان المنتج البديل أغلى.',
      'delivery.policy.shipping': 'رسوم توصيل الطلب الأصلي على العميل. عند الاستبدال يتحمل العميل رسوم توصيل المنتج البديل مرة أخرى، وعند الاسترجاع يتحمل رسوم شحن إرجاع المنتج. لا تُرد رسوم توصيل الطلب الأصلي.',
      'delivery.policy.hint': 'تُحتسب المدد من تاريخ الشراء. تواصل معنا لترتيب طلب الاستبدال أو الاسترجاع.',
      'reviews.title': 'آراء العملاء', 'reviews.sub': 'الآراء النموذجية معلمة بوضوح إلى أن تتوفر آراء حقيقية.',
      'reviews.demo': 'تنبيه: الآراء التالية تجريبية وغير حقيقية، وهي للعرض فقط.',
      'reviews.one.quote': 'التصميم شكله جميل، ومتحمس أشوفه على الطبيعة.',
      'reviews.one.name': 'رأي تجريبي 1 — ليس عميلًا حقيقيًا',
      'reviews.two.quote': 'اختيار اللون والمقاس من المتجر كان سهلًا.',
      'reviews.two.name': 'رأي تجريبي 2 — ليس عميلًا حقيقيًا',
      'reviews.three.quote': 'التجربة المعروضة هنا مثال مؤقت إلى أن تُضاف آراء حقيقية.',
      'reviews.three.name': 'رأي تجريبي 3 — ليس عميلًا حقيقيًا',
      'contact.title': 'تواصل معنا', 'contact.sub': 'أسرع طريقة هي واتساب. نرد عليك بالمقاسات والتوصيل.',
      'contact.wa': 'راسلنا على واتساب', 'contact.call': 'اتصال مباشر', 'footer.rights': 'جميع الحقوق محفوظة.',
      'cart.title': 'السلة', 'cart.total': 'الإجمالي', 'cart.clear': 'إفراغ السلة', 'cart.add': 'أضف للسلة',
      'cart.empty': 'سلتك فارغة الآن.', 'cart.added': 'تمت الإضافة إلى السلة.', 'cart.remove': 'إزالة',
      'cart.decrease': 'تقليل الكمية', 'cart.increase': 'زيادة الكمية', 'cart.item': 'قطعة', 'cart.color': 'اللون', 'cart.size': 'المقاس',
      'cart.each': 'سعر القطعة', 'cart.subtotal': 'المجموع',
      'cart.bundle.title': 'قد يناسبك عرض الـ 5 بناطيل',
      'cart.bundle.note': '5 بناطيل بـ {price} جنيه بدل {original} — وفّر {saving} جنيه. العرض منفصل عن إجمالي سلتك.',
      'cart.bundle.cta': 'شاهد العرض',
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
      msgProduct: (n, price, color, size, details) => `أهلاً نجمي ستور، عايز أطلب ${n} بسعر ${price} جنيه.\nاللون: ${color}\nالمقاس: ${size || 'هحدده معاكم'}\nالخامة: ${details}`,
      msgSize: (n) => `أهلاً نجمي ستور، ممكن تساعدوني أختار المقاس المناسب لـ ${n}؟`,
      msgOffer: (price) => `أهلاً نجمي ستور، عايز عرض الـ 5 بناطيل بـ ${price} جنيه.\nالألوان والمقاسات: `,
      msgGeneral: 'أهلاً نجمي ستور، عندي استفسار.', langBtn: 'EN'
    },
    en: {
      skip: 'Skip to products', brand: 'Najmi Store', cur: 'EGP', close: 'Close',
      'nav.home': 'Home', 'nav.products': 'Products', 'nav.offers': 'Offers', 'nav.about': 'About', 'nav.contact': 'Contact', 'nav.profile': 'Profile',
      'nav.delivery': 'Delivery', 'nav.reviews': 'Reviews',
      'hero.title': 'Cotton trousers for', 'hero.lead': 'Pick a colour and order straight on WhatsApp. Fast delivery across Egypt.',
      'cta.order': 'Order on WhatsApp', 'cta.offers': 'See offers', 'products.title': 'Products',
      'products.sub': 'Five colours; each product shows its own colour, available sizes, and price.',
      'products.search': 'Search products', 'products.search.placeholder': 'Type a product or colour', 'products.filters': 'Product filters',
      'products.filter.color': 'Colour', 'products.filter.allColors': 'All colours',
      'products.filter.size': 'Available size', 'products.filter.allSizes': 'All sizes',
      'products.filter.clear': 'Clear filters', 'products.filter.empty': 'No products match your filters.',
      'card.details': 'Details', 'card.order': 'Order', 'offers.title': 'Offers',
      'size.help': 'Sizes may vary by style; ask us before ordering.',
      'size.guide': 'Ask about sizing on WhatsApp',
      'offers.one.title': 'One pair', 'offers.one.note': 'Prices vary by product; check the price of your selected colour.', 'offers.one.cta': 'Pick a colour',
      'offers.five.title': '5 pairs', 'offers.five.note': '5 pairs for {price} EGP. Save {saving} EGP.', 'offers.five.cta': 'Order the offer',
      'about.title': 'About Najmi Store', 'about.sub': 'Quality clothing at fair prices, and we stay with you until the order arrives.',
      'about.p1': '100% authentic products', 'about.p2': 'Money-back guarantee', 'about.p3': 'Fast, safe delivery', 'about.p4': 'Excellent customer service',
      'delivery.title': 'Delivery, exchanges & returns',
      'delivery.sub': 'Choose a governorate to preview a test delivery fee.',
      'delivery.governorate': 'Governorate', 'delivery.choose': 'Choose a governorate',
      'delivery.policy.title': 'Exchanges & returns',
      'delivery.policy.demo': 'Returns are available within 14 days of purchase. Exchanges are available within 30 days of purchase. Exchange for an item at the same price, or pay the difference if the replacement costs more.',
      'delivery.policy.shipping': 'The customer pays delivery for the original order. For an exchange, the customer pays delivery again for the replacement item. For a return, the customer pays return shipping. The original delivery fee is non-refundable.',
      'delivery.policy.hint': 'Periods are counted from the purchase date. Contact us to arrange an exchange or return.',
      'reviews.title': 'Customer reviews', 'reviews.sub': 'Sample content is clearly marked until real reviews are available.',
      'reviews.demo': 'Notice: the reviews below are fictional demo samples and are not real customer feedback.',
      'reviews.one.quote': 'The design looks great, and I am excited to see it in person.',
      'reviews.one.name': 'Demo sample 1 — not a real customer',
      'reviews.two.quote': 'Choosing a colour and size on the store was easy.',
      'reviews.two.name': 'Demo sample 2 — not a real customer',
      'reviews.three.quote': 'This is temporary sample content until genuine reviews are added.',
      'reviews.three.name': 'Demo sample 3 — not a real customer',
      'contact.title': 'Contact us', 'contact.sub': 'WhatsApp is the fastest way. We reply with sizes and delivery.',
      'contact.wa': 'Message us on WhatsApp', 'contact.call': 'Call us', 'footer.rights': 'All rights reserved.',
      'cart.title': 'Shopping cart', 'cart.total': 'Total', 'cart.clear': 'Clear cart', 'cart.add': 'Add to cart',
      'cart.empty': 'Your cart is empty.', 'cart.added': 'Added to your cart.', 'cart.remove': 'Remove',
      'cart.decrease': 'Decrease quantity', 'cart.increase': 'Increase quantity', 'cart.item': 'items', 'cart.color': 'Color', 'cart.size': 'Size',
      'cart.each': 'Unit price', 'cart.subtotal': 'Subtotal',
      'cart.bundle.title': 'The 5-pair bundle may suit you',
      'cart.bundle.note': '5 pairs for {price} EGP instead of {original} — save {saving} EGP. This offer is separate from your cart total.',
      'cart.bundle.cta': 'View the offer',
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
      msgProduct: (n, price, color, size, details) => `Hi Najmi Store, I'd like to order the ${n} (${price} EGP).\nColour: ${color}\nSize: ${size || 'I will confirm with you'}\nFabric: ${details}`,
      msgSize: (n) => `Hi Najmi Store, can you help me choose the right size for the ${n}?`,
      msgOffer: (price) => `Hi Najmi Store, I'd like the 5 trousers for ${price} EGP offer.\nColours and sizes: `,
      msgGeneral: 'Hi Najmi Store, I have a question.', langBtn: 'AR'
    }
  };

  // بيانات المنتجات: عدّل اللون والمقاسات والسعر الحالي والسعر قبل الخصم لكل منتج بشكل مستقل.
  const PRODUCTS = [
    { id: 'white', img: 'assets/img/white.jpg', tint: '#ffffff', color: { ar: 'أبيض', en: 'White' }, sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 225, originalPrice: 225, name: { ar: 'بنطلون أبيض', en: 'White trouser' }, blurb: { ar: 'شبابي عصري بخامة ممتازة ومقاسات متعددة.', en: 'Modern youth cut, excellent fabric, multiple sizes.' } },
    { id: 'black', img: 'assets/img/black.png', tint: '#1c1f26', color: { ar: 'أسود', en: 'Black' }, sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 225, originalPrice: 225, name: { ar: 'بنطلون أسود', en: 'Black trouser' }, blurb: { ar: 'شبابي عصري بخامة ممتازة ومقاسات متعددة.', en: 'Modern youth cut, excellent fabric, multiple sizes.' } },
    { id: 'olive', img: 'assets/img/olive.png', tint: '#6f7342', color: { ar: 'زيتي', en: 'Olive' }, sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 225, originalPrice: 225, name: { ar: 'بنطلون زيتي', en: 'Olive trouser' }, blurb: { ar: 'مريح وأنيق لجميع المناسبات.', en: 'Comfortable and stylish for any occasion.' } },
    { id: 'gray', img: 'assets/img/gray.png', tint: '#8b9199', color: { ar: 'رمادي', en: 'Gray' }, sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 225, originalPrice: 225, name: { ar: 'بنطلون رمادي', en: 'Gray trouser' }, blurb: { ar: 'ستايل عملي وجودة عالية.', en: 'Practical style and high quality.' } },
    { id: 'mint', img: 'assets/img/mint.png', tint: '#8fd5b8', color: { ar: 'أخضر نعناعي', en: 'Mint Green' }, sizes: ['S', 'M', 'L', 'XL', 'XXL'], price: 225, originalPrice: 225, name: { ar: 'بنطلون Mint Green', en: 'Mint Green trouser' }, blurb: { ar: 'خامة قطنية مريحة.', en: 'Comfortable cotton fabric.' } }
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
  // إعدادات الواجهة المحفوظة في جهاز العميل.
  let lang = storage.get('lang') === 'en' ? 'en' : 'ar';
  let theme = storage.get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let current = 0;
  let activeProduct = PRODUCTS[0];
  // نقل عناصر السلة القديمة إلى سعر المنتج الحالي مع حفظ سعر كل قطعة داخل العنصر.
  let cart = readList('najmi.cart', (item) => item && validIds.has(item.productId) && Number.isInteger(item.quantity) && item.quantity > 0)
    .map((item) => {
      const product = PRODUCTS.find((entry) => entry.id === item.productId);
      return {
        productId: item.productId,
        size: typeof item.size === 'string' ? item.size.slice(0, 24) : '',
        quantity: Math.min(item.quantity, 99),
        unitPrice: Number.isFinite(item.unitPrice) ? item.unitPrice : product.price
      };
    });
  let favorites = readList('najmi.favorites', (id) => validIds.has(id));
  let savedForLater = readList('najmi.saved', (id) => validIds.has(id));
  let orders = readList('najmi.orders', (order) => order && Number.isFinite(order.createdAt) && Array.isArray(order.items));
  const t = (key) => I18N[lang][key];
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const productFor = (id) => PRODUCTS.find((product) => product.id === id);
  const productName = (product) => product.name[lang];
  const productColor = (product) => product.color[lang];
  const hasDiscount = (product) => product.originalPrice > product.price;
  const itemPrice = (item) => Number.isFinite(item.unitPrice) ? item.unitPrice : (productFor(item.productId) || { price: 0 }).price;
  const productOrderMessage = (product, size = '') => I18N[lang].msgProduct(productName(product), product.price, productColor(product), size, DETAILS[lang]);
  const sizeOptions = (selected = '', sizes = SIZES) => `<option value="" disabled ${selected ? '' : 'selected'}>${t('size.choose')}</option>${sizes.map((size) => `<option value="${size}" ${selected === size ? 'selected' : ''}>${size}</option>`).join('')}`;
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
    $('#hero-title').textContent = `${t('hero.title')} ${product.price} ${t('cur')}`;
    $('#hero-price').textContent = String(product.price);
    $('#hero-original-price').textContent = String(product.originalPrice);
    $('#hero-original-price').hidden = !hasDiscount(product);
    $('#hero-order').href = waLink(productOrderMessage(product));
    $$('.swatch').forEach((button, index) => {
      const selected = index === current;
      button.setAttribute('aria-checked', String(selected));
      button.setAttribute('aria-label', productName(PRODUCTS[index]));
      button.tabIndex = selected ? 0 : -1;
    });
  }
  // إنشاء خيارات البحث واللون والمقاس حسب بيانات المنتجات الحالية.
  function renderProductFilters() {
    const colorFilter = $('#filter-color');
    const sizeFilter = $('#filter-size');
    const selectedColor = colorFilter.value;
    const selectedSize = sizeFilter.value;
    colorFilter.replaceChildren(new Option(t('products.filter.allColors'), ''));
    PRODUCTS.forEach((product) => colorFilter.add(new Option(productColor(product), product.id)));
    const sizes = [...new Set(PRODUCTS.flatMap((product) => product.sizes))];
    sizeFilter.replaceChildren(new Option(t('products.filter.allSizes'), ''));
    sizes.forEach((size) => sizeFilter.add(new Option(size, size)));
    colorFilter.value = PRODUCTS.some((product) => product.id === selectedColor) ? selectedColor : '';
    sizeFilter.value = sizes.includes(selectedSize) ? selectedSize : '';
    $('#product-search').setAttribute('aria-label', t('products.search'));
    colorFilter.setAttribute('aria-label', t('products.filter.color'));
    sizeFilter.setAttribute('aria-label', t('products.filter.size'));
    $('.product-tools').setAttribute('aria-label', t('products.filters'));
  }
  function applyProductFilters() {
    const query = $('#product-search').value.trim().toLocaleLowerCase(lang === 'ar' ? 'ar' : 'en');
    const color = $('#filter-color').value;
    const size = $('#filter-size').value;
    let visible = 0;
    $$('.card', $('#grid')).forEach((card) => {
      const product = productFor(card.dataset.productId);
      if (!product) return;
      const matchesQuery = `${productName(product)} ${productColor(product)} ${product.blurb[lang]}`.toLocaleLowerCase(lang === 'ar' ? 'ar' : 'en').includes(query);
      const matchesColor = !color || product.id === color;
      const matchesSize = !size || product.sizes.includes(size);
      const matches = matchesQuery && matchesColor && matchesSize;
      card.hidden = !matches;
      if (matches) {
        visible += 1;
        const sizeSelect = $('[data-size]', card);
        if (size && product.sizes.includes(size)) sizeSelect.value = size;
      }
    });
    $('#products-empty').hidden = visible > 0;
  }
  // تحديث قائمة المحافظات وأسعار الشحن التجريبية عند تغيير اللغة.
  function renderShippingRates() {
    const select = $('#shipping-governorate');
    const selected = select.value;
    select.replaceChildren(new Option(t('delivery.choose'), ''));
    DEMO_SHIPPING_RATES.forEach((governorate) => {
      select.add(new Option(governorate[lang], governorate.id));
    });
    select.value = DEMO_SHIPPING_RATES.some((governorate) => governorate.id === selected) ? selected : '';
    select.setAttribute('aria-label', t('delivery.governorate'));
    renderShippingEstimate();
  }
  function renderShippingEstimate() {
    const governorate = DEMO_SHIPPING_RATES.find((item) => item.id === $('#shipping-governorate').value);
    const result = $('#shipping-result');
    if (!governorate) {
      result.textContent = '';
      return;
    }
    result.textContent = `${t('delivery.cost')}: ${governorate.price} ${t('cur')}`;
  }
  // عرض أقل سعر منتج في بطاقة العرض الفردي لأن أسعار المنتجات قابلة للاختلاف.
  function renderOfferPrices() {
    const cheapest = PRODUCTS.reduce((best, product) => product.price < best.price ? product : best, PRODUCTS[0]);
    $('#offer-one-price').textContent = String(cheapest.price);
    $('#offer-one-original-price').textContent = String(cheapest.originalPrice);
    $('#offer-one-original-price').hidden = !hasDiscount(cheapest);
    $('#offer-five-price').textContent = String(BUNDLE_PRICE);
    $('#offer-five-original-price').textContent = String(BUNDLE_ORIGINAL_PRICE);
    const saving = BUNDLE_ORIGINAL_PRICE - BUNDLE_PRICE;
    const bundleNote = (key) => t(key)
      .replace('{price}', String(BUNDLE_PRICE))
      .replace('{original}', String(BUNDLE_ORIGINAL_PRICE))
      .replace('{saving}', String(saving));
    $('#offers-five-note').textContent = bundleNote('offers.five.note');
    $('#cart-bundle-note').textContent = bundleNote('cart.bundle.note');
  }
  function updateSizeHelp(product) {
    $('#dlg-size-help').href = waLink(I18N[lang].msgSize(productName(product)));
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
  // بناء بطاقات المنتجات وربط كل بطاقة بمقاساتها وأسعارها الخاصة.
  function renderGrid() {
    const grid = $('#grid');
    grid.replaceChildren();
    PRODUCTS.forEach((product) => {
      const name = productName(product);
      const card = document.createElement('article');
      card.className = 'card reveal';
      card.dataset.productId = product.id;
      card.style.setProperty('--tint', product.tint);
      card.innerHTML = `
        <div class="card-media">
          <button class="card-art noimg-host" type="button" aria-label="${name}"><img loading="lazy" alt="${name}" width="480" height="480"></button>
          <button class="card-heart" type="button" aria-pressed="false" data-favorite="${product.id}"><span aria-hidden="true">♥</span></button>
          <button class="card-save" type="button" data-save="${product.id}" aria-label="${t('save.later')}">♡</button>
        </div>
        <div class="card-body">
          <h3>${name}</h3><p>${product.blurb[lang]}</p>
          <p class="card-color"><span>${t('select.color')}: </span><strong>${productColor(product)}</strong></p>
          <p class="card-price"><strong>${product.price}</strong> ${t('cur')} <s ${hasDiscount(product) ? '' : 'hidden'}>${product.originalPrice}</s></p>
          <div class="card-size-heading">
            <label class="card-size-label" for="size-${product.id}">${t('select.size')}</label>
            <a class="size-guide-link" target="_blank" rel="noopener" href="${waLink(I18N[lang].msgSize(name))}">${t('size.guide')}</a>
          </div>
          <p class="size-help">${t('size.help')}</p>
          <select class="card-size" id="size-${product.id}" data-size="${product.id}" required>${sizeOptions('', product.sizes)}</select>
          <div class="card-actions">
            <button class="btn btn-primary btn-sm" type="button" data-add="${product.id}">${t('cart.add')}</button>
            <button class="btn btn-ghost btn-sm btn-details" type="button" data-details="${product.id}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>
              <span>${t('card.details')}</span>
            </button>
            <a class="btn btn-ghost btn-sm" data-wa-order="${product.id}" target="_blank" rel="noopener" href="${waLink(productOrderMessage(product))}"><span class="ico ico-wa" aria-hidden="true"></span>${t('card.order')}</a>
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
      const orderLink = $('[data-wa-order]', card);
      const sizeField = $('[data-size]', card);
      // يحدّث رابط واتساب بالمقاس المختار (يدعم الضغط المطوّل/فتح في تبويب جديد).
      const syncOrderLink = () => { orderLink.href = waLink(productOrderMessage(product, sizeField.value)); };
      sizeField.addEventListener('change', syncOrderLink);
      orderLink.addEventListener('click', (event) => {
        if (!sizeField.value) {
          event.preventDefault();
          sizeField.focus();
          announce(t('size.required'));
          return;
        }
        syncOrderLink();
      });
      $('[data-details]', card).addEventListener('click', () => openDialog(product));
      $('.card-art', card).addEventListener('click', () => openDialog(product));
      favoriteButton.addEventListener('click', () => toggleFavorite(product.id));
      $('[data-save]', card).addEventListener('click', () => toggleSaved(product.id));
      grid.appendChild(card);
      observeReveal(card);
    });
    applyProductFilters();
  }
  function openDialog(product) {
    const previousSize = dlg.open ? $('#dlg-size').value : '';
    activeProduct = product;
    const name = productName(product);
    dlg.style.setProperty('--tint', product.tint);
    setImg($('#dlg-img'), product.img, name);
    $('#dlg-name').textContent = name;
    $('#dlg-desc').textContent = `${product.blurb[lang]} ${DETAILS[lang]}`;
    $('#dlg-price').textContent = String(product.price);
    $('#dlg-original-price').textContent = String(product.originalPrice);
    $('#dlg-original-price').hidden = !hasDiscount(product);
    const sizeSelect = $('#dlg-size');
    sizeSelect.innerHTML = sizeOptions(product.sizes.includes(previousSize) ? previousSize : '', product.sizes);
    const colorSelect = $('#dlg-color');
    colorSelect.replaceChildren();
    PRODUCTS.forEach((variant) => {
      const option = document.createElement('option');
      option.value = variant.id;
      option.textContent = productName(variant);
      colorSelect.appendChild(option);
    });
    colorSelect.value = product.id;
    $('#dlg-size').value = product.sizes.includes(previousSize) ? previousSize : '';
    updateSizeHelp(product);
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
    if (!product.sizes.includes(size)) {
      announce(t('size.required'));
      return false;
    }
    const normalizedSize = size;
    const existing = cart.find((item) => item.productId === product.id && item.size === normalizedSize);
    if (existing) existing.quantity = Math.min(99, existing.quantity + 1);
    else cart.push({ productId: product.id, size: normalizedSize, quantity: 1, unitPrice: product.price });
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
  // عرض السلة مع سعر كل منتج المحفوظ وقت إضافته، وليس سعرًا عامًا موحدًا.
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
      variant.textContent = `${t('cart.color')}: ${productColor(product)} · ${t('cart.size')}: ${item.size || '—'}`;
      const price = document.createElement('strong');
      price.className = 'cart-row-price';
      price.textContent = `${t('cart.each')}: ${itemPrice(item)} ${t('cur')} · ${t('cart.subtotal')}: ${itemPrice(item) * item.quantity} ${t('cur')}`;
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
      price.textContent = `${product.price} ${t('cur')}`;
      detail.append(title, price);
      const actions = document.createElement('div');
      actions.className = 'profile-item-actions';
      const sizeSelect = document.createElement('select');
      sizeSelect.className = 'card-size profile-size';
      sizeSelect.required = true;
      sizeSelect.setAttribute('aria-label', `${t('select.size')}: ${productName(product)}`);
      sizeSelect.innerHTML = sizeOptions('', product.sizes);
      const moveButton = makeButton(t('save.move'), 'btn btn-primary btn-sm', () => {
        if (!product.sizes.includes(sizeSelect.value)) {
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
        line.textContent = `${t('cart.color')}: ${product ? productColor(product) : name}${item.size ? ` · ${t('cart.size')}: ${item.size}` : ''} · ${t('cart.each')}: ${itemPrice(item)} ${t('cur')} × ${item.quantity} — ${t('cart.subtotal')}: ${itemPrice(item) * item.quantity} ${t('cur')}`;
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
  // إجمالي السلة يعتمد على السعر المحفوظ لكل منتج وقت إضافته.
  function cartTotal() { return cart.reduce((total, item) => total + itemPrice(item) * item.quantity, 0); }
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
    $('#cart-bundle').hidden = count === 0 || count >= 5;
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
      return `• ${name} | ${t('cart.color')}: ${productColor(product)} | ${t('cart.size')}: ${size} | ${t('cart.each')}: ${itemPrice(item)} ${t('cur')} | ${lang === 'ar' ? 'الكمية' : 'Qty'}: ${item.quantity} | ${t('cart.subtotal')}: ${itemPrice(item) * item.quantity} ${t('cur')}`;
    });
    const heading = lang === 'ar' ? 'أهلاً نجمي ستور، أريد طلب المنتجات التالية:' : 'Hello Najmi Store, I would like to order:';
    const total = lang === 'ar' ? 'الإجمالي' : 'Total';
    return `${heading}\n${lines.join('\n')}\n\n${total}: ${cartTotal()} ${t('cur')}`;
  }
  function checkout() {
    if (!cart.length) { announce(t('checkout.empty')); return; }
    if (cart.some((item) => {
      const product = productFor(item.productId);
      return !product || !product.sizes.includes(item.size);
    })) { announce(t('size.required')); return; }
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
    $$('[data-i18n-placeholder]').forEach((element) => {
      const value = I18N[lang][element.dataset.i18nPlaceholder];
      if (value !== undefined) element.setAttribute('placeholder', value);
    });
    const aria = I18N[lang].aria;
    $('#lang').textContent = I18N[lang].langBtn;
    $('#lang').setAttribute('aria-label', aria.lang);
    $('#theme').setAttribute('aria-label', aria.theme);
    $('#menu').setAttribute('aria-label', aria.menu);
    $('#profile-link').setAttribute('aria-label', lang === 'ar' ? 'الملف الشخصي' : 'Profile');
    $('#dlg-close').setAttribute('aria-label', t('close'));
    $('#swatches').setAttribute('aria-label', aria.swatches);
    $('#nav').setAttribute('aria-label', lang === 'ar' ? 'القائمة الرئيسية' : 'Main navigation');
    $('#dlg-size').innerHTML = sizeOptions($('#dlg-size').value, activeProduct.sizes);
    renderProductFilters();
    renderShippingRates();
    $('#offer-order').href = waLink(I18N[lang].msgOffer(BUNDLE_PRICE));
    $('#contact-wa').href = waLink(I18N[lang].msgGeneral);
    renderHero();
    renderOfferPrices();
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
    $$('#products, #offers, #about, #contact, #delivery, #reviews, .hero').forEach((section) => { section.hidden = show; });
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
  $('#cart-bundle-link').addEventListener('click', () => $('#cart-dialog').close());
  $('#product-search').addEventListener('input', applyProductFilters);
  $('#filter-color').addEventListener('change', applyProductFilters);
  $('#filter-size').addEventListener('change', applyProductFilters);
  $('#filters-clear').addEventListener('click', () => {
    $('#product-search').value = '';
    $('#filter-color').value = '';
    $('#filter-size').value = '';
    applyProductFilters();
  });
  $('#shipping-governorate').addEventListener('change', renderShippingEstimate);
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
    $('#dlg-price').textContent = String(product.price);
    $('#dlg-original-price').textContent = String(product.originalPrice);
    $('#dlg-original-price').hidden = !hasDiscount(product);
    const previousSize = $('#dlg-size').value;
    $('#dlg-size').innerHTML = sizeOptions(product.sizes.includes(previousSize) ? previousSize : '', product.sizes);
    updateSizeHelp(product);
    syncFavoriteButton($('#dlg-favorite'), product.id);
    syncSavedButton($('#dlg-save'), product.id);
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
    const elements = $$('.hero-copy, .stage, .block, .offer, .contact-row, .points li, .delivery-card, .review-card');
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
