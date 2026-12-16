(() => {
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

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && window.gsap) {
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    document.querySelectorAll('[data-reveal]').forEach((el, idx) => {
      if (idx < 2) {
        window.gsap.from(el, {
          y: 14,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform'
        });
        return;
      }
      window.gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: 0.52,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: window.ScrollTrigger
          ? { trigger: el, start: 'top 92%', once: true }
          : undefined
      });
    });
  }
})();
