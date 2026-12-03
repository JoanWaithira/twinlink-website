// Christmas season (see components/Season.astro). Runs only when <html data-season="christmas">.
const root = document.documentElement;

if (root.dataset.season === 'christmas') {
  const now = new Date();
  const key = `xmas-strip-closed-${now.getFullYear()}`;

  // Greeting strip: the coming year, and closing it is remembered for this season.
  const strip = document.querySelector<HTMLElement>('[data-xmas-strip]');
  const year = strip?.querySelector('[data-xmas-year]');
  if (year) year.textContent = String(now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear());
  try { if (localStorage.getItem(key) === '1') strip?.setAttribute('hidden', ''); } catch {}
  strip?.querySelector('[data-xmas-close]')?.addEventListener('click', () => {
    strip.setAttribute('hidden', '');
    try { localStorage.setItem(key, '1'); } catch {}
  });

  // String lights along the top of the footer.
  const footer = document.querySelector('footer');
  if (footer) {
    const colours = ['#f5c451', '#d42e3f', '#22d37a', '#7cc4ff'];
    const lights = document.createElement('div');
    lights.className = 'xmas-lights';
    lights.setAttribute('aria-hidden', 'true');
    const n = Math.max(8, Math.round(window.innerWidth / 70));
    lights.innerHTML = `<div class="xmas-lights__wire"></div><div class="xmas-lights__bulbs">${Array.from({ length: n }, (_, i) =>
      `<i style="--c:${colours[i % colours.length]};--d:${((i * 0.37) % 2.4).toFixed(2)}s"></i>`).join('')}</div>`;
    footer.prepend(lights);
  }

  // Light snow over the top of the page: the home film and the page headers. Never with reduced motion.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll<HTMLElement>('.hero, .phead, .gh-head').forEach((host) => {
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      const canvas = document.createElement('canvas');
      canvas.className = 'xmas-snow';
      canvas.setAttribute('aria-hidden', 'true');
      host.prepend(canvas);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const dark = host.classList.contains('hero') || host.classList.contains('gh-head');
      let w = 0, h = 0, dpr = 1, flakes: { x: number; y: number; r: number; s: number; d: number; o: number }[] = [];
      const size = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = host.clientWidth; h = host.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.round(Math.min(110, (w * h) / 9000));
        flakes = Array.from({ length: count }, () => ({
          x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2.2,
          s: 0.25 + Math.random() * 0.7, d: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.5,
        }));
      };
      size();
      new ResizeObserver(size).observe(host);
      let visible = true;
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
      const colour = dark ? '255,255,255' : '13,45,99';
      const tick = () => {
        requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        ctx.clearRect(0, 0, w, h);
        for (const f of flakes) {
          f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.35;
          if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${colour},${dark ? f.o : f.o * 0.35})`; ctx.fill();
        }
      };
      tick();
    });
  }
}
