const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
  document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`EPOK website enquiry: ${data.get('interest')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\\nEmail: ${data.get('email')}\\nInterest: ${data.get('interest')}\\n\\nMessage:\\n${data.get('message')}`
    );
    window.location.href = `mailto:epokorg@gmail.com?subject=${subject}&body=${body}`;
  });
}
