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

const toTop = document.querySelector('.to-top');
if (toTop) {
  function updateTopButton() {
    toTop.hidden = window.scrollY < 480;
  }

  window.addEventListener('scroll', updateTopButton, { passive: true });
  toTop.addEventListener('click', () => {
    const start = document.querySelector('.brand');
    start?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });
  updateTopButton();
}

const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motionAllowed && 'IntersectionObserver' in window) {
  const reveals = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal-in');
      reveals.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const element of document.querySelectorAll('.section-head, .card, .kitchen-copy, .capacity, .party, .contact-info')) {
    reveals.observe(element);
  }

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    for (const card of cards) {
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--light-x', String(event.clientX - bounds.left) + 'px');
        card.style.setProperty('--light-y', String(event.clientY - bounds.top) + 'px');
      }, { passive: true });
    }
  }
}

const ticker = document.querySelector('.ticker');
if (ticker && motionAllowed) {
  const pause = ticker.querySelector('.ticker-toggle');
  ticker.dataset.active = '';
  pause.hidden = false;
  pause.addEventListener('click', () => {
    const paused = ticker.toggleAttribute('data-paused');
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', paused ? 'Запустить бегущую строку' : 'Пауза бегущей строки');
    pause.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  });
}
