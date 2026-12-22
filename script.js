// Set dynamic copyright year
document.addEventListener('DOMContentLoaded', () => {
  const yrEl = document.getElementById('yr');
  if (yrEl) yrEl.textContent = new Date().getFullYear();

  // Highlight active nav link automatically
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
});

// Mobile menu toggle
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// Academic Tabs switcher
function openTab(evt, tabId) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  evt.currentTarget.classList.add('active');
}

// Contact form handler
function handleForm(e) {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  if (msg) {
    msg.textContent = "Asante! Your inquiry has been recorded for the Ifunda Tech administration.";
  }
  e.target.reset();
}
// Gallery category filter
function filterGallery(evt, category) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  evt.currentTarget.classList.add('active');

  document.querySelectorAll('.gallery-item').forEach(item => {
    const matches = category === 'all' || item.dataset.category === category;
    item.style.display = matches ? 'block' : 'none';
  });
}

// Lightbox modal controls
function openLightbox(card) {
  const img = card.querySelector('img');
  const title = card.querySelector('h3').textContent;
  const desc = card.querySelector('p').textContent;

  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox-caption').textContent = `${title} — ${desc}`;
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}