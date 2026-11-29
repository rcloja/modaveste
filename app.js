const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav-links a').forEach((link) => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#signup-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#email');
  const message = document.querySelector('#form-message');
  if (!input.value) return;
  message.textContent = 'Obrigada! Seu acesso antecipado foi registrado.';
  message.style.color = '#fff';
  input.value = '';
});
