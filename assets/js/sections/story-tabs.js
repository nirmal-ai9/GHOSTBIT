(() => {
  const tabs = [...document.querySelectorAll('[data-s]')];
  const panes = document.querySelectorAll('.pane');
  const select = (index) => {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === index);
      tab.tabIndex = i === index ? 0 : -1;
      panes[i].hidden = i !== index;
    });
  };
  tabs.forEach((tab, i) => {
    tab.id = 'tab-' + i;
    panes[i].id = 'pane-' + i;
    tab.setAttribute('aria-controls', panes[i].id);
    panes[i].setAttribute('role', 'tabpanel');
    panes[i].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = (i + step + tabs.length) % tabs.length;
      select(next);
      tabs[next].focus();
    });
  });
  select(0);
})();
