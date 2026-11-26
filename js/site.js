(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : dark.matches;
  const label = () => toggle.setAttribute('aria-label', isDark() ? 'Přepnout na světlý motiv' : 'Přepnout na tmavý motiv');

  label();
  dark.addEventListener('change', label);
  toggle.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('fushift-theme', next); } catch (e) {}
    label();
  });

  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const cards = [...document.querySelectorAll('#work .project')];
  const minis = [...document.querySelectorAll('.mini, .repo-list li')];
  const buttons = document.querySelectorAll('[data-filter]');
  const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches && window.gsap;

  if (animate) {
    gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

    SplitText.create('.hero h1', {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, { yPercent: 100, duration: 0.9, stagger: 0.06, ease: 'power3.out' })
    });

    gsap.set(cards, { opacity: 0, y: 16 });
    ScrollTrigger.batch(cards, {
      once: true,
      start: 'top 92%',
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.08, duration: 0.6, ease: 'power2.out' })
    });

    gsap.set(minis, { opacity: 0, y: 12 });
    ScrollTrigger.batch(minis, {
      once: true,
      start: 'top 94%',
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.05, duration: 0.5, ease: 'power2.out' })
    });
  }

  const apply = (filter) => {
    cards.forEach((c) => { c.hidden = filter !== 'all' && c.dataset.cat !== filter; });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
  };

  buttons.forEach((b) => b.addEventListener('click', () => {
    if (!animate) return apply(b.dataset.filter);
    const state = Flip.getState(cards);
    apply(b.dataset.filter);
    Flip.from(state, {
      duration: 0.5,
      ease: 'power2.inOut',
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 0 }, { opacity: 1, duration: 0.5 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.5 }),
      onComplete: () => ScrollTrigger.refresh()
    });
  }));
})();
