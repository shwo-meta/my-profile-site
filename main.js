// Modern Profile Website - JavaScript

// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const scrollAnimationElements = document.querySelectorAll('.animate-on-scroll');
const typewriterElement = document.querySelector('.typewriter');
const heroSection = document.getElementById('hero');

// ===== Typewriter Effect =====
const typewriterTexts = [
  'Frontend Developer',
  'Web Designer',
  'Creative Coder'
];

let typewriterIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typewriter() {
  const currentText = typewriterTexts[typewriterIndex];
  const displayText = isDeleting
    ? currentText.substring(0, charIndex - 1)
    : currentText.substring(0, charIndex + 1);

  typewriterElement.textContent = displayText;

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(typewriter, 2000); // Pause at end
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    typewriterIndex = (typewriterIndex + 1) % typewriterTexts.length;
  }

  const speed = isDeleting ? 50 : 100;
  charIndex += isDeleting ? -1 : 1;
  setTimeout(typewriter, speed);
}

// Start typewriter when page loads
if (typewriterElement) {
  setTimeout(typewriter, 500);
}

// ===== Intersection Observer for Scroll Animations =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Staggered animation delay for skill badges
      const delay = entry.target.classList.contains('skill-badge') ? index * 50 : 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all scroll animation elements
scrollAnimationElements.forEach(element => {
  observer.observe(element);
});

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
});

// ===== Update Active Navigation Link =====
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    link.style.borderBottom = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#a855f7';
      link.style.borderBottom = '2px solid #a855f7';
    }
  });
}

// ===== Mobile Menu Toggle =====
menuToggle?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  const icon = menuToggle.querySelector('svg');
  if (mobileMenu.classList.contains('hidden')) {
    icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
  } else {
    icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>';
  }
});

// Close mobile menu when link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu?.classList.add('hidden');
  });
});

// ===== Smooth Scroll for Navigation Links =====
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// ===== CTA Button Scroll =====
const ctaButtons = document.querySelectorAll('a[href="#projects"], a[href="#contact"]');
ctaButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    const href = button.getAttribute('href');
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== Blob Parallax Effect =====
if (heroSection) {
  document.addEventListener('mousemove', (e) => {
    const orbs = heroSection.querySelectorAll('.gradient-orb');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    orbs.forEach((orb, index) => {
      const speed = (index + 1) * 0.02;
      const x = (mouseX - 0.5) * window.innerWidth * speed;
      const y = (mouseY - 0.5) * window.innerHeight * speed;

      orb.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
}

// ===== Skill Badge Hover Animation =====
const skillBadges = document.querySelectorAll('.skill-badge');
skillBadges.forEach(badge => {
  badge.addEventListener('mouseenter', function() {
    this.style.filter = 'brightness(1.2)';
  });

  badge.addEventListener('mouseleave', function() {
    this.style.filter = 'brightness(1)';
  });
});

// ===== Project Card Hover Effects =====
const projectCards = document.querySelectorAll('.glass-card.group');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    const codeElement = this.querySelector('code');
    if (codeElement) {
      codeElement.style.transform = 'scale(1.2) rotate(10deg)';
    }
  });

  card.addEventListener('mouseleave', function() {
    const codeElement = this.querySelector('code');
    if (codeElement) {
      codeElement.style.transform = 'scale(1) rotate(0)';
    }
  });
});

// ===== Ripple Effect on Buttons =====
document.querySelectorAll('a[class*="btn-"]').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      pointer-events: none;
      animation: ripple-fade 0.6s ease-out;
    `;

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple animation keyframes
if (!document.querySelector('style[data-ripple]')) {
  const style = document.createElement('style');
  style.setAttribute('data-ripple', 'true');
  style.textContent = `
    @keyframes ripple-fade {
      from {
        opacity: 1;
        transform: scale(0);
      }
      to {
        opacity: 0;
        transform: scale(1);
      }
    }
  `;
  document.head.appendChild(style);
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  updateActiveNavLink();

  // Add a slight delay for element visibility
  setTimeout(() => {
    scrollAnimationElements.forEach(element => {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.classList.add('visible');
      }
    });
  }, 100);
});

// ===== Prevent Layout Shift =====
document.documentElement.style.scrollbarGutter = 'stable';
