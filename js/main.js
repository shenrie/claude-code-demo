document.addEventListener('DOMContentLoaded', () => {

  // ===========================
  // Navbar scroll effect
  // ===========================
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===========================
  // Mobile hamburger menu
  // ===========================
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // ===========================
  // Active nav highlighting
  // ===========================
  const sections = document.querySelectorAll('section[id]');
  const navItems = navLinks.querySelectorAll('a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navItems.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });

  sections.forEach(section => navObserver.observe(section));

  // ===========================
  // Scroll-triggered animations
  // ===========================
  const animElements = document.querySelectorAll('.animate-on-scroll');

  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animElements.forEach(el => animObserver.observe(el));

  // ===========================
  // Counter animation
  // ===========================
  const counters = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, prefix, suffix);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el, target, prefix, suffix) {
    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(eased * target);
      el.textContent = prefix + current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ===========================
  // Hero particles
  // ===========================
  const particlesContainer = document.getElementById('particles');

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
    particlesContainer.appendChild(particle);
  }

  // ===========================
  // Interactive Demo
  // ===========================
  const demoArea = document.getElementById('demoArea');
  const btnGenerate = document.getElementById('btnGenerate');
  const btnTrain = document.getElementById('btnTrain');
  const btnReset = document.getElementById('btnReset');

  let shapes = [];

  function generateShapes() {
    demoArea.innerHTML = '';
    shapes = [];

    const areaRect = demoArea.getBoundingClientRect();
    const count = 20;

    for (let i = 0; i < count; i++) {
      const isCircle = Math.random() > 0.5;
      const el = document.createElement('div');
      el.classList.add('shape', isCircle ? 'circle' : 'square');

      const x = Math.random() * (areaRect.width - 50) + 7;
      const y = Math.random() * (areaRect.height - 50) + 7;
      el.style.left = x + 'px';
      el.style.top = y + 'px';

      const shapeData = {
        el,
        type: isCircle ? 'circle' : 'square',
        x,
        y,
        labeled: false,
        labeledAs: null
      };

      el.addEventListener('click', () => {
        if (shapeData.labeled) {
          // Unlabel
          shapeData.labeled = false;
          shapeData.labeledAs = null;
          el.classList.remove('labeled-circle', 'labeled-square');
        } else {
          // Label as its true type
          shapeData.labeled = true;
          shapeData.labeledAs = shapeData.type;
          el.classList.add(shapeData.type === 'circle' ? 'labeled-circle' : 'labeled-square');
        }
      });

      shapes.push(shapeData);
      demoArea.appendChild(el);
    }
  }

  function trainAndPredict() {
    const labeled = shapes.filter(s => s.labeled);
    if (labeled.length === 0) return;

    const unlabeled = shapes.filter(s => !s.labeled);

    unlabeled.forEach(shape => {
      // k-NN with k=3
      const distances = labeled.map(l => ({
        type: l.labeledAs,
        dist: Math.hypot(shape.x - l.x, shape.y - l.y)
      }));
      distances.sort((a, b) => a.dist - b.dist);

      const k = Math.min(3, distances.length);
      const votes = { circle: 0, square: 0 };
      for (let i = 0; i < k; i++) {
        votes[distances[i].type]++;
      }

      const prediction = votes.circle >= votes.square ? 'circle' : 'square';
      shape.el.classList.add(prediction === 'circle' ? 'predicted-circle' : 'predicted-square');
    });
  }

  function resetDemo() {
    demoArea.innerHTML = '';
    shapes = [];
  }

  btnGenerate.addEventListener('click', generateShapes);
  btnTrain.addEventListener('click', trainAndPredict);
  btnReset.addEventListener('click', resetDemo);

  // Auto-generate shapes on load
  generateShapes();

});
