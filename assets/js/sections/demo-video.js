(() => {
  const video = document.querySelector('video');
  document.querySelectorAll('[data-t]').forEach((button) => {
    button.addEventListener('click', () => {
      video.currentTime = Number(button.dataset.t);
      video.play().catch(() => {});
    });
  });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.autoplay = false;
    video.pause();
  }
})();
