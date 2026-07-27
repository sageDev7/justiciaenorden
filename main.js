/* ── NAV SCROLL ─────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const hamburgerBtn = document.querySelector('.hamburger');
const wapFloat = document.querySelector('.wap-float');
const scrollTopFloat = document.querySelector('.scroll-top-float');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 10;
  if (navbar) navbar.classList.toggle('scrolled', scrolled);
  if (hamburgerBtn) hamburgerBtn.classList.toggle('scrolled', scrolled);
  const showFloat = window.scrollY > 400;
  if (wapFloat) wapFloat.classList.toggle('visible', showFloat);
  if (scrollTopFloat) scrollTopFloat.classList.toggle('visible', showFloat);
});

/* ── MOBILE MENU ────────────────────────────────────────── */
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.querySelector('.hamburger');
  if (menu) menu.classList.toggle('open');
  if (hamburger) hamburger.classList.toggle('open');
  document.body.style.overflow = menu && menu.classList.contains('open') ? 'hidden' : '';
}

/* ── FAQ ACCORDION ──────────────────────────────────────── */
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

/* ── REVEALS ────────────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObs.observe(el);
});
