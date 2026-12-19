(() => {
  const nav = document.getElementById('site-nav');
  const menu = document.getElementById('more-sections');
  if (!nav || !menu) return;

  const button = nav.querySelector('button');
  const backToTop = document.getElementById('back-to-top');
  const sections = Array.from(nav.querySelectorAll('a'), link => ({
    link,
    target: document.getElementById(link.hash.slice(1))
  })).filter(section => section.target);

  // The theme moves links between the two lists and toggles the menu on click.
  const closeMenu = () => {
    menu.classList.add('hidden');
    button.classList.remove('close');
    button.setAttribute('aria-expanded', 'false');
  };
  let destination = location.hash;
  document.addEventListener('click', event => {
    if (button.contains(event.target)) {
      button.setAttribute('aria-expanded', String(!menu.classList.contains('hidden')));
      return;
    }
    const link = event.target.closest('#site-nav a');
    if (link) {
      destination = link.hash;
      updateNavigation();
    }
    if (!menu.classList.contains('hidden')) closeMenu();
  });
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
      closeMenu();
      button.focus();
    }
  });
  nav.addEventListener('focusout', event => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) closeMenu();
  });

  backToTop?.addEventListener('click', () => {
    destination = '';
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    sections[0]?.link.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  let current;
  function updateNavigation() {
    backToTop?.classList.toggle('is-visible', window.scrollY > 600);
    const top = nav.getBoundingClientRect().bottom + 24;
    let active = sections[0];
    for (const section of sections) {
      if (section.target.getBoundingClientRect().top <= top) active = section;
    }
    // At the bottom, several short sections may share the same scroll position.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
      active = sections.find(({ link, target }) =>
        link.hash === destination && target.getBoundingClientRect().top >= 0
      ) || sections[sections.length - 1];
    }
    if (active === current) return;
    if (current) current.link.removeAttribute('aria-current');
    if (active) active.link.setAttribute('aria-current', 'location');
    current = active;
  }

  // The theme restores only one hidden link per resize, even after a rotation.
  function fitMenu() {
    closeMenu();
    if (typeof window.updateNav === 'function') {
      let previousCount;
      do {
        previousCount = menu.childElementCount;
        window.updateNav();
      } while (menu.childElementCount < previousCount);
    }
    updateNavigation();
  }

  window.addEventListener('scroll', updateNavigation, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(fitMenu).observe(nav);
  else window.addEventListener('resize', fitMenu);
  window.addEventListener('load', fitMenu);
  updateNavigation();
})();
