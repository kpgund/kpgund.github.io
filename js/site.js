// The page, including each project summary, also works without JavaScript.
const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));
const narrow = window.matchMedia('(max-width: 740px)');

function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('span').textContent = open ? 'Close' : 'Menu';
}
function setLayout() {
  menu.hidden = !narrow.matches;
  showMenu(false);
}
setLayout();
narrow.addEventListener('change', setLayout);
menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) showMenu(false);
});

function markSection() {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.3) current = index;
  });
  if (atEnd) current = links.length - 1;
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
window.addEventListener('load', markSection);
document.querySelector('#year').textContent = new Date().getFullYear();

// A single control for reading the complete project list.
const expand = document.querySelector('#expand');
const projects = Array.from(document.querySelectorAll('.projects details'));
const allOpen = () => projects.every(project => project.open);
function updateExpand() {
  expand.firstChild.textContent = allOpen() ? 'Collapse all projects ' : 'Expand all projects ';
  expand.querySelector('svg').classList.toggle('up', allOpen());
}
projects.forEach(project => project.addEventListener('toggle', updateExpand));
expand.addEventListener('click', () => {
  const open = !allOpen();
  projects.forEach(project => { project.open = open; });
  updateExpand();
});
expand.hidden = false;
updateExpand();

// Read spreadsheets exported as CSV, including quoted commas, line breaks and doubled quotes.
function parseCSV(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n') + '\n';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        field += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && (c === ',' || c === '\n')) {
      row.push(field.trim());
      field = '';
      if (c === '\n') {
        if (row.some(Boolean)) rows.push(row);
        row = [];
      }
    } else field += c;
  }
  if (quoted || rows.length < 2) return [];
  const headers = rows.shift();
  return rows.map(values => Object.fromEntries(headers.map((key, i) => [key, values[i] || ''])))
    .filter(paper => paper.Title && paper.Year)
    .sort((a, b) => Number(b.Year) - Number(a.Year));
}

function paperItem(paper) {
  const item = document.createElement('li');
  const year = document.createElement('time');
  year.textContent = paper.Year;
  const body = document.createElement('div');
  const heading = document.createElement('h3');
  let url;
  try { url = new URL(paper.Link); } catch { /* Leave unlinked titles as plain text. */ }
  if (url && ['https:', 'http:'].includes(url.protocol)) {
    const link = document.createElement('a');
    link.href = url.href;
    link.textContent = paper.Title;
    link.append(document.querySelector('.actions .link svg').cloneNode(true));
    heading.append(link);
  } else heading.textContent = paper.Title;
  const authors = document.createElement('p');
  authors.textContent = paper.Author;
  const journal = document.createElement('cite');
  journal.textContent = paper.Journal;
  body.append(heading, authors, journal);
  item.append(year, body);
  return item;
}

async function loadPapers() {
  // Browsers block local CSV requests when opening index.html directly.
  if (!['http:', 'https:'].includes(location.protocol)) return;
  try {
    const response = await fetch('data.csv', { cache: 'no-cache' });
    if (!response.ok) return;
    const papers = parseCSV(await response.text());
    if (papers.length) document.querySelector('.papers').replaceChildren(...papers.map(paperItem));
    markSection();
  } catch {
    // Keep the HTML version if the network is unavailable.
  }
}
loadPapers();
