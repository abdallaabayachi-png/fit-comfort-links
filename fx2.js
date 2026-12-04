(() => {
  document.querySelectorAll('.logo-window, a:has(.shop-copy), .platform, .utility')
    .forEach((el, i) => { el.style.setProperty('--i', i); el.classList.add('fx-in'); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const g = document.createElement('div');
  g.className = 'fx-glow';
  document.body.appendChild(g);
  let x = innerWidth / 2, y = innerHeight / 3, tx = x, ty = y;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  (function loop() {
    x += (tx - x) * .08; y += (ty - y) * .08;
    g.style.transform = `translate3d(${x - 300}px,${y - 300}px,0)`;
    requestAnimationFrame(loop);
  })();
})();

(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('a, button, [role="button"], [role="tab"]')) return;
    const r = document.createElement('span');
    r.className = 'fx-touch';
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    document.body.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
  }, { passive: true });
})();
