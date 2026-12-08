(() => {
  const loading = document.querySelector('.loading');
  if (loading) {
    let seen = false;
    try { seen = sessionStorage.getItem('kit-loading') === '1'; sessionStorage.setItem('kit-loading', '1'); } catch (e) { /* 保存できない設定でも動く */ }
    const top = location.href.replace(/[?#].*$/, '').replace(/index\.html$/, '');
    const ref = document.referrer.replace(/[?#].*$/, '');
    const fromSub = ref.startsWith(top) && ref !== top;
    if (window.__kitCheck || (seen && fromSub) || matchMedia('(prefers-reduced-motion: reduce)').matches) loading.remove();
  }

  const header = document.querySelector('.header');
  const fv = document.querySelector('.fv');
  const onScroll = () => header.classList.toggle('is-scrolled', !fv || window.scrollY > fv.offsetHeight - header.offsetHeight);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const btn = document.querySelector('.menu-btn');
  const drawer = document.querySelector('.drawer');
  if (btn && drawer) {
    const headerBox = () => {
      const top = header.getBoundingClientRect().top;
      const h = Math.max(header.offsetHeight, ...[...header.querySelectorAll('.logo, .header__acts, .menu-btn')].map((e) => e.getBoundingClientRect().bottom - top));
      document.documentElement.style.setProperty('--header-box', `${Math.ceil(h)}px`);
    };
    headerBox();
    window.addEventListener('resize', headerBox);
    const set = (open) => {
      if (open) headerBox();
      drawer.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
      document.documentElement.classList.toggle('is-locked', open);
    };
    const subs = [...drawer.querySelectorAll('.drawer__pm')];
    const setSub = (pm, open) => {
      pm.setAttribute('aria-expanded', String(open));
      pm.closest('.drawer__has-sub')?.classList.toggle('is-sub-open', open);
      const label = pm.getAttribute('aria-label') || '';
      pm.setAttribute('aria-label', open ? label.replace(/開く$/, '閉じる') : label.replace(/閉じる$/, '開く'));
    };
    subs.forEach((pm) => pm.addEventListener('click', () => setSub(pm, pm.getAttribute('aria-expanded') !== 'true')));
    btn.addEventListener('click', () => { const open = !drawer.classList.contains('is-open'); if (!open) subs.forEach((pm) => setSub(pm, false)); set(open); });
    drawer.addEventListener('click', (e) => { if (e.target.closest('a')) { subs.forEach((pm) => setSub(pm, false)); set(false); } });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { subs.forEach((pm) => setSub(pm, false)); set(false); } });
  }

  const enHeads = [...new Set([...document.querySelectorAll('.mask')].map((m) => m.parentElement))];
  enHeads.forEach((t) => [...t.children].filter((c) => c.classList.contains('mask')).forEach((m, i) => m.style.setProperty('--m', i)));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      if (el.classList.contains('rv')) {
        const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('rv'));
        el.style.setProperty('--rv-delay', `${sibs.indexOf(el) * 0.12}s`);
      }
      el.classList.add('is-on');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.rv, .ttl__en').forEach((el) => io.observe(el));
  enHeads.forEach((el) => io.observe(el));

  document.querySelectorAll('form[data-todo]').forEach((f) => f.addEventListener('submit', (e) => e.preventDefault()));

  if (window.__kitCheck) document.documentElement.classList.add('is-check');
  const sides = [...document.querySelectorAll('.fv__side')];
  if (sides.length && !window.__kitCheck && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let turn = 0;
    const next = (side) => {
      const imgs = [...side.querySelectorAll('img')];
      const i = imgs.findIndex((im) => im.classList.contains('is-cur'));
      const cur = imgs[i], nx = imgs[(i + 1) % imgs.length];
      nx.classList.add('no-tr'); nx.classList.remove('is-out'); void nx.offsetWidth; nx.classList.remove('no-tr');
      cur.classList.remove('is-cur'); cur.classList.add('is-out');
      nx.classList.add('is-cur');
    };
    const lead = document.querySelector('.loading') ? 6200 : 2400;
    setTimeout(() => setInterval(() => { next(sides[turn % sides.length]); turn++; }, 3500), lead);
  }
})();
