/* ============================================
   HAFIZ J. JAMIRI — PORTFOLIO SCRIPTS
   Liquid Glass Terminal — Interactive Layer
============================================ */

/* ============================
   1. ANIMATED GRID CANVAS
============================ */
(function initGrid() {
  const canvas = document.getElementById('gridCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, dots = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildDots();
  }

  function buildDots() {
    dots = [];
    const spacing = 60;
    for (let x = 0; x < W; x += spacing) {
      for (let y = 0; y < H; y += spacing) {
        dots.push({ x, y, ox: x, oy: y, vx: 0, vy: 0, r: Math.random() * .8 + .4 });
      }
    }
  }

  let mx = -9999, my = -9999;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function draw(ts) {
    ctx.clearRect(0, 0, W, H);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(0,229,255,0.04)';
    ctx.lineWidth = .5;
    const spacing = 60;
    for (let x = 0; x <= W; x += spacing) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y <= H; y += spacing) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Animated glowing dots
    dots.forEach(d => {
      const dx = mx - d.ox, dy = my - d.oy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const force = Math.max(0, 1 - dist / 160);
      d.vx += (-dx / dist || 0) * force * 1.5;
      d.vy += (-dy / dist || 0) * force * 1.5;
      d.x = d.ox + d.vx;
      d.y = d.oy + d.vy;
      d.vx *= 0.82;
      d.vy *= 0.82;

      const glow = force > 0.05;
      ctx.beginPath();
      ctx.arc(d.x, d.y, glow ? d.r * 2.5 : d.r, 0, Math.PI * 2);
      ctx.fillStyle = glow ? `rgba(0,229,255,${.5 + force * .5})` : 'rgba(0,229,255,0.18)';
      if (glow) ctx.shadowBlur = 8, ctx.shadowColor = '#00e5ff';
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);
})();


/* ============================
   2. CUSTOM CURSOR
============================ */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let rx = 0, ry = 0;
  let tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    dot.style.left = tx + 'px';
    dot.style.top  = ty + 'px';
  });

  function animRing() {
    rx += (tx - rx) * 0.12;
    ry += (ty - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  document.querySelectorAll('a, button, .tech-bubble, .project-card, .contact-card').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
})();


/* ============================
   3. NAVBAR SCROLL EFFECT
============================ */
(function initNav() {
  const nav = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }
})();


/* ============================
   4. COUNTER ANIMATION
============================ */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');

  function animCount(el) {
    const target = +el.dataset.count;
    const dur = 1800;
    const step = Math.ceil(target / (dur / 16));
    let cur = 0;
    const interval = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = cur;
      if (cur >= target) clearInterval(interval);
    }, 16);
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animCount(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));
})();


/* ============================
   5. SKILL BAR ANIMATION
============================ */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('animated');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  fills.forEach(f => obs.observe(f));
})();


/* ============================
   6. SCROLL REVEAL
============================ */
(function initReveal() {
  const items = document.querySelectorAll(
    '.about-grid > *, .skills-column, .project-card, .contact-grid > *, .tl-card, .chip, .contact-card'
  );
  items.forEach(el => el.classList.add('reveal'));

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(el => obs.observe(el));

  // Timeline
  const tlItems = document.querySelectorAll('.timeline-item');
  const tlObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        tlObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  tlItems.forEach(el => tlObs.observe(el));
})();


/* ============================
   7. GLITCH EFFECT ON HERO NAME
============================ */
(function initGlitch() {
  const names = document.querySelectorAll('.name-line');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@!';

  names.forEach(el => {
    const orig = el.textContent;
    el.addEventListener('mouseenter', () => {
      let iter = 0;
      const iv = setInterval(() => {
        el.textContent = orig.split('').map((c, i) => {
          if (i < iter) return orig[i];
          if (c === ' ') return ' ';
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('');
        if (iter >= orig.length) clearInterval(iv);
        iter += .5;
      }, 30);
    });
  });
})();


/* ============================
   8. CONTACT FORM
============================ */
(function initForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.submit-btn span');
    btn.textContent = 'SENDING...';
    setTimeout(() => {
      btn.textContent = 'SEND MESSAGE';
      success.classList.add('show');
      form.reset();
      setTimeout(() => success.classList.remove('show'), 4000);
    }, 1200);
  });
})();


/* ============================
   9. ACTIVE NAV HIGHLIGHT
============================ */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 160) current = s.id;
    });
    links.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--cyan)' : '';
    });
  });
})();


/* ============================
   10. PARTICLE BURST ON CLICK
============================ */
(function initBurst() {
  document.addEventListener('click', e => {
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('div');
      p.style.cssText = `
        position:fixed;
        left:${e.clientX}px;
        top:${e.clientY}px;
        width:4px;height:4px;
        border-radius:50%;
        background:var(--cyan);
        pointer-events:none;
        z-index:9999;
        transform:translate(-50%,-50%);
        transition: all .6s ease-out;
      `;
      document.body.appendChild(p);
      const angle = (i / 8) * Math.PI * 2;
      const r = 30 + Math.random() * 30;
      requestAnimationFrame(() => {
        p.style.left = (e.clientX + Math.cos(angle) * r) + 'px';
        p.style.top  = (e.clientY + Math.sin(angle) * r) + 'px';
        p.style.opacity = '0';
        p.style.width = '2px';
        p.style.height = '2px';
      });
      setTimeout(() => p.remove(), 700);
    }
  });
})();