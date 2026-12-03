const navToggle = document.querySelector('#nav-toggle');
const navLinks = document.querySelector('#navlinks');

function toggleNav(open) {
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

if (navToggle) {
  navToggle.hidden = false;
  navToggle.closest('.nav').classList.add('has-toggle');
  navToggle.addEventListener('click', () => toggleNav(navToggle.getAttribute('aria-expanded') !== 'true'));
  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) toggleNav(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      toggleNav(false);
      navToggle.focus();
    }
  });
}

const cards = [...document.querySelectorAll('#events .card')];
const filters = [...document.querySelectorAll('.filters button')];
const eventStatus = document.querySelector('#event-status');
const more = document.querySelector('#more');
const moscowDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' }).format(new Date());
let category = 'Все';
let expanded = false;

function showEvents() {
  const events = cards.filter(card => card.dataset.day >= moscowDay &&
    (category === 'Все' || card.dataset.kind === category));
  const visible = expanded ? events : events.slice(0, 6);
  for (const card of cards) card.hidden = !visible.includes(card);
  more.hidden = expanded || events.length <= 6;
  eventStatus.textContent = events.length ? '' : 'Сейчас в этой категории нет ближайших событий.';
}

if (cards.length) {
  filters[0].parentElement.hidden = false;
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      category = filter.dataset.filter;
      expanded = false;
      for (const button of filters) button.setAttribute('aria-pressed', String(button === filter));
      showEvents();
    });
  }
  more.addEventListener('click', () => {
    const next = cards.find(card => card.hidden && card.dataset.day >= moscowDay &&
      (category === 'Все' || card.dataset.kind === category));
    expanded = true;
    showEvents();
    next?.querySelector('a').focus();
  });
  showEvents();
}
