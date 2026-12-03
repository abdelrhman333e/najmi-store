(() => {
  'use strict';

  // رقم واتساب المتجر.
  const WA_NUMBER = '201027339331';
  // ---------- عرض المنتجات ----------
  const OFFER_QUANTITY = 3;
  const OFFER_DISCOUNT = 50;
  // ---------- المخزون ورقم الطلب والشحن ----------
  const LOW_STOCK_LIMIT = 3;        // لو المتبقي ≤ الرقم ده بتظهر شارة "آخر قطع"
  const ORDER_PREFIX = 'NJ';        // بداية رقم الطلب المرجعي (مثال: NJ-261202-K7QX)
  const FREE_SHIPPING_FROM = 0;     // شحن مجاني لو إجمالي الطلب ≥ الرقم ده (0 = معطّل)
  // ---------- الأقسام ----------
  // المفتاح بيتكتب في category داخل كل منتج. أضف قسم جديد (جاكيتات، إكسسوارات...) من هنا.
  const CATEGORIES = {
    trousers: { ar: 'بناطيل', en: 'Trousers' },
    jackets: { ar: 'جاكيتات', en: 'Jackets' },
    accessories: { ar: 'إكسسوارات', en: 'Accessories' }
  };
  // ---------- أكواد الخصم ----------
  // type: 'percent' (نسبة %) أو 'fixed' (مبلغ ثابت بالجنيه). minOrder (اختياري) = حد أدنى للطلب.
  // الكود لازم يتكتب هنا بحروف كبيرة. ملحوظة: الأكواد بتتشيك في المتصفح فأي حد يقدر يشوفها؛
  // مناسبة للحملات البسيطة، لكن الكود السري الحقيقي محتاج تحقق من سيرفر.
  const DISCOUNT_CODES = {
    WELCOME10: { type: 'percent', value: 10 },
    SAVE50: { type: 'fixed', value: 50, minOrder: 300 }
  };
  // مقاسات افتراضية فقط، المقاسات الفعلية بتتحدد لكل منتج من خلال sizes في PRODUCTS.
  const SIZES = ['M', 'L', 'XL', 'XXL'];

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
  // المحافظات اللي التوصيل متاح فيها حاليًا. أي محافظة تانية بتظهر لها رسالة "غير متوفر وسيتم توفيره قريبًا"
  // ومينفعش يتبعت طلب ليها. لما التوصيل يتوفر في محافظة جديدة ضيف الـ id بتاعها هنا (من القايمة اللي فوق).
  const DELIVERY_AVAILABLE = ['cairo', 'giza'];
  const ACCENT_COLORS = {
    blue: { light: '#1f4bff', dark: '#5b83ff' },
    purple: { light: '#6941c6', dark: '#9a75ff' },
    green: { light: '#087f5b', dark: '#37c99a' },
    orange: { light: '#bd4b0d', dark: '#ff845c' },
    pink: { light: '#bd245a', dark: '#ff69a3' }
  };
  const FONT_OPTIONS = ['default', 'cairo', 'noto', 'tajawal', 'dubai'];
  const isDeliverable = (governorate) => Boolean(governorate) && DELIVERY_AVAILABLE.includes(governorate.id);
  const I18N = {
    ar: {
      skip: 'تخطي إلى المنتجات', brand: 'نجمي ستور', cur: 'جنيه', close: 'إغلاق',
      'appearance.title': 'المظهر', 'appearance.theme': 'السمة',
      'appearance.light': 'فاتح', 'appearance.dark': 'داكن',
      'appearance.primary': 'اللون الأساسي', 'appearance.font': 'الخط',
      'appearance.font.default': 'الافتراضي',
      'appearance.color.blue': 'أزرق', 'appearance.color.purple': 'بنفسجي',
      'appearance.color.green': 'أخضر', 'appearance.color.orange': 'برتقالي',
      'appearance.color.pink': 'وردي',
      'demo.notice': 'تنبيه: الموقع ده تجريبي للعرض فقط. المنتجات والأسعار وبيانات التوصيل غير حقيقية. من فضلك ما تبعتش طلب شراء.',
      'stage.previous': 'المنتج السابق', 'stage.next': 'المنتج التالي', 'stage.zoom': 'تكبير صورة المنتج',
      'zoom.title': 'صورة المنتج', 'zoom.close': 'إغلاق الصورة', 'zoom.previous': 'الصورة السابقة', 'zoom.next': 'الصورة التالية',
      'zoom.increase': 'تكبير الصورة', 'zoom.decrease': 'تصغير الصورة', 'zoom.reset': 'إعادة', 'zoom.help': 'استخدم + و− للتكبير، واسحب الصورة لتحريكها.', 'zoom.tap': 'اضغط على الصورة للتكبير',
      'gallery.count': 'الصورة {current} من {total}',
      'promo.banner': 'اشتري {qty} منتجات من أي قسم ووفر {discount} جنيه', 'promo.cta': 'اكتشف العرض',
      'promo.discount': 'خصم {percent}٪',
      'product.specs': 'معلومات المنتج', 'related.title': 'منتجات قد تعجبك',
      'nav.home': 'الرئيسية', 'nav.products': 'المنتجات', 'nav.offers': 'العروض', 'nav.about': 'عني', 'nav.contact': 'التواصل', 'nav.profile': 'حسابي',
      'nav.delivery': 'التوصيل', 'nav.reviews': 'آراء',
      'hero.title': 'ملابس وإكسسوارات في مصر', 'hero.lead': 'استكشف منتجات نجمي ستور وعروضه التجريبية.',
      'cta.order': 'اطلب على واتساب', 'cta.offers': 'شاهد العروض', 'products.title': 'منتجاتنا',
      'products.sub': 'تفاصيل اللون والمقاس والسعر موضحة في كل منتج.',
      'products.search': 'ابحث عن منتج', 'products.search.placeholder': 'اكتب اسم اللون أو المنتج', 'products.filters': 'فلاتر المنتجات',
      'products.filter.color': 'اللون', 'products.filter.allColors': 'كل الألوان',
      'products.filter.size': 'المقاس المتاح', 'products.filter.allSizes': 'كل المقاسات',
      'products.filter.clear': 'مسح الفلاتر', 'products.filter.empty': 'لا توجد منتجات مطابقة لاختياراتك.',
      'card.details': 'التفاصيل', 'card.order': 'اطلب', 'offers.title': 'العروض',
      'offers.one.title': 'قطعة واحدة', 'offers.one.note': 'السعر بيختلف حسب المنتج؛ راجع سعر المنتج اللي تختاره.', 'offers.one.cta': 'اختر منتجك',
      'offers.three.title': 'اشتري 3 قطع ووفر 50 جنيه',
      'offers.three.note': 'خصم 50 جنيه على كل 3 منتجات من أي قسم، ويتكرر الخصم مع كل 3 قطع إضافية. يُحسب تلقائيًا في السلة.',
      'offers.three.cta': 'اختر منتجاتك',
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
      'visitor.label': 'زيارة الموقع', 'visitor.loading': 'جارٍ التحميل...', 'visitor.error': 'غير متاح',
      'cart.title': 'السلة', 'cart.total': 'الإجمالي', 'cart.clear': 'إفراغ السلة', 'cart.add': 'أضف للسلة',
      'cart.empty': 'سلتك فارغة الآن.', 'cart.added': 'تمت الإضافة إلى السلة.', 'cart.remove': 'إزالة',
      'cart.decrease': 'تقليل الكمية', 'cart.increase': 'زيادة الكمية', 'cart.item': 'قطعة', 'cart.color': 'اللون', 'cart.size': 'المقاس',
      'cart.each': 'سعر القطعة', 'cart.subtotal': 'المجموع',
      'cart.offer.title': 'خصم على كل 3 منتجات',
      'cart.offer.note': 'أضف {n} قطعة أخرى لتحصل على خصم {discount} جنيه على كل 3 منتجات.',
      'cart.offer.cta': 'شاهد العرض',
      checkout: 'اطلب عبر واتساب', 'checkout.empty': 'أضف منتجات إلى السلة أولاً.', 'checkout.sent': 'تم فتح واتساب لإرسال طلبك.',
      'profile.eyebrow': 'مساحتك الخاصة', 'profile.title': 'ملفي الشخصي', 'profile.note': 'بياناتك محفوظة على هذا الجهاز فقط.',
      'profile.back': 'العودة للتسوق', 'profile.favorites': 'المفضلة', 'profile.saved': 'محفوظة لوقت لاحق', 'profile.orders': 'الطلبات السابقة',
      clear: 'مسح الكل', 'favorite.add': 'أضف للمفضلة', 'favorite.remove': 'إزالة من المفضلة',
      'favorite.empty': 'لم تحفظ منتجات في المفضلة بعد.', 'favorite.saved': 'أضيف إلى المفضلة.', 'favorite.removed': 'تمت الإزالة من المفضلة.',
      'save.later': 'احفظ لوقت لاحق', 'save.remove': 'إزالة من المحفوظات', 'save.empty': 'لا توجد منتجات محفوظة لوقت لاحق.',
      'save.added': 'تم الحفظ لوقت لاحق.', 'save.removed': 'تمت الإزالة من المحفوظات.', 'save.move': 'أضف إلى السلة',
      'profile.orders.empty': 'لا توجد طلبات سابقة بعد.', 'profile.empty': 'لا توجد عناصر هنا بعد.', 'order.date': 'التاريخ', 'order.remove': 'إزالة هذا الطلب',
      'select.color': 'اللون', 'select.size': 'المقاس', 'size.choose': 'اختر المقاس', 'aria.cart': 'فتح سلة التسوق', 'size.required': 'اختر المقاس أولاً.',
      aria: { swatches: 'اختر اللون', lang: 'Switch to English', appearance: 'تخصيص المظهر', menu: 'القائمة' },
      'products.filter.category': 'القسم', 'products.filter.allCategories': 'كل الأقسام',
      'delivery.cost': 'تكلفة التوصيل',
      'delivery.unavailable': 'التوصيل غير متوفر في هذه المحافظة حاليًا، وسيتم توفيره قريبًا.', 'sum.unavailable': 'غير متوفر حاليًا',
      'qty.label': 'الكمية', 'stock.low': 'آخر قطع', 'stock.out': 'نفد', 'stock.limit': 'الكمية المتاحة من هذا المنتج محدودة.',
      'share': 'مشاركة', 'share.copied': 'تم نسخ رابط المنتج.',
      'cust.title': 'بيانات التوصيل', 'cust.name': 'الاسم', 'cust.phone': 'رقم الموبايل', 'cust.governorate': 'المحافظة', 'cust.address': 'العنوان بالتفصيل',
      'cust.required': 'من فضلك أكمل بيانات التوصيل (الاسم، الموبايل، المحافظة، العنوان).', 'cust.phone.invalid': 'رقم الموبايل غير صحيح.',
      'promo.label': 'كود الخصم', 'promo.apply': 'تطبيق', 'promo.applied': 'تم تطبيق الكود.', 'promo.invalid': 'الكود غير صحيح.',
      'promo.min': 'الكود بيشتغل لما يوصل الطلب {min} جنيه.', 'promo.removed': 'تم إلغاء الكود.',
      'sum.subtotal': 'مجموع المنتجات', 'sum.offer': 'خصم عرض الـ3 منتجات', 'sum.code': 'خصم الكود', 'sum.shipping': 'الشحن', 'sum.free': 'مجاني', 'sum.chooseGov': 'اختر المحافظة',
      'order.ref': 'رقم الطلب',
      msgGeneral: 'أهلاً نجمي ستور، عندي استفسار.', langBtn: 'EN'
    },
    en: {
      skip: 'Skip to products', brand: 'Najmi Store', cur: 'EGP', close: 'Close',
      'appearance.title': 'Appearance', 'appearance.theme': 'Theme',
      'appearance.light': 'Light', 'appearance.dark': 'Dark',
      'appearance.primary': 'Primary color', 'appearance.font': 'Font',
      'appearance.font.default': 'Default',
      'appearance.color.blue': 'Blue', 'appearance.color.purple': 'Purple',
      'appearance.color.green': 'Green', 'appearance.color.orange': 'Orange',
      'appearance.color.pink': 'Pink',
      'demo.notice': 'Demo notice: This site is for display only. Products, prices, and delivery details are fictional. Please do not place an order.',
      'stage.previous': 'Previous product', 'stage.next': 'Next product', 'stage.zoom': 'Zoom product image',
      'zoom.title': 'Product image', 'zoom.close': 'Close image', 'zoom.previous': 'Previous image', 'zoom.next': 'Next image',
      'zoom.increase': 'Zoom in', 'zoom.decrease': 'Zoom out', 'zoom.reset': 'Reset', 'zoom.help': 'Use + and − to zoom, then drag the image to pan.', 'zoom.tap': 'Tap image to zoom',
      'gallery.count': 'Image {current} of {total}',
      'promo.banner': 'Buy {qty} items from any category and save {discount} EGP', 'promo.cta': 'Explore offer',
      'promo.discount': '{percent}% off',
      'product.specs': 'Product information', 'related.title': 'You may also like',
      'nav.home': 'Home', 'nav.products': 'Products', 'nav.offers': 'Offers', 'nav.about': 'About', 'nav.contact': 'Contact', 'nav.profile': 'Profile',
      'nav.delivery': 'Delivery', 'nav.reviews': 'Reviews',
      'hero.title': 'Clothing and accessories in Egypt', 'hero.lead': 'Explore Najmi Store products and demo offers.',
      'cta.order': 'Order on WhatsApp', 'cta.offers': 'See offers', 'products.title': 'Products',
      'products.sub': 'Each product shows its own colour, available sizes, and price.',
      'products.search': 'Search products', 'products.search.placeholder': 'Type a product or colour', 'products.filters': 'Product filters',
      'products.filter.color': 'Colour', 'products.filter.allColors': 'All colours',
      'products.filter.size': 'Available size', 'products.filter.allSizes': 'All sizes',
      'products.filter.clear': 'Clear filters', 'products.filter.empty': 'No products match your filters.',
      'card.details': 'Details', 'card.order': 'Order', 'offers.title': 'Offers',
      'offers.one.title': 'Single item', 'offers.one.note': 'Prices vary by product; check the price of the item you choose.', 'offers.one.cta': 'Pick a product',
      'offers.three.title': 'Buy 3 items and save 50 EGP',
      'offers.three.note': 'Save 50 EGP for every 3 products from any category. The discount repeats for every additional 3 items and is applied automatically in the cart.',
      'offers.three.cta': 'Choose your products',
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
      'visitor.label': 'Site visits', 'visitor.loading': 'Loading...', 'visitor.error': 'Unavailable',
      'cart.title': 'Shopping cart', 'cart.total': 'Total', 'cart.clear': 'Clear cart', 'cart.add': 'Add to cart',
      'cart.empty': 'Your cart is empty.', 'cart.added': 'Added to your cart.', 'cart.remove': 'Remove',
      'cart.decrease': 'Decrease quantity', 'cart.increase': 'Increase quantity', 'cart.item': 'items', 'cart.color': 'Color', 'cart.size': 'Size',
      'cart.each': 'Unit price', 'cart.subtotal': 'Subtotal',
      'cart.offer.title': 'Save on every 3 items',
      'cart.offer.note': 'Add {n} more item(s) to get {discount} EGP off for every 3 products.',
      'cart.offer.cta': 'View the offer',
      checkout: 'Order via WhatsApp', 'checkout.empty': 'Add products to your cart first.', 'checkout.sent': 'WhatsApp opened to send your order.',
      'profile.eyebrow': 'Your space', 'profile.title': 'My profile', 'profile.note': 'Your information is saved on this device only.',
      'profile.back': 'Back to shopping', 'profile.favorites': 'Favorites', 'profile.saved': 'Saved for later', 'profile.orders': 'Previous orders',
      clear: 'Clear all', 'favorite.add': 'Add to favorites', 'favorite.remove': 'Remove from favorites',
      'favorite.empty': 'You have not saved any favorites yet.', 'favorite.saved': 'Added to favorites.', 'favorite.removed': 'Removed from favorites.',
      'save.later': 'Save for later', 'save.remove': 'Remove saved item', 'save.empty': 'Nothing saved for later.',
      'save.added': 'Saved for later.', 'save.removed': 'Removed from saved items.', 'save.move': 'Move to cart',
      'profile.orders.empty': 'No previous orders yet.', 'profile.empty': 'Nothing here yet.', 'order.date': 'Date', 'order.remove': 'Remove this order',
      'select.color': 'Color', 'select.size': 'Size', 'size.choose': 'Choose a size', 'aria.cart': 'Open shopping cart', 'size.required': 'Choose a size first.',
      aria: { swatches: 'Choose a colour', lang: 'Switch to Arabic', appearance: 'Customize appearance', menu: 'Menu' },
      'products.filter.category': 'Category', 'products.filter.allCategories': 'All categories',
      'delivery.cost': 'Delivery cost',
      'delivery.unavailable': 'Delivery is not available in this governorate yet. It will be available soon.', 'sum.unavailable': 'Not available yet',
      'qty.label': 'Quantity', 'stock.low': 'Last few left', 'stock.out': 'Sold out', 'stock.limit': 'Only a limited quantity of this item is available.',
      'share': 'Share', 'share.copied': 'Product link copied.',
      'cust.title': 'Delivery details', 'cust.name': 'Name', 'cust.phone': 'Mobile number', 'cust.governorate': 'Governorate', 'cust.address': 'Full address',
      'cust.required': 'Please complete your delivery details (name, mobile, governorate, address).', 'cust.phone.invalid': 'The mobile number looks invalid.',
      'promo.label': 'Discount code', 'promo.apply': 'Apply', 'promo.applied': 'Code applied.', 'promo.invalid': 'This code is not valid.',
      'promo.min': 'This code works for orders of {min} EGP or more.', 'promo.removed': 'Code removed.',
      'sum.subtotal': 'Items total', 'sum.offer': '3-item offer discount', 'sum.code': 'Code discount', 'sum.shipping': 'Shipping', 'sum.free': 'Free', 'sum.chooseGov': 'Choose a governorate',
      'order.ref': 'Order no.',
      msgGeneral: 'Hi Najmi Store, I have a question.', langBtn: 'AR'
    }
  };

  // ============================================================
  // كيف تضيف أو تعدّل منتج؟
  // ------------------------------------------------------------
  // • انسخ أي كتلة { ... } من القايمة تحت والصقها بعدها (ولا تنسى الفاصلة ,) وغيّر القيم.
  // • كل منتج مستقل تمامًا: مقاساته وسعره ومخزونه وصورته.
  // • المنتجات الموجودة تجريبية (صور وهمية في assets/img/product-01.webp ... product-06.webp).
  //   لتبديل صورة: حط صورتك في نفس الفولدر بنفس اسم الملف (أو غيّر مسار img).
  //
  // الحقول:
  //   id            معرّف فريد بالإنجليزي بدون مسافات. لا تغيّره بعد النشر (السلة والمفضلة معتمدة عليه).
  //   category      القسم: لازم يكون مفتاح موجود في CATEGORIES فوق (trousers / jackets / accessories ...).
  //   group         (اختياري) المنتجات اللي ليها نفس group بتظهر كخيارات (ألوان) جوه نافذة التفاصيل.
  //                 لو مش موجود المنتج بيبقى لوحده.
  //   img           مسار الصورة.
  //   images        (اختياري) صور إضافية للمعرض والتكبير. img هي الصورة الأولى تلقائيًا.
  //                 مثال: images: ['assets/img/trouser-back.jpg', 'assets/img/trouser-detail.jpg']
  //   tint          لون الخلفية المميز للمنتج.
  //   color         (اختياري) اسم اللون { ar, en }. احذفه لو مش مهم.
  //   sizes         المقاسات المتاحة لهذا المنتج فقط. مثال: ['M', 'L', 'XL', 'XXL']
  //                   [] = منتج بدون مقاسات (إكسسوارات): الموقع مش هيطلب مقاس ولا يكتبه في الرسالة.
  //   price / originalPrice   السعر الحالي / السعر قبل الخصم (نفس الرقم = بدون خصم).
  //   stock         (اختياري) المخزون. بدونه = غير محدود.
  //                   بمقاسات:     stock: { M: 2, L: 0 }   (مقاس غير مذكور = غير محدود، 0 = نفد)
  //                   بدون مقاسات: stock: 5
  //                 لما يوصل ≤ LOW_STOCK_LIMIT بتظهر شارة "آخر قطع"، ولما يبقى 0 بتظهر "نفد".
  //   name / blurb  الاسم / وصف قصير (عربي وإنجليزي).
  //   details       (اختياري) الخامة/التفاصيل. لو مش موجود بيستخدم DETAILS العام تحت.
  // ============================================================
  const PRODUCTS = [
    {
      id: 'trouser-black',                      // منتج تجريبي
      category: 'trousers',
      group: 'trouser',
      img: 'assets/img/product-01.webp',
      images: ['assets/img/black.webp'],
      tint: '#2b2f36',
      color: { ar: 'أسود', en: 'Black' },
      sizes: ['M', 'L', 'XL', 'XXL'],
      price: 225,
      originalPrice: 225,
      name: { ar: 'بنطلون أسود', en: 'Black trouser' },
      blurb: { ar: 'شبابي عصري بخامة ممتازة ومقاسات متعددة.', en: 'Modern youth cut, excellent fabric, multiple sizes.' }
    },
    {
      id: 'trouser-olive',                      // منتج تجريبي (فيه مخزون قليل لتجربة الشارة)
      category: 'trousers',
      group: 'trouser',
      img: 'assets/img/product-02.webp',
      images: ['assets/img/olive.webp'],
      tint: '#6f7342',
      color: { ar: 'زيتي', en: 'Olive' },
      sizes: ['M', 'L', 'XL', 'XXL'],
      stock: { L: 2, XL: 8 },
      price: 225,
      originalPrice: 225,
      name: { ar: 'بنطلون زيتي', en: 'Olive trouser' },
      blurb: { ar: 'مريح وأنيق لجميع المناسبات.', en: 'Comfortable and stylish for any occasion.' }
    },
    {
      id: 'jacket-black',                       // منتج تجريبي (فيه خصم)
      category: 'jackets',
      group: 'jacket',
      img: 'assets/img/product-03.webp',
      tint: '#1c1f26',
      color: { ar: 'أسود', en: 'Black' },
      sizes: ['M', 'L', 'XL', 'XXL'],
      price: 600,
      originalPrice: 750,
      name: { ar: 'جاكيت أسود', en: 'Black jacket' },
      blurb: { ar: 'جاكيت عملي بقصة مريحة.', en: 'Practical jacket with a comfortable cut.' },
      details: { ar: 'خامة سميكة وبطانة داخلية.', en: 'Thick fabric with an inner lining.' }
    },
    {
      id: 'jacket-navy',                        // منتج تجريبي (مقاس M نفد)
      category: 'jackets',
      group: 'jacket',
      img: 'assets/img/product-04.webp',
      tint: '#2d3f66',
      color: { ar: 'كحلي', en: 'Navy' },
      sizes: ['M', 'L', 'XL', 'XXL'],
      stock: { M: 0, L: 3 },
      price: 600,
      originalPrice: 750,
      name: { ar: 'جاكيت كحلي', en: 'Navy jacket' },
      blurb: { ar: 'جاكيت أنيق للخروجات اليومية.', en: 'Smart jacket for everyday outings.' },
      details: { ar: 'خامة سميكة وبطانة داخلية.', en: 'Thick fabric with an inner lining.' }
    },
    {
      id: 'cap-beige',                          // منتج تجريبي بدون مقاس (إكسسوار)
      category: 'accessories',
      img: 'assets/img/product-05.webp',
      tint: '#c9b8a0',
      color: { ar: 'بيج', en: 'Beige' },
      sizes: [],
      stock: 2,
      price: 120,
      originalPrice: 120,
      name: { ar: 'كاب بيج', en: 'Beige cap' },
      blurb: { ar: 'كاب خفيف بمقاس واحد يناسب الجميع.', en: 'Light one-size cap that fits everyone.' },
      details: { ar: 'قطن مع حزام خلفي قابل للتعديل.', en: 'Cotton with an adjustable back strap.' }
    },
    {
      id: 'wallet-brown',                       // منتج تجريبي بدون مقاس (إكسسوار)
      category: 'accessories',
      img: 'assets/img/product-06.webp',
      tint: '#7a5a3c',
      color: { ar: 'بني', en: 'Brown' },
      sizes: [],
      price: 90,
      originalPrice: 110,
      name: { ar: 'محفظة بني', en: 'Brown wallet' },
      blurb: { ar: 'محفظة صغيرة عملية.', en: 'Small, practical wallet.' },
      details: { ar: 'خامة صناعية بخياطة مقوّاة.', en: 'Synthetic material with reinforced stitching.' }
    }
    // مثال جاهز لمنتج جديد (شيل // من أوله وعدّل القيم):
    // {
    //   id: 'jacket-green',
    //   category: 'jackets',
    //   group: 'jacket',
    //   img: 'assets/img/jacket-green.jpg',
    //   tint: '#3f5b45',
    //   color: { ar: 'أخضر', en: 'Green' },
    //   sizes: ['M', 'L', 'XL', 'XXL'],
    //   stock: { M: 4, L: 10, XL: 0 },
    //   price: 650,
    //   originalPrice: 800,
    //   name: { ar: 'جاكيت أخضر', en: 'Green jacket' },
    //   blurb: { ar: 'جاكيت شتوي دافئ.', en: 'Warm winter jacket.' },
    //   details: { ar: 'بطانة فرو.', en: 'Fleece lining.' }
    // }
  ];
  // النص العام للخامة/التفاصيل. يُستخدم لأي منتج مفيهوش details خاص بيه.
  const DETAILS = { ar: 'شروال سمر ميلتون، قطن 100%.', en: 'Summer Milton fabric, 100% cotton.' };
  // يرجّع تفاصيل المنتج الخاصة لو موجودة، وإلا النص العام.
  const productDetails = (product) => (product.details || DETAILS)[lang];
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
  const savedTheme = storage.get('theme');
  let theme = savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme
    : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const savedAccent = storage.get('accent');
  let accent = Object.prototype.hasOwnProperty.call(ACCENT_COLORS, savedAccent) ? savedAccent : 'blue';
  const savedFont = storage.get('font');
  let font = FONT_OPTIONS.includes(savedFont) ? savedFont : 'default';
  let visitorCountValue = null;
  let visitorCountFailed = false;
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
  // كود الخصم المطبّق وبيانات العميل (محفوظين على جهازه فقط).
  const findCode = (code) => (Object.prototype.hasOwnProperty.call(DISCOUNT_CODES, code) ? DISCOUNT_CODES[code] : null);
  let promoCode = (storage.get('najmi.promo') || '').toUpperCase();
  if (!findCode(promoCode)) promoCode = '';
  let promoError = false;
  const customer = { name: '', phone: '', governorate: '', address: '' };
  try {
    const savedCustomer = JSON.parse(storage.get('najmi.customer') || '{}');
    Object.keys(customer).forEach((key) => { if (savedCustomer && typeof savedCustomer[key] === 'string') customer[key] = savedCustomer[key].slice(0, 300); });
  } catch (error) { console.warn('Could not read saved customer details.', error); }
  const t = (key) => I18N[lang][key];
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  function renderVisitorCount() {
    const counter = $('#visitor-count');
    if (!counter) return;
    counter.textContent = Number.isSafeInteger(visitorCountValue)
      ? visitorCountValue.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')
      : t(visitorCountFailed ? 'visitor.error' : 'visitor.loading');
  }
  async function loadVisitorCount() {
    let countedThisSession = false;
    try {
      countedThisSession = sessionStorage.getItem('najmi.visitor-counted') === '1';
    } catch (error) {
      console.warn('Could not read the visitor counter session state.', error);
    }

    try {
      const response = await fetch('/api/visitor-count', {
        method: countedThisSession ? 'GET' : 'POST',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
        credentials: 'same-origin'
      });
      if (!response.ok) throw new Error(`Visitor counter returned HTTP ${response.status}.`);
      const result = await response.json();
      if (!result || !Number.isSafeInteger(result.total) || result.total < 0) {
        throw new TypeError('Visitor counter returned an invalid total.');
      }

      visitorCountValue = result.total;
      visitorCountFailed = false;
      renderVisitorCount();
      if (!countedThisSession) {
        try {
          sessionStorage.setItem('najmi.visitor-counted', '1');
        } catch (error) {
          console.warn('Could not save the visitor counter session state.', error);
        }
      }
    } catch (error) {
      visitorCountFailed = true;
      renderVisitorCount();
      console.error('Could not load the visitor counter.', error);
    }
  }
  const productFor = (id) => PRODUCTS.find((product) => product.id === id);
  const productName = (product) => product.name[lang];
  const productColor = (product) => (product.color ? product.color[lang] : '');
  const hasSizes = (product) => Array.isArray(product.sizes) && product.sizes.length > 0;
  const productImages = (product) => {
    const additionalImages = Array.isArray(product.images)
      ? product.images.filter((image) => typeof image === 'string' && image.trim())
      : [];
    return [product.img, ...additionalImages.filter((image) => image !== product.img)];
  };
  const groupOf = (product) => product.group || product.id;
  const categoryName = (product) => (CATEGORIES[product.category] ? CATEGORIES[product.category][lang] : '');
  const toLatinDigits = (text) => String(text).replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632));
  // المخزون: بدون stock = غير محدود. رقم = لمنتج بدون مقاسات. كائن = لكل مقاس.
  const stockOf = (product, size = '') => {
    const stock = product.stock;
    if (stock === undefined || stock === null) return Infinity;
    if (typeof stock === 'number') return stock;
    const value = stock[size];
    return Number.isFinite(value) ? value : Infinity;
  };
  const stockKeys = (product) => (hasSizes(product) ? product.sizes : ['']);
  const isSoldOut = (product) => stockKeys(product).every((size) => stockOf(product, size) <= 0);
  const isLowStock = (product) => !isSoldOut(product) && stockKeys(product).some((size) => {
    const left = stockOf(product, size);
    return left > 0 && left <= LOW_STOCK_LIMIT;
  });
  const hasDiscount = (product) => product.originalPrice > product.price;
  const itemPrice = (item) => Number.isFinite(item.unitPrice) ? item.unitPrice : (productFor(item.productId) || { price: 0 }).price;
  // رسالة طلب منتج واحد (من كارت المنتج أو الصفحة الرئيسية). الأسطر بتتبني من بيانات المنتج نفسه:
  // اللون والمقاس بيظهروا فقط لو المنتج ليه لون/مقاسات.
  function productOrderMessage(product, size = '', quantity = 1, ref = '') {
    const ar = lang === 'ar';
    const lines = [ar ? `أهلاً نجمي ستور، عايز أطلب ${productName(product)}.` : `Hi Najmi Store, I'd like to order the ${productName(product)}.`];
    if (ref) lines.push(`${t('order.ref')}: ${ref}`);
    if (productColor(product)) lines.push(`${t('cart.color')}: ${productColor(product)}`);
    if (hasSizes(product)) lines.push(`${t('cart.size')}: ${size || (ar ? 'هحدده معاكم' : 'I will confirm with you')}`);
    lines.push(`${t('qty.label')}: ${quantity}`);
    lines.push(`${t('cart.each')}: ${product.price} ${t('cur')}`);
    lines.push(`${ar ? 'الإجمالي' : 'Total'}: ${product.price * quantity} ${t('cur')}`);
    lines.push(`${ar ? 'التفاصيل' : 'Details'}: ${productDetails(product)}`);
    return lines.join('\n');
  }
  // خيارات المقاس: لو اتمرر product بتعطّل المقاسات اللي نفدت.
  const sizeOptions = (selected = '', product) => {
    const sizes = product ? product.sizes : SIZES;
    const options = sizes.map((size) => {
      const out = product && stockOf(product, size) <= 0;
      return `<option value="${size}" ${selected === size ? 'selected' : ''} ${out ? 'disabled' : ''}>${size}${out ? ` — ${t('stock.out')}` : ''}</option>`;
    }).join('');
    return `<option value="" disabled ${selected ? '' : 'selected'}>${t('size.choose')}</option>${options}`;
  };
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
  // رسالة تظهر للعميل حتى لو نافذة (سلة/تفاصيل) مفتوحة فوق الصفحة.
  const notify = (message) => {
    announce(message);
    if (dlg.open) dlgNotice(message);
    if ($('#cart-dialog').open) showCartError(message);
  };
  function dlgNotice(message) {
    const note = $('#dlg-stock');
    note.textContent = message;
    note.classList.add('is-error');
    note.hidden = false;
  }
  function showCartError(message) {
    const box = $('#cart-error');
    box.textContent = message;
    box.hidden = false;
  }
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
  let activeImageIndex = 0;
  function imageCountText(index, total) {
    return t('gallery.count')
      .replace('{current}', String(index + 1))
      .replace('{total}', String(total));
  }
  function renderDialogImage(product = activeProduct) {
    const images = productImages(product);
    activeImageIndex = (activeImageIndex + images.length) % images.length;
    setImg($('#dlg-img'), images[activeImageIndex], productName(product));
    $('#dlg-photo-prev').hidden = images.length < 2;
    $('#dlg-photo-next').hidden = images.length < 2;
    $('#dlg-photo-count').textContent = images.length > 1 ? imageCountText(activeImageIndex, images.length) : '';
  }
  function moveDialogImage(step) {
    const images = productImages(activeProduct);
    if (images.length < 2) return;
    activeImageIndex = (activeImageIndex + step + images.length) % images.length;
    renderDialogImage();
  }
  function renderHero() {
    const product = PRODUCTS[current];
    const name = productName(product);
    $('#stage').style.setProperty('--tint', product.tint);
    setImg($('#stage-img'), productImages(product)[0], name);
    $('#stage-name').textContent = name;
    $('#stage-zoom').setAttribute('aria-label', `${t('stage.zoom')}: ${name}`);
    $('#hero-title').textContent = t('hero.title');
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
  function moveFeaturedProduct(step, focusSwatch = false) {
    current = (current + step + PRODUCTS.length) % PRODUCTS.length;
    renderHero();
    if (focusSwatch) $$('.swatch')[current].focus();
  }
  let zoomProduct = PRODUCTS[0];
  let zoomIndex = 0;
  let zoomScale = 1;
  let zoomOffsetX = 0;
  let zoomOffsetY = 0;
  let zoomDrag = null;
  const MIN_ZOOM = 0.25;
  const MAX_ZOOM = 4;
  const imageZoomDialog = $('#image-zoom-dialog');
  function clampZoomPan() {
    const image = $('#zoom-img');
    const container = $('.image-zoom-content');
    const styles = getComputedStyle(container);
    const availableWidth = container.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
    const availableHeight = container.clientHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom);
    const maxX = Math.max(0, (image.offsetWidth * zoomScale - availableWidth) / 2);
    const maxY = Math.max(0, (image.offsetHeight * zoomScale - availableHeight) / 2);
    zoomOffsetX = Math.max(-maxX, Math.min(maxX, zoomOffsetX));
    zoomOffsetY = Math.max(-maxY, Math.min(maxY, zoomOffsetY));
  }
  function updateZoomControls() {
    const image = $('#zoom-img');
    clampZoomPan();
    image.style.transform = `translate3d(${zoomOffsetX}px, ${zoomOffsetY}px, 0) scale(${zoomScale})`;
    image.style.cursor = zoomScale > 1 ? (zoomDrag ? 'grabbing' : 'grab') : 'zoom-in';
    $('#zoom-level').textContent = `${Math.round(zoomScale * 100)}%`;
    $('#zoom-out').disabled = zoomScale <= MIN_ZOOM;
    $('#zoom-in').disabled = zoomScale >= MAX_ZOOM;
    $('#zoom-reset').disabled = zoomScale === 1 && zoomOffsetX === 0 && zoomOffsetY === 0;
  }
  function resetZoom() {
    zoomScale = 1;
    zoomOffsetX = 0;
    zoomOffsetY = 0;
    zoomDrag = null;
    updateZoomControls();
  }
  function changeZoom(step) {
    zoomScale = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoomScale + step));
    if (zoomScale === 1) {
      zoomOffsetX = 0;
      zoomOffsetY = 0;
    }
    updateZoomControls();
  }
  function renderZoomImage() {
    const images = productImages(zoomProduct);
    zoomIndex = (zoomIndex + images.length) % images.length;
    setImg($('#zoom-img'), images[zoomIndex], productName(zoomProduct));
    $('#zoom-title').textContent = `${t('zoom.title')}: ${productName(zoomProduct)}`;
    $('#zoom-prev').hidden = images.length < 2;
    $('#zoom-next').hidden = images.length < 2;
    $('#zoom-count').textContent = images.length > 1 ? imageCountText(zoomIndex, images.length) : '';
    resetZoom();
  }
  function openImageZoom(product, startIndex = 0) {
    zoomProduct = product;
    zoomIndex = startIndex;
    renderZoomImage();
    if (!imageZoomDialog.open) imageZoomDialog.showModal();
  }
  function moveZoomImage(step) {
    const images = productImages(zoomProduct);
    if (images.length < 2) return;
    zoomIndex = (zoomIndex + step + images.length) % images.length;
    renderZoomImage();
  }
  $('#zoom-in').addEventListener('click', () => changeZoom(0.25));
  $('#zoom-out').addEventListener('click', () => changeZoom(-0.25));
  $('#zoom-reset').addEventListener('click', resetZoom);
  $('#zoom-img').addEventListener('pointerdown', (event) => {
    if (zoomScale <= 1) return;
    event.preventDefault();
    zoomDrag = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      offsetX: zoomOffsetX,
      offsetY: zoomOffsetY
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    updateZoomControls();
  });
  $('#zoom-img').addEventListener('pointermove', (event) => {
    if (!zoomDrag || zoomDrag.pointerId !== event.pointerId) return;
    zoomOffsetX = zoomDrag.offsetX + event.clientX - zoomDrag.x;
    zoomOffsetY = zoomDrag.offsetY + event.clientY - zoomDrag.y;
    updateZoomControls();
  });
  const finishZoomDrag = (event) => {
    if (!zoomDrag || zoomDrag.pointerId !== event.pointerId) return;
    zoomDrag = null;
    updateZoomControls();
  };
  $('#zoom-img').addEventListener('pointerup', finishZoomDrag);
  $('#zoom-img').addEventListener('pointercancel', finishZoomDrag);
  imageZoomDialog.addEventListener('keydown', (event) => {
    if (event.key === '+' || event.key === '=') { event.preventDefault(); changeZoom(0.5); }
    if (event.key === '-') { event.preventDefault(); changeZoom(-0.5); }
    if (event.key === '0') { event.preventDefault(); resetZoom(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); moveZoomImage(root.dir === 'rtl' ? 1 : -1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); moveZoomImage(root.dir === 'rtl' ? -1 : 1); }
  });
  // إنشاء خيارات البحث واللون والمقاس حسب بيانات المنتجات الحالية.
  function renderProductFilters() {
    const categoryFilter = $('#filter-category');
    const colorFilter = $('#filter-color');
    const sizeFilter = $('#filter-size');
    const selectedCategory = categoryFilter.value;
    const selectedColor = colorFilter.value;
    const selectedSize = sizeFilter.value;
    categoryFilter.replaceChildren(new Option(t('products.filter.allCategories'), ''));
    const categoryIds = [...new Set(PRODUCTS.map((product) => product.category).filter((id) => CATEGORIES[id]))];
    categoryIds.forEach((id) => categoryFilter.add(new Option(CATEGORIES[id][lang], id)));
    categoryFilter.value = categoryIds.includes(selectedCategory) ? selectedCategory : '';
    // فلتر اللون بيجمع الألوان المتشابهة (أسود في جاكيت وبنطلون = خيار واحد).
    colorFilter.replaceChildren(new Option(t('products.filter.allColors'), ''));
    const colors = new Map();
    PRODUCTS.forEach((product) => { if (product.color) colors.set(product.color.en, product.color[lang]); });
    colors.forEach((label, key) => colorFilter.add(new Option(label, key)));
    colorFilter.value = colors.has(selectedColor) ? selectedColor : '';
    const sizes = [...new Set(PRODUCTS.flatMap((product) => product.sizes || []))];
    sizeFilter.replaceChildren(new Option(t('products.filter.allSizes'), ''));
    sizes.forEach((size) => sizeFilter.add(new Option(size, size)));
    sizeFilter.value = sizes.includes(selectedSize) ? selectedSize : '';
    $('#product-search').setAttribute('aria-label', t('products.search'));
    categoryFilter.setAttribute('aria-label', t('products.filter.category'));
    colorFilter.setAttribute('aria-label', t('products.filter.color'));
    sizeFilter.setAttribute('aria-label', t('products.filter.size'));
    $('.product-tools').setAttribute('aria-label', t('products.filters'));
  }
  function applyProductFilters() {
    const query = $('#product-search').value.trim().toLocaleLowerCase(lang === 'ar' ? 'ar' : 'en');
    const category = $('#filter-category').value;
    const color = $('#filter-color').value;
    const size = $('#filter-size').value;
    let visible = 0;
    $$('.card', $('#grid')).forEach((card) => {
      const product = productFor(card.dataset.productId);
      if (!product) return;
      const matchesQuery = `${productName(product)} ${productColor(product)} ${categoryName(product)} ${product.blurb[lang]}`.toLocaleLowerCase(lang === 'ar' ? 'ar' : 'en').includes(query);
      const matchesCategory = !category || product.category === category;
      const matchesColor = !color || (product.color && product.color.en === color);
      const matchesSize = !size || (hasSizes(product) && product.sizes.includes(size));
      const matches = matchesQuery && matchesCategory && matchesColor && matchesSize;
      card.hidden = !matches;
      if (matches) {
        visible += 1;
        const sizeSelect = $('[data-size]', card);
        if (sizeSelect && size && product.sizes.includes(size) && stockOf(product, size) > 0) {
          sizeSelect.value = size;
          sizeSelect.dispatchEvent(new Event('change'));
        }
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
    // نفس قايمة المحافظات في نموذج بيانات التوصيل داخل السلة.
    const cartSelect = $('#cust-governorate');
    cartSelect.replaceChildren(new Option(t('delivery.choose'), ''));
    DEMO_SHIPPING_RATES.forEach((governorate) => cartSelect.add(new Option(governorate[lang], governorate.id)));
    cartSelect.value = DEMO_SHIPPING_RATES.some((governorate) => governorate.id === customer.governorate) ? customer.governorate : '';
    renderShippingEstimate();
  }
  function renderShippingEstimate() {
    const governorate = DEMO_SHIPPING_RATES.find((item) => item.id === $('#shipping-governorate').value);
    const result = $('#shipping-result');
    if (!governorate) {
      result.classList.remove('is-unavailable');
      result.textContent = '';
      return;
    }
    result.classList.toggle('is-unavailable', !isDeliverable(governorate));
    result.textContent = isDeliverable(governorate)
      ? `${t('delivery.cost')}: ${governorate.price} ${t('cur')}`
      : t('delivery.unavailable');
  }
  // عرض أقل سعر منتج في بطاقة العرض الفردي لأن أسعار المنتجات قابلة للاختلاف.
  function renderOfferPrices() {
    const cheapest = PRODUCTS.reduce((best, product) => product.price < best.price ? product : best, PRODUCTS[0]);
    $('#offer-one-price').textContent = String(cheapest.price);
    $('#offer-one-original-price').textContent = String(cheapest.originalPrice);
    $('#offer-one-original-price').hidden = !hasDiscount(cheapest);
    $('#offer-three-discount').textContent = String(OFFER_DISCOUNT);
    $('#offers-three-note').textContent = t('offers.three.note');
    $('#campaign-message').textContent = t('promo.banner')
      .replace('{qty}', String(OFFER_QUANTITY))
      .replace('{discount}', String(OFFER_DISCOUNT));
  }
  $('#swatches').addEventListener('keydown', (event) => {
    const direction = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    const rtl = root.dir === 'rtl';
    const step = (event.key === 'ArrowRight' || event.key === 'ArrowLeft') && rtl ? -direction : direction;
    moveFeaturedProduct(step, true);
  });
  [['#stage-prev', -1], ['#stage-next', 1], ['#swatch-prev', -1], ['#swatch-next', 1]].forEach(([selector, step]) => {
    $(selector).addEventListener('click', () => moveFeaturedProduct(step));
  });
  $('#stage-zoom').addEventListener('click', () => openImageZoom(PRODUCTS[current]));
  $('#dlg-zoom').addEventListener('click', () => openImageZoom(activeProduct, activeImageIndex));
  $('#dlg-photo-prev').addEventListener('click', () => moveDialogImage(-1));
  $('#dlg-photo-next').addEventListener('click', () => moveDialogImage(1));
  $('#zoom-prev').addEventListener('click', () => moveZoomImage(-1));
  $('#zoom-next').addEventListener('click', () => moveZoomImage(1));
  $('#zoom-close').addEventListener('click', () => imageZoomDialog.close());
  imageZoomDialog.addEventListener('click', (event) => { if (event.target === imageZoomDialog) imageZoomDialog.close(); });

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
      const sized = hasSizes(product);
      const soldOut = isSoldOut(product);
      const stockBadge = soldOut
        ? `<span class="stock-badge is-out">${t('stock.out')}</span>`
        : (isLowStock(product) ? `<span class="stock-badge">${t('stock.low')}</span>` : '');
      const promoBadges = [];
      if (hasDiscount(product) && product.originalPrice > 0) {
        const percent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        promoBadges.push(t('promo.discount').replace('{percent}', String(percent)));
      }
      card.innerHTML = `
        <div class="card-media">
          <button class="card-art noimg-host" type="button" aria-label="${name}"><img loading="lazy" alt="${name}" width="480" height="480"></button>
          ${stockBadge}
          <button class="card-heart" type="button" aria-pressed="false" data-favorite="${product.id}"><span aria-hidden="true">♥</span></button>
          <button class="card-share" type="button" data-share="${product.id}" aria-label="${t('share')}" title="${t('share')}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg></button>
          <button class="card-save" type="button" data-save="${product.id}" aria-label="${t('save.later')}">♡</button>
        </div>
        <div class="card-body">
          ${promoBadges.length ? `<div class="card-promo-badges">${promoBadges.map((badge) => `<span>${badge}</span>`).join('')}</div>` : ''}
          <h3>${name}</h3><p>${product.blurb[lang]}</p>
          ${productColor(product) ? `<p class="card-color"><span>${t('select.color')}: </span><strong>${productColor(product)}</strong></p>` : ''}
          <p class="card-price"><strong>${product.price}</strong> ${t('cur')} <s ${hasDiscount(product) ? '' : 'hidden'}>${product.originalPrice}</s></p>
          ${sized ? `<label class="visually-hidden" for="size-${product.id}">${t('select.size')}</label>
          <select class="card-size" id="size-${product.id}" data-size="${product.id}" required>${sizeOptions('', product)}</select>` : ''}
          <div class="card-qty">
            <span class="card-qty-label">${t('qty.label')}</span>
            <div class="quantity-control">
              <button class="quantity-btn" type="button" data-qty="-1" aria-label="${t('cart.decrease')}">−</button>
              <span data-qty-value aria-live="polite">1</span>
              <button class="quantity-btn" type="button" data-qty="1" aria-label="${t('cart.increase')}">+</button>
            </div>
          </div>
          <div class="card-actions">
            <button class="btn btn-primary btn-sm" type="button" data-add="${product.id}" ${soldOut ? 'disabled' : ''}>${t('cart.add')}</button>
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
      const sizeField = $('[data-size]', card);
      const qtyValue = $('[data-qty-value]', card);
      const orderLink = $('[data-wa-order]', card);
      let quantity = 1;
      const chosenSize = () => (sized && sizeField ? sizeField.value : '');
      // رابط واتساب بيتحدّث بالمقاس والكمية المختارين (ويتولّد له رقم طلب لحظة الضغط).
      const syncOrderLink = () => { orderLink.href = waLink(productOrderMessage(product, chosenSize(), quantity)); };
      const setQuantity = (value) => {
        quantity = Math.max(1, Math.min(99, value));
        qtyValue.textContent = String(quantity);
        syncOrderLink();
      };
      $$('[data-qty]', card).forEach((button) => button.addEventListener('click', () => setQuantity(quantity + Number(button.dataset.qty))));
      if (sizeField) sizeField.addEventListener('change', syncOrderLink);
      $('[data-share]', card).addEventListener('click', () => shareProduct(product));
      $('[data-add]', card).addEventListener('click', () => {
        if (sized && !sizeField.value) {
          sizeField.focus();
          announce(t('size.required'));
          return;
        }
        if (addToCart(product, chosenSize(), quantity)) setQuantity(1);
      });
      orderLink.addEventListener('click', (event) => {
        const size = chosenSize();
        if (soldOut) { event.preventDefault(); announce(t('stock.out')); return; }
        if (sized && !size) { event.preventDefault(); sizeField.focus(); announce(t('size.required')); return; }
        if (quantity > stockOf(product, size)) { event.preventDefault(); announce(t('stock.limit')); return; }
        const ref = makeOrderRef();
        orderLink.href = waLink(productOrderMessage(product, size, quantity, ref));
        recordOrder(ref, [{ productId: product.id, size, quantity, unitPrice: product.price }], product.price * quantity);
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
  function renderRelatedProducts(product) {
    const related = PRODUCTS.filter((entry) => entry.category === product.category && entry.id !== product.id).slice(0, 3);
    const section = $('#related-section');
    const container = $('#related-products');
    container.replaceChildren();
    section.hidden = related.length === 0;
    related.forEach((entry) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'related-item';
      item.setAttribute('aria-label', `${productName(entry)}, ${entry.price} ${t('cur')}`);
      const photo = document.createElement('span');
      photo.className = 'related-photo noimg-host';
      const image = document.createElement('img');
      image.loading = 'lazy';
      image.alt = productName(entry);
      image.src = productImages(entry)[0];
      bindImg(image);
      photo.appendChild(image);
      const name = document.createElement('strong');
      name.textContent = productName(entry);
      const price = document.createElement('span');
      price.className = 'related-price';
      price.textContent = `${entry.price} ${t('cur')}`;
      item.append(photo, name, price);
      item.addEventListener('click', () => openDialog(entry));
      container.appendChild(item);
    });
  }
  function openDialog(product) {
    const previousSize = dlg.open ? $('#dlg-size').value : '';
    if (activeProduct.id !== product.id) activeImageIndex = 0;
    activeProduct = product;
    const name = productName(product);
    const sized = hasSizes(product);
    dlg.style.setProperty('--tint', product.tint);
    renderDialogImage(product);
    $('#dlg-name').textContent = name;
    $('#dlg-zoom').setAttribute('aria-label', `${t('stage.zoom')}: ${name}`);
    $('#dlg-desc').textContent = product.blurb[lang];
    $('#dlg-product-info').textContent = productDetails(product);
    renderRelatedProducts(product);
    $('#dlg-price').textContent = String(product.price);
    $('#dlg-original-price').textContent = String(product.originalPrice);
    $('#dlg-original-price').hidden = !hasDiscount(product);
    // المقاس: بيختفي بالكامل للمنتجات اللي sizes فيها فاضية (إكسسوارات).
    const keepSize = sized && product.sizes.includes(previousSize) && stockOf(product, previousSize) > 0 ? previousSize : '';
    const sizeSelect = $('#dlg-size');
    sizeSelect.innerHTML = sizeOptions(keepSize, product);
    sizeSelect.value = keepSize;
    sizeSelect.required = sized;
    sizeSelect.hidden = !sized;
    $('#dlg-size-label').hidden = !sized;
    // خيارات اللون: المنتجات اللي ليها نفس group بس. لو منتج لوحده بيختفي الاختيار.
    const variants = PRODUCTS.filter((variant) => groupOf(variant) === groupOf(product));
    const colorSelect = $('#dlg-color');
    colorSelect.replaceChildren();
    variants.forEach((variant) => {
      const option = document.createElement('option');
      option.value = variant.id;
      option.textContent = productName(variant);
      colorSelect.appendChild(option);
    });
    colorSelect.value = product.id;
    colorSelect.hidden = variants.length < 2;
    $('#dlg-color-label').hidden = variants.length < 2;
    const stockNote = $('#dlg-stock');
    stockNote.classList.remove('is-error');
    stockNote.hidden = !(isSoldOut(product) || isLowStock(product));
    stockNote.textContent = isSoldOut(product) ? t('stock.out') : t('stock.low');
    $('#dlg-add').disabled = isSoldOut(product);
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
  // مشاركة رابط المنتج: قايمة المشاركة في الموبايل، أو نسخ الرابط في الكمبيوتر.
  const productUrl = (product) => `${location.href.split('#')[0].split('?')[0]}?product=${encodeURIComponent(product.id)}`;
  async function shareProduct(product) {
    const url = productUrl(product);
    const title = `${productName(product)} — ${t('brand')}`;
    try {
      if (navigator.share) { await navigator.share({ title, text: title, url }); return; }
    } catch (error) {
      if (error && error.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(url);
      notify(t('share.copied'));
    } catch (error) {
      window.prompt(t('share'), url);
    }
  }
  // رقم طلب مرجعي: بادئة + تاريخ اليوم + 4 حروف عشوائية (بدون حروف متشابهة).
  function makeOrderRef() {
    const now = new Date();
    const pad = (value) => String(value).padStart(2, '0');
    const day = `${String(now.getFullYear()).slice(2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = new Uint32Array(4);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (let index = 0; index < bytes.length; index += 1) bytes[index] = Math.floor(Math.random() * 4294967296);
    return `${ORDER_PREFIX}-${day}-${Array.from(bytes, (value) => alphabet[value % alphabet.length]).join('')}`;
  }
  function recordOrder(ref, items, total) {
    orders = [{ ref, createdAt: Date.now(), total, items: items.map((item) => ({ ...item })) }, ...orders].slice(0, 50);
    persist('najmi.orders', orders);
    renderShoppingData();
  }
  function addToCart(product, size, quantity = 1) {
    const sized = hasSizes(product);
    if (sized && !product.sizes.includes(size)) {
      notify(t('size.required'));
      return false;
    }
    const normalizedSize = sized ? size : '';
    const limit = stockOf(product, normalizedSize);
    const existing = cart.find((item) => item.productId === product.id && item.size === normalizedSize);
    const inCart = existing ? existing.quantity : 0;
    if (limit <= 0) {
      notify(t('stock.out'));
      return false;
    }
    if (inCart + quantity > limit) {
      notify(t('stock.limit'));
      return false;
    }
    if (existing) existing.quantity = Math.min(99, existing.quantity + quantity);
    else cart.push({ productId: product.id, size: normalizedSize, quantity: Math.min(99, quantity), unitPrice: product.price });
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
    const product = productFor(item.productId);
    if (amount > 0 && product && item.quantity + amount > stockOf(product, item.size)) {
      notify(t('stock.limit'));
      return;
    }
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
      variant.textContent = [productColor(product) && `${t('cart.color')}: ${productColor(product)}`, item.size && `${t('cart.size')}: ${item.size}`].filter(Boolean).join(' · ') || categoryName(product);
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
      sizeSelect.innerHTML = sizeOptions('', product);
      const moveButton = makeButton(t('save.move'), 'btn btn-primary btn-sm', () => {
        if (hasSizes(product) && !product.sizes.includes(sizeSelect.value)) {
          sizeSelect.focus();
          announce(t('size.required'));
          return;
        }
        if (addToCart(product, hasSizes(product) ? sizeSelect.value : '') && kind === 'saved') {
          savedForLater = savedForLater.filter((savedId) => savedId !== product.id);
          persist('najmi.saved', savedForLater);
          renderShoppingData();
        }
      });
      if (hasSizes(product)) actions.append(sizeSelect);
      actions.append(moveButton);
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
      if (order.ref) {
        const ref = document.createElement('strong');
        ref.className = 'order-ref';
        ref.textContent = `${t('order.ref')}: ${order.ref}`;
        row.appendChild(ref);
      }
      const list = document.createElement('ul');
      (Array.isArray(order.items) ? order.items : []).forEach((item) => {
        const line = document.createElement('li');
        const product = productFor(item.productId);
        const name = product ? productName(product) : item.productId;
        const parts = [product ? productName(product) : name];
        if (product && productColor(product)) parts.push(`${t('cart.color')}: ${productColor(product)}`);
        if (item.size) parts.push(`${t('cart.size')}: ${item.size}`);
        line.textContent = `${parts.join(' · ')} · ${t('cart.each')}: ${itemPrice(item)} ${t('cur')} × ${item.quantity} — ${t('cart.subtotal')}: ${itemPrice(item) * item.quantity} ${t('cur')}`;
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
  // حساب السلة: مجموع المنتجات ← خصم كل 3 منتجات ← كود الخصم ← الشحن حسب المحافظة.
  function pricing() {
    const subtotal = cart.reduce((total, item) => total + itemPrice(item) * item.quantity, 0);
    const units = cart.reduce((count, item) => count + item.quantity, 0);
    const offerCount = Math.floor(units / OFFER_QUANTITY);
    const offerDiscount = Math.min(subtotal, offerCount * OFFER_DISCOUNT);
    const afterOffer = subtotal - offerDiscount;
    const promo = promoCode ? findCode(promoCode) : null;
    let codeDiscount = 0;
    if (promo && afterOffer >= (promo.minOrder || 0)) {
      codeDiscount = Math.min(afterOffer, promo.type === 'percent' ? Math.round(afterOffer * promo.value / 100) : promo.value);
    }
    const afterDiscounts = afterOffer - codeDiscount;
    const governorate = DEMO_SHIPPING_RATES.find((item) => item.id === customer.governorate) || null;
    let shipping = governorate ? governorate.price : 0;
    if (governorate && FREE_SHIPPING_FROM > 0 && afterDiscounts >= FREE_SHIPPING_FROM) shipping = 0;
    return { subtotal, offerCount, offerDiscount, codeDiscount, governorate, shipping, eligible: units, total: afterDiscounts + shipping };
  }
  function cartTotal() { return pricing().total; }
  // تفاصيل الإجمالي داخل السلة + تلميح العرض + حالة كود الخصم.
  function renderSummary() {
    const details = pricing();
    const box = $('#cart-breakdown');
    box.replaceChildren();
    const addRow = (label, value, className = '') => {
      const line = document.createElement('div');
      line.className = `sum-row ${className}`.trim();
      const name = document.createElement('span');
      name.textContent = label;
      const amount = document.createElement('strong');
      amount.textContent = value;
      line.append(name, amount);
      box.appendChild(line);
    };
    addRow(t('sum.subtotal'), `${details.subtotal} ${t('cur')}`);
    if (details.offerDiscount > 0) addRow(`${t('sum.offer')}${details.offerCount > 1 ? ` ×${details.offerCount}` : ''}`, `−${details.offerDiscount} ${t('cur')}`, 'sum-discount');
    if (details.codeDiscount > 0) addRow(`${t('sum.code')} (${promoCode})`, `−${details.codeDiscount} ${t('cur')}`, 'sum-discount');
    addRow(t('sum.shipping'), details.governorate
      ? (!isDeliverable(details.governorate) ? t('sum.unavailable') : (details.shipping === 0 ? t('sum.free') : `${details.shipping} ${t('cur')}`))
      : t('sum.chooseGov'));
    // رسالة تحت قايمة المحافظة في السلة لو التوصيل مش متاح فيها.
    const deliveryNote = $('#cust-delivery-note');
    const blocked = Boolean(details.governorate) && !isDeliverable(details.governorate);
    deliveryNote.hidden = !blocked;
    deliveryNote.textContent = blocked ? t('delivery.unavailable') : '';
    const hint = $('#cart-offer');
    const remainder = details.eligible % OFFER_QUANTITY;
    hint.hidden = details.eligible === 0 || remainder === 0;
    if (!hint.hidden) {
      $('#cart-offer-note').textContent = t('cart.offer.note')
        .replace('{n}', String(OFFER_QUANTITY - remainder))
        .replace('{discount}', String(OFFER_DISCOUNT));
    }
    const status = $('#promo-status');
    const promo = promoCode ? findCode(promoCode) : null;
    status.classList.remove('is-error', 'is-ok');
    if (promo && details.codeDiscount > 0) {
      status.textContent = t('promo.applied');
      status.classList.add('is-ok');
    } else if (promo) {
      status.textContent = t('promo.min').replace('{min}', String(promo.minOrder || 0));
      status.classList.add('is-error');
    } else if (promoError) {
      status.textContent = t('promo.invalid');
      status.classList.add('is-error');
    } else status.textContent = '';
  }
  function applyPromo() {
    const code = $('#promo-input').value.trim().toUpperCase();
    promoError = Boolean(code) && !findCode(code);
    promoCode = findCode(code) ? code : '';
    storage.set('najmi.promo', promoCode);
    if (!code) announce(t('promo.removed'));
    renderShoppingData();
  }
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
    renderSummary();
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
  // رسالة الطلب من السلة: رقم الطلب + المنتجات + تفاصيل الحساب + بيانات العميل.
  function orderMessage(ref, details) {
    const ar = lang === 'ar';
    const lines = cart.map((item) => {
      const product = productFor(item.productId);
      const parts = [productName(product)];
      if (productColor(product)) parts.push(`${t('cart.color')}: ${productColor(product)}`);
      if (item.size) parts.push(`${t('cart.size')}: ${item.size}`);
      parts.push(`${t('cart.each')}: ${itemPrice(item)} ${t('cur')}`, `${t('qty.label')}: ${item.quantity}`, `${t('cart.subtotal')}: ${itemPrice(item) * item.quantity} ${t('cur')}`);
      return `• ${parts.join(' | ')}`;
    });
    const summary = [`${t('sum.subtotal')}: ${details.subtotal} ${t('cur')}`];
    if (details.offerDiscount > 0) summary.push(`${t('sum.offer')}: −${details.offerDiscount} ${t('cur')}`);
    if (details.codeDiscount > 0) summary.push(`${t('sum.code')} (${promoCode}): −${details.codeDiscount} ${t('cur')}`);
    summary.push(`${t('sum.shipping')} (${details.governorate[lang]}): ${details.shipping === 0 ? t('sum.free') : `${details.shipping} ${t('cur')}`}`);
    summary.push(`${ar ? 'الإجمالي المطلوب' : 'Total due'}: ${details.total} ${t('cur')}`);
    const info = [
      `${t('cust.name')}: ${customer.name.trim()}`,
      `${t('cust.phone')}: ${toLatinDigits(customer.phone).trim()}`,
      `${t('cust.governorate')}: ${details.governorate[lang]}`,
      `${t('cust.address')}: ${customer.address.trim()}`
    ];
    const heading = ar ? 'أهلاً نجمي ستور، أريد طلب المنتجات التالية:' : 'Hello Najmi Store, I would like to order:';
    return [
      `${heading}\n${t('order.ref')}: ${ref}`,
      lines.join('\n'),
      summary.join('\n'),
      `${ar ? 'بيانات العميل' : 'Customer details'}:\n${info.join('\n')}`
    ].join('\n\n');
  }
  function openCartDialog() {
    const dialog = $('#cart-dialog');
    if (!dialog.open) dialog.showModal();
  }
  // بيانات التوصيل مطلوبة قبل إرسال الطلب (الاسم، الموبايل، المحافظة، العنوان).
  function validateCustomer() {
    const required = [['name', '#cust-name'], ['phone', '#cust-phone'], ['governorate', '#cust-governorate'], ['address', '#cust-address']];
    const missing = required.find(([key]) => !String(customer[key] || '').trim());
    if (missing) {
      openCartDialog();
      $(missing[1]).focus();
      notify(t('cust.required'));
      return false;
    }
    const chosen = DEMO_SHIPPING_RATES.find((item) => item.id === customer.governorate);
    if (!isDeliverable(chosen)) {
      openCartDialog();
      $('#cust-governorate').focus();
      notify(t('delivery.unavailable'));
      return false;
    }
    const digits = toLatinDigits(customer.phone).replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      openCartDialog();
      $('#cust-phone').focus();
      notify(t('cust.phone.invalid'));
      return false;
    }
    return true;
  }
  function checkout() {
    if (!cart.length) { notify(t('checkout.empty')); return; }
    const invalid = cart.some((item) => {
      const product = productFor(item.productId);
      return !product || (hasSizes(product) && !product.sizes.includes(item.size));
    });
    if (invalid) { notify(t('size.required')); return; }
    if (cart.some((item) => item.quantity > stockOf(productFor(item.productId), item.size))) { notify(t('stock.limit')); return; }
    if (!validateCustomer()) return;
    const details = pricing();
    const ref = makeOrderRef();
    const opened = window.open(waLink(orderMessage(ref, details)), '_blank');
    if (!opened) {
      notify(lang === 'ar' ? 'تعذر فتح واتساب. تحقق من إعدادات النوافذ المنبثقة.' : 'WhatsApp could not open. Check your pop-up settings.');
      return;
    }
    opened.opener = null;
    recordOrder(ref, cart, details.total);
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
    $('#appearance-open').setAttribute('aria-label', aria.appearance);
    $('#appearance-close').setAttribute('aria-label', t('close'));
    $('#menu').setAttribute('aria-label', aria.menu);
    $('#profile-link').setAttribute('aria-label', lang === 'ar' ? 'الملف الشخصي' : 'Profile');
    $('#dlg-close').setAttribute('aria-label', t('close'));
    $('#stage-prev').setAttribute('aria-label', t('stage.previous'));
    $('#stage-prev').title = t('stage.previous');
    $('#stage-next').setAttribute('aria-label', t('stage.next'));
    $('#stage-next').title = t('stage.next');
    $('#swatch-prev').setAttribute('aria-label', t('stage.previous'));
    $('#swatch-prev').title = t('stage.previous');
    $('#swatch-next').setAttribute('aria-label', t('stage.next'));
    $('#swatch-next').title = t('stage.next');
    $('#zoom-close').setAttribute('aria-label', t('zoom.close'));
    $('#zoom-prev').setAttribute('aria-label', t('zoom.previous'));
    $('#zoom-next').setAttribute('aria-label', t('zoom.next'));
    $('#zoom-in').setAttribute('aria-label', t('zoom.increase'));
    $('#zoom-out').setAttribute('aria-label', t('zoom.decrease'));
    $('#zoom-toolbar').setAttribute('aria-label', t('zoom.title'));
    $('#dlg-photo-prev').setAttribute('aria-label', t('zoom.previous'));
    $('#dlg-photo-next').setAttribute('aria-label', t('zoom.next'));
    $('#swatches').setAttribute('aria-label', aria.swatches);
    $('#nav').setAttribute('aria-label', lang === 'ar' ? 'القائمة الرئيسية' : 'Main navigation');
    $('.appearance-colors').setAttribute('aria-label', t('appearance.primary'));
    $('#dlg-size').innerHTML = sizeOptions($('#dlg-size').value, activeProduct);
    renderProductFilters();
    renderShippingRates();
    $('#contact-wa').href = waLink(I18N[lang].msgGeneral);
    renderHero();
    renderOfferPrices();
    renderGrid();
    renderVisitorCount();
    updateAppearanceControls();
    if (dlg.open) openDialog(activeProduct);
    if (imageZoomDialog.open) renderZoomImage();
    renderShoppingData();
  }
  function applyTheme() {
    root.dataset.theme = theme;
    root.style.setProperty('--brand', ACCENT_COLORS[accent][theme]);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = ACCENT_COLORS[accent][theme];
  }
  function applyFont() {
    if (font === 'default') root.removeAttribute('data-font');
    else root.dataset.font = font;
  }
  function updateAppearanceControls() {
    $('#appearance-font').value = font;
    $$('[data-theme-choice]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
    $$('[data-accent-choice]').forEach((button) => {
      const color = button.dataset.accentChoice;
      button.setAttribute('aria-pressed', String(color === accent));
      button.setAttribute('aria-label', t(`appearance.color.${color}`));
      button.title = t(`appearance.color.${color}`);
    });
  }
  $('#lang').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    storage.set('lang', lang);
    applyLang();
  });
  const appearanceDialog = $('#appearance-dialog');
  $('#appearance-open').addEventListener('click', () => appearanceDialog.showModal());
  $('#appearance-close').addEventListener('click', () => appearanceDialog.close());
  appearanceDialog.addEventListener('click', (event) => {
    if (event.target === appearanceDialog) appearanceDialog.close();
  });
  $$('[data-theme-choice]').forEach((button) => button.addEventListener('click', () => {
    theme = button.dataset.themeChoice;
    storage.set('theme', theme);
    applyTheme();
    updateAppearanceControls();
  }));
  $$('[data-accent-choice]').forEach((button) => button.addEventListener('click', () => {
    accent = button.dataset.accentChoice;
    storage.set('accent', accent);
    applyTheme();
    updateAppearanceControls();
  }));
  $('#appearance-font').addEventListener('change', (event) => {
    font = FONT_OPTIONS.includes(event.target.value) ? event.target.value : 'default';
    storage.set('font', font);
    applyFont();
    updateAppearanceControls();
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
  $('#cart-offer-link').addEventListener('click', () => $('#cart-dialog').close());
  $('#product-search').addEventListener('input', applyProductFilters);
  $('#filter-category').addEventListener('change', applyProductFilters);
  $('#filter-color').addEventListener('change', applyProductFilters);
  $('#filter-size').addEventListener('change', applyProductFilters);
  $('#filters-clear').addEventListener('click', () => {
    $('#product-search').value = '';
    $('#filter-category').value = '';
    $('#filter-color').value = '';
    $('#filter-size').value = '';
    applyProductFilters();
  });
  $('#shipping-governorate').addEventListener('change', renderShippingEstimate);
  $('#dlg-add').addEventListener('click', () => {
    const product = selectedVariant();
    const sizeSelect = $('#dlg-size');
    if (hasSizes(product) && !sizeSelect.value) {
      sizeSelect.focus();
      notify(t('size.required'));
      return;
    }
    if (addToCart(product, hasSizes(product) ? sizeSelect.value : '')) dlg.close();
  });
  $('#dlg-share').addEventListener('click', () => shareProduct(selectedVariant()));
  // بيانات التوصيل وكود الخصم: بتتحفظ على جهاز العميل وتتبعت مع الطلب.
  [['name', '#cust-name'], ['phone', '#cust-phone'], ['address', '#cust-address']].forEach(([key, selector]) => {
    $(selector).addEventListener('input', () => { customer[key] = $(selector).value; persist('najmi.customer', customer); });
  });
  $('#cust-governorate').addEventListener('change', () => {
    customer.governorate = $('#cust-governorate').value;
    persist('najmi.customer', customer);
    renderShoppingData();
  });
  $('#promo-apply').addEventListener('click', applyPromo);
  $('#promo-input').addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); applyPromo(); } });
  $('#cart-dialog').addEventListener('input', () => { $('#cart-error').hidden = true; });
  $('#cart-dialog').addEventListener('close', () => { $('#cart-error').hidden = true; });
  $('#dlg-favorite').addEventListener('click', () => toggleFavorite(selectedVariant().id));
  $('#dlg-save').addEventListener('click', () => { toggleSaved(selectedVariant().id); dlg.close(); });
  // تغيير الخيار (اللون) بيعيد بناء النافذة على المنتج المختار ويحتفظ بالمقاس لو متاح.
  $('#dlg-color').addEventListener('change', () => openDialog(selectedVariant()));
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
  bindImg($('#zoom-img'));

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
  $('#cust-name').value = customer.name;
  $('#cust-phone').value = customer.phone;
  $('#cust-address').value = customer.address;
  $('#promo-input').value = promoCode;
  buildSwatches();
  applyTheme();
  applyFont();
  applyLang();
  loadVisitorCount();
  initReveal();
  if (location.hash === '#profile') showProfile(true);
  // رابط مشاركة المنتج (?product=id) بيفتح تفاصيله مباشرة.
  const sharedProduct = productFor(new URLSearchParams(location.search).get('product'));
  if (sharedProduct) openDialog(sharedProduct);
})();
