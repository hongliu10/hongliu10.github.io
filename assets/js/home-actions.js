(() => {
  const toggle = document.querySelector('.news-toggle');
  const olderNews = Array.from(document.querySelectorAll('#news-list > ul > li')).slice(5);

  if (toggle && olderNews.length) {
    const label = toggle.querySelector('span');
    function setExpanded(expanded) {
      for (const item of olderNews) item.hidden = !expanded;
      toggle.setAttribute('aria-expanded', String(expanded));
      label.textContent = expanded ? 'Show less' : 'View all news';
    }

    setExpanded(false);
    toggle.hidden = false;
    toggle.addEventListener('click', event => {
      const expand = toggle.getAttribute('aria-expanded') === 'false';
      setExpanded(expand);
      // Newly revealed links precede the button in the tab order.
      if (expand && event.detail === 0) {
        olderNews[0].querySelector('a')?.focus({ preventScroll: true });
      }
      const target = expand ? olderNews[0] : document.getElementById('news');
      target.scrollIntoView({ block: 'nearest' });
    });
  }

  for (const copy of document.querySelectorAll('.copy-email')) {
    const address = copy.closest('li').querySelector('.email-address');
    if (!address) continue;

    const label = copy.getAttribute('aria-label');
    let resetTimer;
    function setCopied(copied) {
      copy.classList.toggle('is-copied', copied);
      copy.setAttribute('aria-label', copied ? 'Email address copied' : label);
    }

    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
      } catch {
        setCopied(false);
        window.getSelection()?.selectAllChildren(address);
        return;
      }
      clearTimeout(resetTimer);
      setCopied(true);
      resetTimer = setTimeout(() => setCopied(false), 1500);
    });
  }
})();
