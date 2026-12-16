(() => {
  // Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.hidden = expanded;
    });
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
      });
    });
  }

  // Interactive stacked treatment deck (Oris Dental reference)
  const deckCards = Array.from(document.querySelectorAll('[data-deck-card]'));
  deckCards.forEach((card) => {
    const btn = card.querySelector('.deck-trigger');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isAlreadyActive = card.classList.contains('is-active');
      deckCards.forEach((item) => {
        item.classList.remove('is-active');
        const t = item.querySelector('.deck-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (!isAlreadyActive) {
        card.classList.add('is-active');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        // Keep at least one open for smooth visual rhythm
        card.classList.add('is-active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Subtle motion with prefers-reduced-motion support
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && window.gsap) {
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    document.querySelectorAll('[data-reveal]').forEach((el, idx) => {
      if (idx < 3) {
        window.gsap.from(el, {
          y: 16,
          duration: 0.55,
          delay: idx * 0.08,
          ease: 'power2.out',
          clearProps: 'transform'
        });
        return;
      }
      window.gsap.from(el, {
        y: 16,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: window.ScrollTrigger
          ? { trigger: el, start: 'top 92%', once: true }
          : undefined
      });
    });
  }
})();
