/* =========================================
   Infinite IT Institute - Main JavaScript
   ========================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ── Navbar scroll effect ── */
  const navbar = document.querySelector('.navbar');
  const handleNavScroll = () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll();

  /* ── Active nav link ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Mobile menu ── */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileClose = document.querySelector('.mobile-nav-close');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
    if (mobileClose) mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
  }

  /* ── Scroll Reveal ── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  /* ── Animated Counters ── */
  const counters = document.querySelectorAll('.counter-num[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        let start = 0;
        const duration = 2000;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) {
            el.textContent = target + suffix;
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(start) + suffix;
          }
        }, 16);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  /* ── Testimonial Slider ── */
  const track = document.querySelector('.testimonials-track');
  const dots = document.querySelectorAll('.testi-dot');
  const prevBtn = document.querySelector('.testi-prev');
  const nextBtn = document.querySelector('.testi-next');

  if (track) {
    let current = 0;
    const cards = track.querySelectorAll('.testimonial-card');
    const total = cards.length;
    let perView = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;

    const maxSlide = () => Math.max(0, total - perView);

    const goTo = (idx) => {
      current = Math.min(Math.max(idx, 0), maxSlide());
      const cardWidth = cards[0].offsetWidth + 24;
      track.style.transform = `translateX(-${current * cardWidth}px)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };

    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

    // Auto-play
    let autoInterval = setInterval(() => goTo(current + 1 > maxSlide() ? 0 : current + 1), 4000);

    track.addEventListener('mouseenter', () => clearInterval(autoInterval));
    track.addEventListener('mouseleave', () => {
      autoInterval = setInterval(() => goTo(current + 1 > maxSlide() ? 0 : current + 1), 4000);
    });

    window.addEventListener('resize', () => {
      perView = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
      goTo(0);
    });
  }

  /* ── Gallery Lightbox ── */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');

  if (galleryItems.length && lightbox) {
    const lbContent = lightbox.querySelector('.lightbox-content');
    const lbTitle = lightbox.querySelector('.lightbox-title');
    const lbDesc = lightbox.querySelector('.lightbox-desc');
    const lbClose = lightbox.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const emoji = item.querySelector('.gallery-thumb').textContent.trim();
        const bgClass = item.querySelector('.gallery-thumb').className;
        const title = item.querySelector('.gallery-overlay h4')?.textContent || '';
        const desc = item.querySelector('.gallery-overlay p')?.textContent || '';

        lbContent.className = 'lightbox-content ' + bgClass.replace('gallery-thumb', '').trim();
        lbContent.textContent = emoji;
        if (lbTitle) lbTitle.textContent = title;
        if (lbDesc) lbDesc.textContent = desc;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLb = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    if (lbClose) lbClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  }

  /* ── Gallery Filter ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.gallery-item').forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* ── Contact Form Validation ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const validate = (field) => {
      const val = field.value.trim();
      const err = field.nextElementSibling;
      let valid = true;

      if (field.required && !val) {
        field.classList.add('error');
        if (err) { err.textContent = 'This field is required.'; err.style.display = 'block'; }
        valid = false;
      } else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        field.classList.add('error');
        if (err) { err.textContent = 'Enter a valid email address.'; err.style.display = 'block'; }
        valid = false;
      } else {
        field.classList.remove('error');
        if (err) err.style.display = 'none';
      }
      return valid;
    };

    contactForm.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('blur', () => validate(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validate(field);
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let allValid = true;
      contactForm.querySelectorAll('input[required], textarea[required]').forEach(field => {
        if (!validate(field)) allValid = false;
      });
      if (allValid) {
        const btn = contactForm.querySelector('.form-submit');
        btn.textContent = 'Sending...';
        btn.disabled = true;
        setTimeout(() => {
          contactForm.style.display = 'none';
          document.getElementById('formSuccess').style.display = 'block';
        }, 1500);
      }
    });
  }

  /* ── Back to Top ── */
  const btt = document.querySelector('.back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 400);
    });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
