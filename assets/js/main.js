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

  // Interactive stacked treatment deck (smooth open/close height animation)
  const deckCards = Array.from(document.querySelectorAll('[data-deck-card]'));

  const closeCard = (item) => {
    const panel = item.querySelector('.deck-panel');
    const btn = item.querySelector('.deck-trigger');
    if (!panel || !item.classList.contains('is-active')) return;
    panel.style.height = `${panel.scrollHeight}px`;
    // Force layout flush so the transition starts from the exact current height
    void panel.offsetHeight;
    item.classList.remove('is-active');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    panel.style.height = '0px';
  };

  const openCard = (item) => {
    const panel = item.querySelector('.deck-panel');
    const btn = item.querySelector('.deck-trigger');
    if (!panel) return;
    item.classList.add('is-active');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    panel.style.height = `${panel.scrollHeight}px`;
  };

  deckCards.forEach((card) => {
    const btn = card.querySelector('.deck-trigger');
    const panel = card.querySelector('.deck-panel');
    if (!btn || !panel) return;

    panel.style.height = card.classList.contains('is-active') ? 'auto' : '0px';

    panel.addEventListener('transitionend', (ev) => {
      if (ev.propertyName === 'height' && card.classList.contains('is-active')) {
        panel.style.height = 'auto';
      }
    });

    btn.addEventListener('click', () => {
      const isAlreadyActive = card.classList.contains('is-active');
      deckCards.forEach((item) => {
        if (item !== card) closeCard(item);
      });
      if (isAlreadyActive) {
        closeCard(card);
      } else {
        openCard(card);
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
