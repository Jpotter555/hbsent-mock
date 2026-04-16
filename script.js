// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const mainNav = document.getElementById('mainNav');

mobileToggle.addEventListener('click', () => {
  mainNav.classList.toggle('active');
  mobileToggle.textContent = mainNav.classList.contains('active') ? '\u2715' : '\u2630';
});

// Close mobile menu when clicking a link
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('active');
    mobileToggle.textContent = '\u2630';
  });
});

// Sticky header shadow on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Back to Top button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Provider bio expand/collapse
document.querySelectorAll('.provider-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const details = document.getElementById(targetId);
    const isOpen = details.classList.contains('open');

    // Close all other open details
    document.querySelectorAll('.provider-details.open').forEach(d => {
      d.classList.remove('open');
      d.style.maxHeight = null;
    });
    document.querySelectorAll('.provider-toggle.active').forEach(b => {
      b.classList.remove('active');
      b.textContent = 'View Full Bio';
    });

    if (!isOpen) {
      details.classList.add('open');
      details.style.maxHeight = details.scrollHeight + 'px';
      btn.classList.add('active');
      btn.textContent = 'Close Bio';
    }
  });
});

// Dropdown menus for desktop
document.querySelectorAll('.has-dropdown').forEach(item => {
  const dropdown = item.querySelector('.dropdown');

  item.addEventListener('mouseenter', () => {
    dropdown.classList.add('show');
  });

  item.addEventListener('mouseleave', () => {
    dropdown.classList.remove('show');
  });
});

// Animate elements on scroll (Intersection Observer)
const animateOnScroll = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll(
    '.service-card, .provider-card, .patient-card, .stat, .feature-content, .feature-image'
  ).forEach(el => {
    el.classList.add('animate-target');
    observer.observe(el);
  });
};

animateOnScroll();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = header.offsetHeight + 20;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  });
});
