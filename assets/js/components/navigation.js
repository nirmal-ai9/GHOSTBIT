(() => {
  const menu = document.querySelector('#menu');
  const links = document.querySelector('#links');
  const nav = menu.closest('nav');
  const setOpen = (open) => {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
  };
  menu.addEventListener('click', () => setOpen(!links.classList.contains('open')));
  links.addEventListener('click', () => setOpen(false));
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setOpen(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  matchMedia('(min-width: 801px)').addEventListener('change', () => setOpen(false));

  // Highlight the section under the middle of the screen; clear it when there is none.
  const visible = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => visible[e.isIntersecting ? 'add' : 'delete'](e.target.id));
    links.querySelectorAll('a').forEach((a) => a.classList.toggle('on', visible.has(a.hash.slice(1))));
  }, { rootMargin: '-40% 0px -55%' });
  document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
})();
