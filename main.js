/* ═══════════════════════════════════════════════════
   SURAYYA ASHMARI — script.js
   All interactivity: cursor, nav, scroll reveals,
   tilt, parallax, form, mobile menu
═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── 1. STICKY NAV ── */
  const nav = document.getElementById('nav');

  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('solid', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }


  /* ── 3. ACTIVE NAV LINKS ── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  function updateActiveLink() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 160) current = s.id;
    });
    navLinks.forEach(a => {
      const href = a.getAttribute('href');
      a.classList.toggle('active', href === '#' + current);
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();


  /* ── 4. MOBILE HAMBURGER MENU ── */
  const hamburger  = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    mobileMenu.querySelectorAll('.mm-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
      });
    });

    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
      }
    });
  }


  /* ── 5. SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    revealEls.forEach(el => revealObs.observe(el));
  } else {
    // Fallback — show everything immediately
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // Safety net: reveal anything still hidden after 2.5s (handles edge cases)
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      el.classList.add('visible');
    });
  }, 2500);


  /* ── 6. 3D TILT ON SKILL CARDS ── */
  const skillCards = document.querySelectorAll('.skill-card');

  skillCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-5px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .5s ease';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });


  /* ── 7. PARALLAX BLOBS IN HERO ── */
  const blob1 = document.querySelector('.hero-blob-1');
  const blob2 = document.querySelector('.hero-blob-2');

  if (blob1 && blob2) {
    document.addEventListener('mousemove', (e) => {
      const cx = (e.clientX / window.innerWidth  - 0.5);
      const cy = (e.clientY / window.innerHeight - 0.5);
      blob1.style.transform = `translate(${cx * 35}px, ${cy * 28}px) scale(1)`;
      blob2.style.transform = `translate(${cx * -22}px, ${cy * -18}px) scale(1)`;
    });
  }


  /* ── 8. EXPERIENCE DOT GLOW ── */
  const expRows = document.querySelectorAll('.exp-row');

  expRows.forEach(row => {
    const dot = row.querySelector('.exp-dot');
    if (!dot) return;
    row.addEventListener('mouseenter', () => dot.classList.add('active'));
    row.addEventListener('mouseleave', () => dot.classList.remove('active'));
  });


  /* ── 9. VOLUNTEER CARD STAGGER ── */
  const volCards = document.querySelectorAll('.vol-card');

  if ('IntersectionObserver' in window) {
    const volObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          volObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    volCards.forEach(el => volObs.observe(el));
  }


  /* ── 10. CONTACT FORM ── */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn      = contactForm.querySelector('.btn-submit');
      const btnText  = btn.querySelector('.btn-submit-text');
      const btnArrow = btn.querySelector('.btn-submit-arrow');

      btn.disabled     = true;
      btnText.textContent = 'Sending…';
      btnArrow.textContent = '⟳';
      btn.style.opacity = '.65';

      setTimeout(() => {
        btn.style.display = 'none';
        formSuccess.classList.add('show');
        contactForm.reset();
      }, 1400);
    });
  }


  /* ── 11. SMOOTH SCROLL FOR ALL # LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = nav ? nav.offsetHeight + 16 : 80;
      window.scrollTo({
        top: target.offsetTop - offset,
        behavior: 'smooth'
      });
    });
  });


  /* ── 12. MARQUEE PAUSE ON HOVER ── */
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', () => {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', () => {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }


  /* ── 13. SCROLL PROGRESS INDICATOR ── */
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  progressBar.style.cssText = `
    position: fixed; top: 0; left: 0; z-index: 9999;
    height: 2px; width: 0%;
    background: linear-gradient(90deg, #FDC3A1, #F57799);
    transition: width .1s linear;
    pointer-events: none;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct       = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }, { passive: true });

})();