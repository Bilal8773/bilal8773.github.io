// Bilal Khurshid site: scroll reveal, header tone, copy buttons. No libraries.
document.documentElement.classList.add('js');

// reveal blocks once as they enter the screen
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// header turns dark-on-light once the hero has scrolled away, and back over the footer
const bar = document.querySelector('.top');
const hero = document.querySelector('.hero');
const foot = document.querySelector('.foot');
const tone = () => {
  const y = 40;
  const overHero = hero.getBoundingClientRect().bottom > y;
  const overFoot = foot.getBoundingClientRect().top < y;
  bar.classList.toggle('is-light', !overHero && !overFoot);
};
addEventListener('scroll', tone, { passive: true });
tone();

// copy an install command
document.querySelectorAll('.cmd').forEach((b) => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch { return; }
  const s = b.querySelector('span'); const t = s.textContent;
  b.classList.add('is-copied'); s.textContent = 'Copied';
  setTimeout(() => { b.classList.remove('is-copied'); s.textContent = t; }, 1600);
}));

const fine = matchMedia('(hover: hover) and (min-width: 821px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;

// 3D tilt on cards: rotate toward the pointer, glare follows it
if (fine) document.querySelectorAll('.card, .work').forEach((el) => {
  el.classList.add('tilt');
  const g = document.createElement('span'); g.className = 'glare'; el.appendChild(g);
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.classList.add('is-tilting');
    el.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * 9}deg) rotateY(${(x - 0.5) * 11}deg) translateZ(10px)`;
    el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
  });
  el.addEventListener('pointerleave', () => { el.classList.remove('is-tilting'); el.style.transform = ''; });
});

// hero depth: pointer and scroll move its layers by different amounts
const heroEl = document.querySelector('.hero');
if (fine) {
  heroEl.addEventListener('pointermove', (e) => {
    heroEl.style.setProperty('--px', (e.clientX / innerWidth - 0.5) * 2);
    heroEl.style.setProperty('--py', (e.clientY / innerHeight - 0.5) * 2);
  });
  addEventListener('scroll', () => { if (scrollY < innerHeight * 1.2) heroEl.style.setProperty('--sy', scrollY); }, { passive: true });
}

// instagram tile turns toward the pointer
const banner = document.querySelector('.banner');
if (fine && banner) {
  banner.addEventListener('pointermove', (e) => {
    const r = banner.getBoundingClientRect();
    banner.style.setProperty('--px', (e.clientX - r.left) / r.width - 0.5);
    banner.style.setProperty('--py', (e.clientY - r.top) / r.height - 0.5);
  });
  banner.addEventListener('pointerleave', () => { banner.style.setProperty('--px', 0); banner.style.setProperty('--py', 0); });
}

// footer wordmark: split into letters that lift as the pointer passes near them
const wm = document.querySelector('.wordmark--foot');
if (wm) {
  wm.innerHTML = [...wm.textContent].map((c) => c === ' ' ? '<span class="sp"> </span>' : `<span>${c}</span>`).join('');
  if (fine) {
    const letters = [...wm.querySelectorAll('span')];
    wm.addEventListener('pointermove', (e) => {
      for (const s of letters) {
        const r = s.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2)) / 140;
        s.style.setProperty('--lift', Math.max(0, 1 - d).toFixed(2));
      }
    });
    wm.addEventListener('pointerleave', () => letters.forEach((s) => s.style.setProperty('--lift', 0)));
  }
}

// skill demo player
(() => {
  const dlg = document.getElementById('demo-modal'); if (!dlg) return;
  const vid = dlg.querySelector('video');
  const close = () => { vid.pause(); vid.removeAttribute('src'); vid.load(); if (dlg.open) dlg.close(); };
  document.querySelectorAll('.demo-btn').forEach((b) => b.addEventListener('click', () => {
    vid.src = b.dataset.demo; dlg.showModal(); vid.play().catch(() => {});
  }));
  dlg.querySelector('.demo-modal__close').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => { vid.pause(); });
})();
