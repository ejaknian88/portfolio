/* ============================================
   PORTFOLIO LANDING — JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ——— LOADER SCREEN ———
  const loaderOverlay = document.getElementById('loader-overlay');
  const loaderBar = document.getElementById('loader-bar');
  const loaderDots = document.getElementById('loader-dots');
  let loaderProgress = 0;
  let dotCount = 0;

  // Animate dots
  const dotInterval = setInterval(() => {
    dotCount = (dotCount + 1) % 4;
    loaderDots.textContent = '.'.repeat(dotCount);
  }, 400);

  // Animate progress bar
  const loaderInterval = setInterval(() => {
    loaderProgress += Math.random() * 15 + 5;
    if (loaderProgress >= 100) {
      loaderProgress = 100;
      loaderBar.style.width = '100%';
      clearInterval(loaderInterval);
      clearInterval(dotInterval);
      setTimeout(() => {
        loaderOverlay.classList.add('hidden');
        document.body.style.overflow = '';
      }, 400);
    } else {
      loaderBar.style.width = loaderProgress + '%';
    }
  }, 200);

  // Prevent scroll during loading
  document.body.style.overflow = 'hidden';

  // ——— BACK TO TOP ———
  const backToTopBtn = document.getElementById('back-to-top');

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ——— PARTICLES BACKGROUND ———
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`;
      ctx.fill();
    }
  }

  function initParticles() {
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124, 58, 237, ${0.06 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    animFrame = requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();

  // ——— NAVBAR SCROLL ———
  const navbar = document.getElementById('navbar');
  const scrollIndicator = document.getElementById('scroll-indicator');

  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (scrollIndicator) {
      scrollIndicator.style.opacity = window.scrollY > 200 ? '0' : '';
    }
    // Back to top visibility
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', handleNavScroll);

  // ——— ACTIVE NAV LINK ———
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', setActiveLink);

  // ——— HAMBURGER MENU ———
  const hamburger = document.getElementById('nav-hamburger');
  const navLinksContainer = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksContainer.classList.remove('open');
    });
  });

  // ——— TYPING EFFECT ———
  const typingEl = document.getElementById('hero-typing');
  const phrasesEN = [
    'Full-Stack Developer',
    'UI/UX Enthusiast',
    'Problem Solver',
    'Open Source Contributor',
    'Clean Code Advocate'
  ];
  const phrasesID = [
    'Full-Stack Developer',
    'Penggemar UI/UX',
    'Pemecah Masalah',
    'Kontributor Open Source',
    'Pecinta Clean Code'
  ];

  let currentLang = 'en';
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimeout;

  function getPhrases() {
    return currentLang === 'en' ? phrasesEN : phrasesID;
  }

  function typeEffect() {
    const phrases = getPhrases();
    const currentPhrase = phrases[phraseIndex % phrases.length];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingEl.textContent = currentPhrase.substring(0, charIndex);

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex++;
      delay = 500;
    }

    typingTimeout = setTimeout(typeEffect, delay);
  }
  typeEffect();

  // ——— COUNTER ANIMATION ———
  const statNumbers = document.querySelectorAll('.stat-number');
  let counterDone = false;

  function animateCounters() {
    if (counterDone) return;
    statNumbers.forEach(num => {
      const target = parseInt(num.dataset.count, 10);
      const duration = 1500;
      const step = target / (duration / 16);
      let current = 0;
      const counter = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(counter);
        }
        num.textContent = Math.floor(current);
      }, 16);
    });
    counterDone = true;
  }

  // Trigger counter when hero is visible
  const heroObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        heroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const heroSection = document.getElementById('hero');
  if (heroSection) heroObserver.observe(heroSection);

  // ——— SCROLL REVEAL ———
  const revealElements = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ——— SKILL BARS ———
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const percent = bar.dataset.percent;
        bar.style.width = percent + '%';
        bar.classList.add('animated');
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ——— TESTIMONIAL CAROUSEL ———
  const track = document.getElementById('testimonials-track');
  const cards = track.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('testi-dots');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');
  let currentSlide = 0;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = `testi-dot${i === 0 ? ' active' : ''}`;
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    currentSlide = index;
    track.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsContainer.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + cards.length) % cards.length;
    goToSlide(currentSlide);
  });

  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % cards.length;
    goToSlide(currentSlide);
  });

  // Auto-slide every 5s
  let autoSlide = setInterval(() => {
    currentSlide = (currentSlide + 1) % cards.length;
    goToSlide(currentSlide);
  }, 5000);

  // Pause auto-slide on hover
  track.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => {
      currentSlide = (currentSlide + 1) % cards.length;
      goToSlide(currentSlide);
    }, 5000);
  });

  // ——— LANGUAGE TOGGLE ———
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');

  function switchLang(lang) {
    currentLang = lang;
    langLabel.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-en]').forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text) {
        if (el.tagName === 'A' || el.tagName === 'BUTTON') {
          // If it has child <span>, update that
          const span = el.querySelector('span');
          if (span && !span.classList.contains('logo-bracket')) {
            span.textContent = text;
          } else if (!el.querySelector('i')) {
            el.textContent = text;
          } else {
            // Has icon, update text node
            const textNode = Array.from(el.childNodes).find(n => n.nodeType === 3 && n.textContent.trim());
            if (textNode) textNode.textContent = text;
            else {
              const sp = el.querySelector('span');
              if (sp) sp.textContent = text;
            }
          }
        } else {
          el.textContent = text;
        }
      }
    });

    // Reset typing
    clearTimeout(typingTimeout);
    phraseIndex = 0;
    charIndex = 0;
    isDeleting = false;
    typingEl.textContent = '';
    typeEffect();
  }

  langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'id' : 'en';
    switchLang(newLang);
  });

  // ——— SMOOTH SCROLL FOR ANCHOR LINKS ———
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    if (anchor.id === 'btn-whatsapp') return;
    anchor.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ——— ORDER MODAL ———
  const orderModal = document.getElementById('order-modal');
  const modalClose = document.getElementById('modal-close');
  const modalProductName = document.getElementById('modal-product-name');
  const modalPrice = document.getElementById('modal-price');
  const btnWhatsapp = document.getElementById('btn-whatsapp');
  const WA_NUMBER = '6285771704607';

  // Open modal when product button clicked
  document.querySelectorAll('.btn-product').forEach(btn => {
    btn.addEventListener('click', () => {
      const productName = btn.dataset.product;
      const productPrice = btn.dataset.price;

      modalProductName.textContent = productName;
      modalPrice.textContent = productPrice;

      // Generate WhatsApp link
      const waMessage = encodeURIComponent(
        `Halo kak, saya sudah transfer untuk pembelian *${productName}* (${productPrice}).\n\nMohon diproses ya, terima kasih! 🙏`
      );
      btnWhatsapp.href = `https://wa.me/${WA_NUMBER}?text=${waMessage}`;

      orderModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close modal
  function closeModal() {
    orderModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);

  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && orderModal.classList.contains('active')) {
      closeModal();
    }
  });

  // Copy bank number
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const number = btn.dataset.copy;
      navigator.clipboard.writeText(number).then(() => {
        btn.classList.add('copied');
        const spanEl = btn.querySelector('span');
        const originalText = spanEl.textContent;
        spanEl.textContent = currentLang === 'en' ? 'Copied!' : 'Tersalin!';
        btn.querySelector('i').className = 'fas fa-check';

        setTimeout(() => {
          btn.classList.remove('copied');
          spanEl.textContent = originalText;
          btn.querySelector('i').className = 'fas fa-copy';
        }, 2000);
      });
    });
  });

});
