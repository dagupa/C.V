const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const copyEmail = document.getElementById('copyEmail');
const email = copyEmail.textContent.trim().replace('✉️ ', '');

copyEmail.addEventListener('click', (e) => {
  e.preventDefault();
  navigator.clipboard
    .writeText(email)
    .then(() => {
      const original = copyEmail.textContent;
      copyEmail.textContent = '✓ Correo copiado';
      setTimeout(() => {
        copyEmail.textContent = original;
      }, 2000);
    })
    .catch(() => {
      window.location.href = 'mailto:' + email;
    });
});
