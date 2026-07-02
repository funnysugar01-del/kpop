// Topbar scroll effect
const header = document.getElementById('header');
const content = document.querySelector('.content');

if (content) {
  content.addEventListener('scroll', () => {
    header.classList.toggle('topbar--scrolled', content.scrollTop > 20);
  });
}

// Mobile sidebar toggle
const navToggle = document.getElementById('navToggle');
const sidebar = document.getElementById('sidebar');

if (navToggle && sidebar) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    sidebar.classList.toggle('open');
  });
}

// Close sidebar on link click (mobile)
document.querySelectorAll('.sidebar__link, .sidebar__library-item').forEach((link) => {
  link.addEventListener('click', () => {
    if (navToggle) navToggle.classList.remove('active');
    if (sidebar) sidebar.classList.remove('open');
  });
});

// Scroll reveal animation
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), index * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, root: content || null }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Counter animation
function animateCounter(element) {
  const target = parseInt(element.dataset.target, 10);
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat__num').forEach(animateCounter);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5, root: content || null }
);

const heroMeta = document.querySelector('.hero-banner__meta');
if (heroMeta) statsObserver.observe(heroMeta);

// Active nav highlight
const sections = document.querySelectorAll('.content-section, .hero-banner');
const navLinks = document.querySelectorAll('.sidebar__link');

function updateActiveNav() {
  if (!content) return;
  const scrollTop = content.scrollTop + 140;
  let current = 'hero';

  sections.forEach((section) => {
    if (section.offsetTop <= scrollTop) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

if (content) {
  content.addEventListener('scroll', updateActiveNav);
}
updateActiveNav();
