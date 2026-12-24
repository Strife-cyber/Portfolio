/* Spotlight portfolio: shared behaviour for every page */

// Set your work email here. Until it is set, the contact button says so.
const EMAIL = 'dunamisjunior15@gmail.com';

{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.remove('no-js');

  // Header: solid background once scrolled, mobile menu
  const header = document.querySelector('header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const menu = document.querySelector('.menu');
  menu?.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () => {
    header.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
  }));

  // Count-up numbers: <span class="num" data-to="1.4" data-suffix="M" data-dec="1">
  const count = el => {
    const to = +el.dataset.to, dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = to.toFixed(dec) + suf; return; }
    const t0 = performance.now(), d = 1800;
    const f = t => {
      const q = Math.min(1, (t - t0) / d);
      el.textContent = (to * (1 - (1 - q) ** 3)).toFixed(dec) + suf;
      if (q < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };

  // Reveal on scroll
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    reveal.unobserve(e.target);
    e.target.querySelectorAll('[data-to]').forEach(count);
  }), { threshold: .15 });
  document.querySelectorAll('.rv').forEach(el => reveal.observe(el));

  // Phones that cycle through screens: <div class="ph fade" data-cycle>
  document.querySelectorAll('[data-cycle]').forEach(ph => {
    const imgs = ph.querySelectorAll('img');
    if (reduce || imgs.length < 2) return;
    let k = 0;
    setInterval(() => {
      imgs[k].classList.remove('on');
      k = (k + 1) % imgs.length;
      imgs[k].classList.add('on');
    }, +(ph.dataset.cycle || 2600));
  });

  // Scroll story: each .st step shows its screen in the sticky phone
  const steps = [...document.querySelectorAll('.steps .st')];
  const storyImgs = [...document.querySelectorAll('#story-phone img')];
  if (steps.length) {
    const storyObs = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const i = steps.indexOf(e.target);
      steps.forEach((s, j) => s.classList.toggle('act', j === i));
      storyImgs.forEach((m, j) => m.classList.toggle('on', j === i));
    }), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(s => storyObs.observe(s));
  }

  // Gallery tilt on pointer move
  document.querySelectorAll('[data-tilt]').forEach(gal => {
    const phones = [...gal.querySelectorAll('.ph')];
    gal.addEventListener('pointermove', e => {
      if (reduce) return;
      phones.forEach(p => {
        const r = p.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        p.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
      });
    });
    gal.addEventListener('pointerleave', () => phones.forEach(p => (p.style.transform = '')));
  });

  // Small grids (19 schemas)
  document.querySelectorAll('[data-cells]').forEach(g => {
    g.innerHTML = Array.from({ length: +g.dataset.cells }, (_, i) => `<i style="transition-delay:${i * 60}ms"></i>`).join('');
  });

  // Contact: email button and copy
  document.querySelectorAll('[data-email]').forEach(b => {
    if (EMAIL) {
      b.href = 'mailto:' + EMAIL;
      b.textContent = 'Email me';
    } else {
      b.removeAttribute('href');
      b.innerHTML = '<span class="todo">Add your email in scripts/main.js</span>';
    }
  });
  const copy = document.querySelector('[data-copy]');
  const msg = document.querySelector('.copied');
  copy?.addEventListener('click', async () => {
    if (!EMAIL) { msg.textContent = 'Add your email in scripts/main.js first.'; return; }
    try { await navigator.clipboard.writeText(EMAIL); msg.textContent = 'Copied ' + EMAIL; }
    catch { msg.textContent = EMAIL; }
  });

  document.querySelectorAll('[data-year]').forEach(y => (y.textContent = new Date().getFullYear()));
}
