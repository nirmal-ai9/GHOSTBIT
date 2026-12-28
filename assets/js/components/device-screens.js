(() => {
  // Scale each preview page to fit its device frame.
  const fit = (screen) => {
    const frame = screen.firstElementChild;
    const width = Number(screen.dataset.w);
    const height = Number(screen.dataset.h);
    const scale = screen.clientWidth / width;
    Object.assign(frame.style, { width: width + 'px', height: height + 'px', transform: `scale(${scale})` });
    screen.style.height = height * scale + 'px';
  };
  const observer = new ResizeObserver((entries) => entries.forEach((e) => fit(e.target)));
  document.querySelectorAll('.screen').forEach((screen) => observer.observe(screen));
})();
