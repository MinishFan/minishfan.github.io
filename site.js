const strip = document.querySelector('#scenes');
const shots = Array.from(strip.querySelectorAll('a'));
const arrows = document.querySelector('.arrows');
const viewer = document.querySelector('dialog');
const image = viewer.querySelector('img');
const caption = viewer.querySelector('#caption');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Use the actual spacing so paging still lines up after a resize or touch scroll.
function pageThrough(direction) {
  const step = shots[1].offsetLeft - shots[0].offsetLeft;
  const count = Math.round(strip.clientWidth / step);
  const last = shots.length - count;
  const first = Math.round(strip.scrollLeft / step);
  const next = first === last && direction > 0 ? 0
    : first === 0 && direction < 0 ? last
    : Math.max(0, Math.min(last, first + count * direction));
  strip.scrollTo({ left: next * step, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}

arrows.hidden = false;
arrows.firstElementChild.addEventListener('click', () => pageThrough(-1));
arrows.lastElementChild.addEventListener('click', () => pageThrough(1));

let current = 0;
function show(index) {
  current = (index + shots.length) % shots.length;
  const link = shots[current];
  image.src = link.href;
  image.alt = link.querySelector('img').alt;
  caption.textContent = link.textContent.trim();
}

// Without dialog support the thumbnails remain ordinary full-image links.
if (viewer.showModal) {
  shots.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });
  viewer.querySelector('.previous').addEventListener('click', () => show(current - 1));
  viewer.querySelector('.next').addEventListener('click', () => show(current + 1));
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

const links = document.querySelectorAll('nav a');
function markSection() {
  const section = location.hash === '#faq' || location.hash === '#screenshots'
    ? location.hash : '#overview';
  for (const link of links) {
    if (link.hash === section) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', markSection);
markSection();
