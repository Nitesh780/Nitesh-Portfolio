/* ============================================================
   NITESH KUMAWAT — PORTFOLIO JS
   Vanilla JS · No dependencies except AOS
   ============================================================ */

'use strict';

/* ─── LOADER ─────────────────────────────────────────────── */
const loader = document.getElementById('loader');
document.body.classList.add('no-scroll');

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    startTyping();
    AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic', offset: 80 });
  }, 1900);
});

/* ─── CUSTOM CURSOR ──────────────────────────────────────── */
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursorDot) {
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  }
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  if (cursorRing) {
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
  }
  requestAnimationFrame(animateRing);
})();

// Add hover effect to interactive elements
document.querySelectorAll('a, button, .skill-tag, .glass-card, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing && cursorRing.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursorRing && cursorRing.classList.remove('hovering'));
});

/* ─── SCROLL PROGRESS + NAVBAR + BACK TO TOP ─────────────── */
const scrollBar  = document.getElementById('scroll-progress');
const navbar     = document.getElementById('main-nav');
const backToTop  = document.getElementById('back-to-top');
const navLinks   = document.querySelectorAll('.nav-link');
const sections   = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (scrollBar) scrollBar.style.width = progress + '%';

  // Navbar
  if (navbar) {
    navbar.classList.toggle('scrolled', scrollTop > 50);
  }

  // Back to top
  if (backToTop) {
    backToTop.classList.toggle('show', scrollTop > 500);
  }

  // Active nav link
  let current = '';
  sections.forEach(sec => {
    if (scrollTop >= sec.offsetTop - 130) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

/* ─── MOBILE NAV TOGGLE ──────────────────────────────────── */
const navToggle = document.getElementById('nav-toggle');
const navMenu   = document.getElementById('nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });
}

/* ─── BACK TO TOP ────────────────────────────────────────── */
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── SMOOTH SCROLL FOR ANCHORS ──────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || href === '#!') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── TYPING ANIMATION ───────────────────────────────────── */
const typingTexts = [
  'Full-Stack Applications.',
  'AI-Powered Systems.',
  'Web3 Solutions.',
  'Scalable Architectures.',
  'Intelligent Algorithms.'
];

let textIdx   = 0;
let charIdx   = 0;
let deleting  = false;
let typingEl  = null;

function startTyping() {
  typingEl = document.getElementById('typed-text');
  if (!typingEl) return;
  typeChar();
}

function typeChar() {
  const current = typingTexts[textIdx];
  if (!deleting) {
    typingEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeChar, 2200);
      return;
    }
  } else {
    typingEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      textIdx = (textIdx + 1) % typingTexts.length;
    }
  }
  setTimeout(typeChar, deleting ? 55 : 100);
}

/* ─── FOOTER YEAR ────────────────────────────────────────── */
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ─── CONTACT FORM ───────────────────────────────────────── */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    btn.disabled = true;
    btn.style.background = 'linear-gradient(135deg, #00ff88, #00d4ff)';
    // TODO: Connect to EmailJS / Formspree / custom backend
    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
      btn.style.background = '';
      contactForm.reset();
    }, 3500);
  });
}

/* ─── INTERSECTION OBSERVER: subtle entrance ──────────────── */
const fadeEls = document.querySelectorAll('.achieve-item, .lead-card, .cp-card');
const fadeObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = (i * 0.06) + 's';
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObs.observe(el);
});
