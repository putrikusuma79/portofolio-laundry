const rootEl = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('laundryku-theme');
if (savedTheme === 'dark') {
  rootEl.setAttribute('data-theme', 'dark');
  themeBtn.textContent = 'LIGHT';
}

themeBtn.addEventListener('click', () => {
  const isDark = rootEl.getAttribute('data-theme') === 'dark';
  if (isDark) {
    rootEl.removeAttribute('data-theme');
    themeBtn.textContent = 'DARK';
    localStorage.setItem('laundryku-theme', 'light');
  } else {
    rootEl.setAttribute('data-theme', 'dark');
    themeBtn.textContent = 'LIGHT';
    localStorage.setItem('laundryku-theme', 'dark');
  }
});

const tabBtns = document.querySelectorAll('.tab-btn');
const screenItems = document.querySelectorAll('.screen-item');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    screenItems.forEach(item => {
      item.classList.toggle('hidden', !(filter === 'all' || item.dataset.cat === filter));
    });
  });
});

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
const lbCap = document.getElementById('lightboxCaption');
const lbClose = document.getElementById('lightboxClose');

function openLightbox(src, caption) {
  lbImg.src = src;
  lbCap.textContent = caption || '';
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-zoom]').forEach(el => {
  el.addEventListener('click', () => {
    const img = el.tagName === 'IMG' ? el : el.querySelector('img');
    if (img) openLightbox(img.src, el.dataset.caption || img.alt);
  });
});
lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(sec => observer.observe(sec));
