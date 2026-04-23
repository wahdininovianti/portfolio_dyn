tailwind.config = {
        theme: {
         extend: {
          colors: {
            primary: { 50:'#eff6ff',100:'#dbeafe',200:'#bfdbfe',300:'#93c5fd',400:'#60a5fa',500:'#3b82f6',600:'#2563eb',700:'#1d4ed8',800:'#1e40af',900:'#1e3a8a' },
            soft: '#f0f5ff',
          },
          fontFamily: { inter: ['Inter', 'sans-serif'] },
        }
      }
    }

     // Initialize Lucide icons
    lucide.createIcons();

    // ── Mobile Menu ──
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    menuToggle.addEventListener('click', () => mobileMenu.classList.add('open'));
    menuClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });

    // ── Active nav link on scroll ──
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) current = section.getAttribute('id');
      });
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
      });
    });

    // ── Scroll Reveal ──
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ── Skill Bar Animation ──
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute('data-width');
          entry.target.style.width = width;
        }
      });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => skillObserver.observe(bar));

    // ── Portfolio Filter ──
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portCards = document.querySelectorAll('.port-card');

    // Style filter buttons
    function updateFilterStyles() {
      filterBtns.forEach(btn => {
        if (btn.classList.contains('active')) {
          btn.style.background = 'linear-gradient(135deg, #2563eb, #3b82f6)';
          btn.style.color = '#fff';
          btn.style.boxShadow = '0 4px 16px rgba(37,99,235,0.25)';
        } else {
          btn.style.background = '#f1f5f9';
          btn.style.color = '#64748b';
          btn.style.boxShadow = 'none';
        }
      });
    }
    updateFilterStyles();

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateFilterStyles();

        const filter = btn.getAttribute('data-filter');
        portCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';
            setTimeout(() => { card.style.display = 'none'; }, 300);
          }
        });
      });
    });

    // ── Contact Form ──
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Show toast
      toast.classList.add('show');
      contactForm.reset();
      setTimeout(() => toast.classList.remove('show'), 3500);
    });

    // ── Navbar background on scroll ──
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        nav.style.boxShadow = '0 1px 20px rgba(59,130,246,0.06)';
      } else {
        nav.style.boxShadow = 'none';
      }
    });