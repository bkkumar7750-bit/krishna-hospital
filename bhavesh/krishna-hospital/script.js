/* ============================================================
   KRISHNA HOSPITAL – Premium Script v4.0
   Animations: CSS + Intersection Observer (no libraries)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ════════════════════════════════════════════
     SCROLL PROGRESS BAR
  ════════════════════════════════════════════ */
  const prog = document.createElement('div');
  prog.id = 'scroll-progress';
  document.body.prepend(prog);
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    prog.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });

  /* ════════════════════════════════════════════
     LANGUAGE TOGGLE
  ════════════════════════════════════════════ */
  const langBtns = document.querySelectorAll('.lang-btn');
  function setLang(lang) {
    document.body.classList.toggle('hindi-mode', lang === 'hi');
    langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    localStorage.setItem('kh-lang', lang);
  }
  langBtns.forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.lang)));
  setLang(localStorage.getItem('kh-lang') || 'en');

  /* ════════════════════════════════════════════
     STICKY HEADER SHADOW
  ════════════════════════════════════════════ */
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  /* ════════════════════════════════════════════
     MOBILE NAV — smooth open/close
  ════════════════════════════════════════════ */
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('header nav');
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
    }));
    // Close on outside click
    document.addEventListener('click', e => {
      if (!header.contains(e.target)) {
        nav.classList.remove('open');
        hamburger.classList.remove('open');
      }
    });
  }

  /* ════════════════════════════════════════════
     ACTIVE NAV LINK
  ════════════════════════════════════════════ */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav ul li a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* ════════════════════════════════════════════
     FAQ ACCORDION
  ════════════════════════════════════════════ */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen = btn.classList.contains('open');
      document.querySelectorAll('.faq-q').forEach(b => b.classList.remove('open'));
      document.querySelectorAll('.faq-a').forEach(a => { a.classList.remove('open'); });
      if (!isOpen) {
        btn.classList.add('open');
        btn.nextElementSibling.classList.add('open');
      }
    });
  });

  /* ════════════════════════════════════════════
     APPOINTMENT FORM
  ════════════════════════════════════════════ */
  const apptForm = document.getElementById('appt-form');
  const apptSuccess = document.getElementById('appt-success');
  if (apptForm && apptSuccess) {
    apptForm.addEventListener('submit', e => {
      e.preventDefault();
      apptForm.style.display = 'none';
      apptSuccess.classList.add('show');
    });
  }

  /* ════════════════════════════════════════════
     SCROLL REVEAL — Intersection Observer
  ════════════════════════════════════════════ */
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduced) {
    // 1. Generic .fade-up (legacy)
    const fadeObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); }
      });
    }, { threshold: 0.07 });

    document.querySelectorAll(
      '.svc-card, .doc-card, .why-card, .dept-card, .spl-card, .faq-item, .info-card, .contact-card, .doc-slide'
    ).forEach(el => { el.classList.add('fade-up'); fadeObs.observe(el); });

    // 2. .reveal elements (new system)
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

    // 3. Stagger children inside containers
    const staggerObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const items = e.target.querySelectorAll(':scope > .reveal, :scope > li, :scope > .tl-item');
          items.forEach((item, i) => {
            setTimeout(() => item.classList.add('in-view'), i * 80);
          });
          staggerObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.05 });

    document.querySelectorAll('.stagger-children').forEach(el => staggerObs.observe(el));

    // 4. Section headings slide-right
    const headingObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          headingObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section-title, .section-tag, .cta-title, .emg-title').forEach(el => {
      if (!el.closest('.hero')) { // skip hero (already animated by CSS)
        el.classList.add('reveal', 'reveal-right');
        headingObs.observe(el);
      }
    });

    // 5. About grid, founder card, timeline
    document.querySelectorAll(
      '.about-grid, .founder-card, .helpdesk-box, .helpdesk-box > *, .info-scheme-grid'
    ).forEach(el => {
      el.classList.add('reveal', 'reveal-up');
      revealObs.observe(el);
    });

    // 6. Scheme cards
    document.querySelectorAll('.scheme-card').forEach((el, i) => {
      el.classList.add('reveal', 'reveal-up', `reveal-d${Math.min(i + 1, 6)}`);
      revealObs.observe(el);
    });

    // 7. Timeline items — alternating left/right
    document.querySelectorAll('.tl-item').forEach((el, i) => {
      el.classList.add('reveal', i % 2 === 0 ? 'reveal-right' : 'reveal-left');
      revealObs.observe(el);
    });

    // 8. Step items — staggered
    document.querySelectorAll('.step-item').forEach((el, i) => {
      el.classList.add('reveal', 'reveal-up', `reveal-d${Math.min(i + 1, 6)}`);
      revealObs.observe(el);
    });

    // 9. Facility + dept history cards — staggered
    document.querySelectorAll('.facility-card, .dept-hist-card, .info-scheme-card, .doc-item, .sch-point').forEach((el, i) => {
      el.classList.add('reveal', 'reveal-up', `reveal-d${(i % 4) + 1}`);
      revealObs.observe(el);
    });

    // 10. Footer columns
    document.querySelectorAll('.footer-grid > div').forEach((el, i) => {
      el.classList.add('reveal', 'reveal-up', `reveal-d${i + 1}`);
      revealObs.observe(el);
    });

    // 11. CTA sections
    document.querySelectorAll('.cta-sec > .container, .emergency-sec > .container').forEach(el => {
      el.classList.add('reveal', 'reveal-scale');
      revealObs.observe(el);
    });
  }

  /* ════════════════════════════════════════════
     SMOOTH SCROLL
  ════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  /* ════════════════════════════════════════════
     DOCTOR SLIDER (Homepage)
  ════════════════════════════════════════════ */
  (function() {
    const viewport = document.querySelector('.doc-slider-viewport');
    const track    = document.getElementById('docTrack');
    const prevBtn  = document.getElementById('docPrev');
    const nextBtn  = document.getElementById('docNext');
    const dotsWrap = document.getElementById('docDots');
    if (!track || !prevBtn || !nextBtn) return;

    const slides = Array.from(track.querySelectorAll('.doc-slide'));
    const total  = slides.length;
    let current  = 0;

    function vc() {
      if (window.innerWidth <= 600)  return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      const pages = Math.ceil(total / vc());
      for (let i = 0; i < pages; i++) {
        const d = document.createElement('button');
        d.className = 'doc-dot' + (i === 0 ? ' active' : '');
        d.setAttribute('aria-label', 'Page ' + (i + 1));
        d.addEventListener('click', () => goTo(i * vc()));
        dotsWrap.appendChild(d);
      }
    }

    function updateDots() {
      if (!dotsWrap) return;
      const page = Math.floor(current / vc());
      dotsWrap.querySelectorAll('.doc-dot').forEach((d, i) => d.classList.toggle('active', i === page));
    }

    function goTo(idx) {
      const v = vc();
      current = Math.max(0, Math.min(idx, total - v));
      const slideW = slides[0].offsetWidth + 20;
      track.style.transform = `translateX(-${current * slideW}px)`;
      prevBtn.disabled = current === 0;
      nextBtn.disabled = current >= total - v;
      prevBtn.style.opacity = current === 0 ? '.35' : '1';
      nextBtn.style.opacity = current >= total - v ? '.35' : '1';
      updateDots();
    }

    prevBtn.addEventListener('click', () => goTo(current - vc()));
    nextBtn.addEventListener('click', () => goTo(current + vc()));

    let timer = setInterval(() => {
      const v = vc();
      goTo(current + v >= total ? 0 : current + v);
    }, 3000);

    if (viewport) {
      viewport.addEventListener('mouseenter', () => clearInterval(timer));
      viewport.addEventListener('mouseleave', () => {
        timer = setInterval(() => {
          const v = vc();
          goTo(current + v >= total ? 0 : current + v);
        }, 3000);
      });
    }

    let sx = 0;
    track.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend',   e => {
      const diff = sx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) diff > 0 ? goTo(current + vc()) : goTo(current - vc());
    }, { passive: true });

    buildDots();
    goTo(0);
    window.addEventListener('resize', () => { buildDots(); goTo(0); });
  })();

  /* ════════════════════════════════════════════
     INSTAGRAM SLIDER
  ════════════════════════════════════════════ */
  (function() {
    const track   = document.getElementById('instaTrack');
    const prevBtn = document.getElementById('instaPrev');
    const nextBtn = document.getElementById('instaNext');
    const dotsWrap= document.getElementById('instaDots');
    if (!track || !prevBtn || !nextBtn) return;

    const slides = Array.from(track.querySelectorAll('.insta-slide'));
    if (!slides.length) return;

    function visibleCount() {
      if (window.innerWidth <= 600)  return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    let current = 0;
    const total = slides.length;

    function buildDots() {
      dotsWrap.innerHTML = '';
      for (let i = 0; i < Math.ceil(total / visibleCount()); i++) {
        const d = document.createElement('button');
        d.className = 'insta-dot' + (i === 0 ? ' active' : '');
        d.setAttribute('aria-label', 'Page ' + (i+1));
        d.addEventListener('click', () => goTo(i * visibleCount()));
        dotsWrap.appendChild(d);
      }
    }

    function updateDots() {
      const page = Math.floor(current / visibleCount());
      dotsWrap.querySelectorAll('.insta-dot').forEach((d, i) => d.classList.toggle('active', i === page));
    }

    function goTo(index) {
      const vc = visibleCount();
      current = Math.max(0, Math.min(index, total - vc));
      const slideWidth = slides[0].offsetWidth + 16;
      track.style.transform = `translateX(-${current * slideWidth}px)`;
      prevBtn.disabled = current === 0;
      nextBtn.disabled = current >= total - vc;
      prevBtn.style.opacity = current === 0 ? '.4' : '1';
      nextBtn.style.opacity = current >= total - vc ? '.4' : '1';
      updateDots();
    }

    track.style.transform = 'translateX(0)';
    track.style.transition = 'transform .4s cubic-bezier(.22,.61,.36,1)';
    track.style.overflow   = 'visible';
    track.parentElement.style.overflow = 'hidden';

    prevBtn.addEventListener('click', () => goTo(current - visibleCount()));
    nextBtn.addEventListener('click', () => goTo(current + visibleCount()));

    let timer = setInterval(() => {
      const vc = visibleCount();
      if (current + vc >= total) goTo(0);
      else goTo(current + vc);
    }, 4000);

    track.addEventListener('mouseenter', () => clearInterval(timer));
    track.addEventListener('mouseleave', () => {
      timer = setInterval(() => {
        const vc = visibleCount();
        if (current + vc >= total) goTo(0);
        else goTo(current + vc);
      }, 4000);
    });

    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, {passive:true});
    track.addEventListener('touchend',   e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) diff > 0 ? goTo(current + visibleCount()) : goTo(current - visibleCount());
    }, {passive:true});

    buildDots();
    goTo(0);
    window.addEventListener('resize', () => { buildDots(); goTo(0); });
  })();

  /* ════════════════════════════════════════════
     BUTTON RIPPLE (click feedback)
  ════════════════════════════════════════════ */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect   = this.getBoundingClientRect();
        const size   = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
          position:absolute;
          width:${size}px; height:${size}px;
          border-radius:50%;
          background:rgba(255,255,255,.25);
          transform:scale(0);
          left:${e.clientX - rect.left - size/2}px;
          top:${e.clientY - rect.top  - size/2}px;
          animation:rippleAnim .55s ease forwards;
          pointer-events:none;
          z-index:10;
        `;
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    });

    // Add ripple keyframe dynamically
    if (!document.getElementById('ripple-style')) {
      const s = document.createElement('style');
      s.id = 'ripple-style';
      s.textContent = `@keyframes rippleAnim{to{transform:scale(2.5);opacity:0}}`;
      document.head.appendChild(s);
    }
  }

  /* ════════════════════════════════════════════
     IMAGE LAZY LOAD — fade in on load
  ════════════════════════════════════════════ */
  document.querySelectorAll('img[src]').forEach(img => {
    if (img.complete) return;
    img.style.opacity = '0';
    img.style.transition = 'opacity .4s ease';
    img.addEventListener('load', () => { img.style.opacity = '1'; });
  });

});
