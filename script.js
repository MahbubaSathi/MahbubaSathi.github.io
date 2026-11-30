const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const navigationLinks = [...document.querySelectorAll('.nav a')];

const updateActiveLink = () => {
  const marker = window.scrollY + 180;
  const current = sections.reduce((active, section) =>
    section.offsetTop <= marker ? section.id : active, 'home');
  navigationLinks.forEach((link) =>
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
};

updateActiveLink();
window.addEventListener('scroll', updateActiveLink, { passive: true });
