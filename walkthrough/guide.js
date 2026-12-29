// The text and links are rendered by GitHub Pages. These controls are optional.
const form = document.querySelector('.jump');
const chapter = document.querySelector('#chapter');
const contents = document.querySelector('.contents');
const compact = window.matchMedia('(max-width: 990px)');
contents.open = !compact.matches;
compact.addEventListener('change', () => { contents.open = !compact.matches; });
form.hidden = false;
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!chapter.value) return;
  if (compact.matches) contents.open = false;
  if (new URL(chapter.value, location.href).href === location.href) jumpToChapter();
  else location.assign(chapter.value);
});

function jumpToChapter() {
  const match = location.hash.match(/^#chapter-(\d+)$/);
  if (!match) return;
  const number = Number(match[1]);
  const section = [...document.querySelectorAll('article h2')].find(heading => {
    const range = heading.textContent.match(/^(\d+)(?:[–-](\d+))?\s*·/);
    return range && number >= Number(range[1]) && number <= Number(range[2] || range[1]);
  });
  const target = section || document.querySelector('article h1');
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: 'instant' });
}
window.addEventListener('hashchange', jumpToChapter);
window.addEventListener('load', jumpToChapter);

// Repeat column names on phones, where long rows stack vertically.
for (const table of document.querySelectorAll('article table')) {
  const headers = table.tHead?.rows[0].cells;
  if (headers?.length > 2) {
    table.classList.add('wide');
    for (const cell of table.querySelectorAll('tbody td')) {
      const label = document.createElement('span');
      label.className = 'cell-label';
      label.setAttribute('aria-hidden', 'true');
      label.textContent = headers[cell.cellIndex].textContent;
      cell.prepend(label);
    }
  }
  const box = document.createElement('div');
  box.className = 'table-wrap';
  table.before(box);
  box.append(table);
  new ResizeObserver(() => {
    box.tabIndex = box.scrollWidth > box.clientWidth ? 0 : -1;
  }).observe(box);
}
