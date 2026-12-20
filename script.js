const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cursor glow and gentle card tilt keep the page playful without taking over the content.
if (!reducedMotion) {
  window.addEventListener('pointermove', (event) => {
    root.style.setProperty('--mouse-x', `${event.clientX}px`);
    root.style.setProperty('--mouse-y', `${event.clientY}px`);
  }, { passive: true });
}

document.querySelectorAll('[data-tilt]').forEach((card) => {
  if (reducedMotion) return;
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -4;
    const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const menuToggle = document.querySelector('.menu-toggle');
const desktopNav = document.querySelector('.desktop-nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = desktopNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
desktopNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  desktopNav.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const modal = document.querySelector('#download-modal');
const modalGameName = document.querySelector('.modal-game-name');
const closeModal = () => {
  modal.hidden = true;
  document.querySelector('.modal-ok')?.focus();
};
document.querySelectorAll('.download-button').forEach((button) => {
  button.addEventListener('click', () => {
    modalGameName.textContent = button.dataset.game || 'este jogo';
    modal.hidden = false;
    modal.querySelector('.modal-close')?.focus();
  });
});
modal?.addEventListener('click', (event) => {
  if (event.target === modal || event.target.closest('.modal-close') || event.target.closest('.modal-ok')) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal && !modal.hidden) closeModal();
});

const toast = document.querySelector('.toast');
document.querySelector('.newsletter-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 3800);
});

// Small parallax touch for decorative hero pieces on scroll.
if (!reducedMotion) {
  const heroArt = document.querySelector('.hero-art');
  window.addEventListener('scroll', () => {
    if (!heroArt) return;
    const progress = Math.min(window.scrollY / 700, 1);
    heroArt.style.setProperty('--scroll-shift', `${progress * 20}px`);
  }, { passive: true });
}
