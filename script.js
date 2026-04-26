
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const reveals = document.querySelectorAll('.reveal');

function onScroll(){
  header.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', onScroll);
onScroll();

toggle?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('show');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '✕' : '☰';
  mobileMenu.hidden = false;
});

document.querySelectorAll('.mobile-menu a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('show');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  });
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

reveals.forEach(el => io.observe(el));
