/* ================================================================
   MAIN.JS
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAV ── */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('stuck', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── BURGER ── */
  const burger  = document.getElementById('burger');
  const drawer  = document.getElementById('drawer');
  burger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    burger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.querySelectorAll('.drawer-link').forEach(l =>
    l.addEventListener('click', () => {
      drawer.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
    })
  );

  /* ── CAROUSEL ── */
  const track   = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const fill    = document.getElementById('progressFill');
  const counterCurrent = document.getElementById('counterCurrent');
  const counterTotal   = document.getElementById('counterTotal');
  const slides  = document.querySelectorAll('.carousel-slide');
  const total   = slides.length;
  let   current = 0;
  let   timer   = null;
  let   dragStartX = 0;

  const pad = n => String(n + 1).padStart(2, '0');

  function goTo(idx) {
    current = ((idx % total) + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    fill.style.width = `${((current + 1) / total) * 100}%`;
    counterCurrent.textContent = pad(current);
    counterTotal.textContent   = pad(total - 1);
  }

  function autoNext() { goTo(current + 1); }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(autoNext, 5000);
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });

  /* Touch swipe */
  const wrap = document.getElementById('carouselWrap');
  wrap.addEventListener('touchstart', e => { dragStartX = e.touches[0].clientX; }, { passive: true });
  wrap.addEventListener('touchend',   e => {
    const d = dragStartX - e.changedTouches[0].clientX;
    if (Math.abs(d) > 50) { goTo(current + (d > 0 ? 1 : -1)); resetTimer(); }
  });

  /* Mouse drag */
  wrap.addEventListener('mousedown', e => { dragStartX = e.clientX; });
  wrap.addEventListener('mouseup',   e => {
    const d = dragStartX - e.clientX;
    if (Math.abs(d) > 60) { goTo(current + (d > 0 ? 1 : -1)); resetTimer(); }
  });

  goTo(0);
  resetTimer();

  /* ── SCROLL REVEAL ── */
  const io = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(() => el.classList.add('visible'), delay);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.dataset.delay = i * 80;
    io.observe(el);
  });

  /* Staggered tech cards */
  document.querySelectorAll('.tech-card').forEach((card, i) => {
    card.dataset.delay = i * 100;
  });

  /* ── ACTIVE NAV ── */
  const sections = document.querySelectorAll('section[id], footer[id]');
  const links    = document.querySelectorAll('.nav__links a');
  const linkIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => linkIO.observe(s));

  /* ── CURSOR GLOW (ThinkPad desktop) ── */
  if (window.matchMedia('(pointer: fine)').matches && window.innerWidth > 900) {
    const cursor = Object.assign(document.createElement('div'), {});
    cursor.style.cssText = `
      position:fixed;pointer-events:none;z-index:9999;
      width:320px;height:320px;border-radius:50%;
      background:radial-gradient(circle,rgba(184,146,42,0.05) 0%,transparent 65%);
      transform:translate(-50%,-50%);
      transition:left 0.2s ease,top 0.2s ease;
      mix-blend-mode:screen;
    `;
    document.body.appendChild(cursor);
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';
    }, { passive: true });
  }

});