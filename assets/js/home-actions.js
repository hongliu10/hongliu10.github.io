(() => {
  function setupListToggle(toggle, extraItems, headingId, moreLabel) {
    if (!toggle || !extraItems.length) return;

    const label = toggle.querySelector('span');
    const heading = document.getElementById(headingId);
    const linkedItem = () => extraItems.find(item => item.id && `#${item.id}` === location.hash);

    function setExpanded(expanded) {
      for (const item of extraItems) item.hidden = !expanded;
      toggle.setAttribute('aria-expanded', String(expanded));
      label.textContent = expanded ? 'Show less' : moreLabel;
    }

    // Keep direct links to papers working on page load and during navigation.
    setExpanded(Boolean(linkedItem()));
    toggle.hidden = false;
    window.addEventListener('hashchange', () => {
      const item = linkedItem();
      if (!item?.hidden) return;
      setExpanded(true);
      item.scrollIntoView();
    });

    toggle.addEventListener('click', event => {
      const expand = toggle.getAttribute('aria-expanded') === 'false';
      setExpanded(expand);
      if (expand) {
        // Newly revealed links precede the button in the tab order.
        if (event.detail === 0) extraItems[0].querySelector('a')?.focus({ preventScroll: true });
        extraItems[0].scrollIntoView({ block: 'nearest' });
        return;
      }

      if (linkedItem()) history.replaceState(history.state, '', `#${headingId}`);
      if (event.detail === 0) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      const smooth = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      heading.scrollIntoView({ block: 'nearest', behavior: smooth ? 'smooth' : 'auto' });
    });
  }

  const olderNews = Array.from(document.querySelectorAll('#news-list > ul > li')).slice(5);
  setupListToggle(document.querySelector('.news-toggle'), olderNews, 'news', 'View all news');

  // Keep the full list in publication order, even when the highlighted papers are not consecutive.
  const papers = Array.from(document.querySelectorAll('#publications-list > .paper-box'));
  const featured = papers.filter(paper => ['first', 'co-first'].includes(paper.dataset.authorRole)).slice(0, 5);
  const morePapers = papers.filter(paper => !featured.includes(paper));
  setupListToggle(document.querySelector('.publications-toggle'), morePapers, 'selected-publications', 'Show more publications');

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
