(() => {
  const lens = document.querySelector('.lens');
  let position = 65; // percent, so it survives window resizing
  const set = (value) => {
    position = Math.min(100, Math.max(0, value));
    lens.style.setProperty('--mx', position + '%');
  };
  const follow = (e) => {
    const box = lens.getBoundingClientRect();
    set(((e.clientX - box.left) / box.width) * 100);
  };
  lens.addEventListener('pointermove', follow);
  lens.addEventListener('pointerdown', follow);
  lens.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: -5, ArrowRight: 5 }[e.key];
    if (step) { e.preventDefault(); set(position + step); }
  });
})();
