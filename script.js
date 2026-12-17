const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Gentle reveal as each section enters the viewport.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Registration opens WhatsApp with the submitted details.
const form = document.getElementById('registrationForm');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  const phone = data.get('phone').trim();
  const course = data.get('course');
  const schedule = data.get('schedule');
  const message = [
    'Hello AS Fashion Academy, I would like to register.',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Course: ${course}`,
    `Preferred schedule: ${schedule}`
  ].join('\\n');
  const whatsappUrl = `https://wa.me/201110426173?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  document.getElementById('formStatus').textContent = 'Your registration message is ready in WhatsApp.';
});

document.getElementById('year').textContent = new Date().getFullYear();
