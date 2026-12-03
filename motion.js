/* طبقة الحركة والأنيميشن: مستقلة عن script.js. لو عايز تلغيها احذف سطر motion.js من index.html.
   كل التأثيرات بتتوقف تلقائي لو جهاز العميل مفعّل "تقليل الحركة" (prefers-reduced-motion). */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  if (reduce) return;
  root.classList.add('motion-on');

  // 1) شريط تقدّم القراءة + هيدر بيتغيّر لما الصفحة تنزل + زرار الرجوع لأعلى.
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);
  const toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.type = 'button';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg>';
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(toTop);
  const header = $('#header');
  let ticking = false;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    toTop.classList.toggle('show', window.scrollY > 700);
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // 2) الهيرو: دوائر ضوء بتطفو + حركة بارالاكس خفيفة مع الماوس.
  const hero = $('.hero');
  if (hero) {
    ['a', 'b', 'c'].forEach((name) => {
      const orb = document.createElement('span');
      orb.className = `hero-orb hero-orb-${name}`;
      orb.setAttribute('aria-hidden', 'true');
      hero.prepend(orb);
    });
    if (finePointer) {
      hero.addEventListener('pointermove', (event) => {
        const box = hero.getBoundingClientRect();
        hero.style.setProperty('--px', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
        hero.style.setProperty('--py', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
      });
      hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); });
    }
  }

  // 3) كروت المنتجات والعروض: ميل ثلاثي الأبعاد خفيف + إضاءة بتتبع الماوس.
  if (finePointer) {
    const tiltTargets = '.card, .offer';
    document.addEventListener('pointermove', (event) => {
      const card = event.target.closest && event.target.closest(tiltTargets);
      if (!card) return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      card.style.setProperty('--ry', `${((x - 0.5) * 6).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${((0.5 - y) * 5).toFixed(2)}deg`);
      card.classList.add('is-tilting');
    });
    document.addEventListener('pointerout', (event) => {
      const card = event.target.closest && event.target.closest(tiltTargets);
      if (card && !card.contains(event.relatedTarget)) {
        card.classList.remove('is-tilting');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      }
    });
  }

  // 4) تأثير الموجة (ripple) عند الضغط على أي زرار.
  document.addEventListener('pointerdown', (event) => {
    const button = event.target.closest && event.target.closest('.btn, .chip, .quantity-btn');
    if (!button || button.disabled) return;
    const box = button.getBoundingClientRect();
    const size = Math.max(box.width, box.height) * 1.6;
    const wave = document.createElement('span');
    wave.className = 'ripple';
    wave.style.width = wave.style.height = `${size}px`;
    wave.style.left = `${event.clientX - box.left - size / 2}px`;
    wave.style.top = `${event.clientY - box.top - size / 2}px`;
    button.classList.add('has-ripple');
    button.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());
  });

  // 5) عناوين الأقسام: الخط تحت العنوان بيتمدد لما القسم يظهر.
  if ('IntersectionObserver' in window) {
    const headObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); headObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    $$('.block-head').forEach((head) => headObserver.observe(head));
  } else $$('.block-head').forEach((head) => head.classList.add('in-view'));

  // 6) السلة: النبضة على العداد + المنتج بيطير للسلة لما تضيفه.
  const cartButton = $('#cart-open');
  const cartCount = $('#cart-count');
  let source = null;
  document.addEventListener('click', (event) => {
    const add = event.target.closest && event.target.closest('[data-add], #dlg-add');
    if (!add) return;
    const card = add.closest('.card');
    source = card ? $('.card-media img', card) : $('#dlg-img');
  }, true);
  const fly = (image) => {
    if (!image || !cartButton) return;
    const from = image.getBoundingClientRect();
    const to = cartButton.getBoundingClientRect();
    if (!from.width || !to.width) return;
    const ghost = document.createElement('img');
    ghost.src = image.currentSrc || image.src;
    ghost.alt = '';
    ghost.className = 'fly-ghost';
    ghost.setAttribute('aria-hidden', 'true');
    Object.assign(ghost.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
    document.body.appendChild(ghost);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const animation = ghost.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 0.95, borderRadius: '22px' },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.35 - 60}px) scale(.5)`, opacity: 0.9, borderRadius: '40px', offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.06)`, opacity: 0.2, borderRadius: '50%' }
    ], { duration: 780, easing: 'cubic-bezier(.5, 0, .2, 1)' });
    animation.onfinish = () => ghost.remove();
  };
  if (cartCount) {
    let previous = Number(cartCount.textContent) || 0;
    new MutationObserver(() => {
      const current = Number(cartCount.textContent) || 0;
      if (current > previous) {
        fly(source);
        cartButton.classList.remove('cart-bump');
        void cartButton.offsetWidth;
        cartButton.classList.add('cart-bump');
      }
      previous = current;
      source = null;
    }).observe(cartCount, { childList: true, characterData: true, subtree: true });
  }
})();
