(() => {
  const nav = document.getElementById('site-nav');
  const menu = document.getElementById('more-sections');
  if (!nav || !menu) return;

  const button = nav.querySelector('button');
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
      highlightSection();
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

  // At the bottom, several short sections may share the same scroll position.
  let current;
  function highlightSection() {
    const top = nav.getBoundingClientRect().bottom + 24;
    let active = sections[0];
    for (const section of sections) {
      if (section.target.getBoundingClientRect().top <= top) active = section;
    }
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
    highlightSection();
  }

  window.addEventListener('scroll', highlightSection, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(fitMenu).observe(nav);
  else window.addEventListener('resize', fitMenu);
  window.addEventListener('load', fitMenu);
  highlightSection();
})();
