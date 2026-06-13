/* ===== MAIN JS ===== */

// Scroll-triggered animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up, .slide-left, .slide-right, .stagger-children').forEach(el => {
  observer.observe(el);
});

// Navbar active link + scroll shadow
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Back to top
  const btn = document.getElementById('back-to-top');
  if (btn) btn.classList.toggle('visible', scrollY > 400);

  // Active nav link
  let current = '';
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 100) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('nav-active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('nav-active');
  });
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinksList = document.getElementById('nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinksList.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });
}

// Close menu on link click (mobile)
navLinksList && navLinksList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinksList.classList.remove('open'));
});

// Back to top
document.getElementById('back-to-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Nav active style injection
const style = document.createElement('style');
style.textContent = `.nav-active { border: 2px solid var(--black) !important; background: var(--black) !important; color: var(--yellow) !important; }`;
document.head.appendChild(style);

// Typing effect for hero subtitle
const typeTarget = document.getElementById('typed-role');
if (typeTarget) {
  const texts = [
    'AWS Cloud & DevOps Engineer',
    'Cybersecurity Specialist',
    'Cloud Infrastructure Builder',
    'CI/CD & Automation Engineer',
  ];
  let idx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = texts[idx];
    if (!deleting) {
      typeTarget.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      typeTarget.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        idx = (idx + 1) % texts.length;
      }
    }
    setTimeout(type, deleting ? 40 : 70);
  }
  type();
}

// Smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

console.log('%c KS.DEV ', 'background:#FFEE00;color:#000;font-family:monospace;font-size:18px;font-weight:bold;padding:4px 8px;');
console.log('%c Built with Neobrutalism. No templates were harmed. ', 'background:#000;color:#FFEE00;font-family:monospace;font-size:11px;padding:2px 6px;');
