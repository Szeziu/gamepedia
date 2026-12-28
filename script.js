'use strict';

const EVENTS = [
  { date: '2025-06-09', title: '16 urodziny Krejza (poznanie Szeziego z Prowciem)', category: 'Ważne momenty', description: '' },
  { date: '2025-07-29', title: 'Stworzenie serwera Gamepedia', category: 'Serwer', description: '' },
  { date: '2025-07-29', title: 'Dodanie na Gamepedię Prowcia, potem Wafla i Krabsa', category: 'Serwer', description: '' },
  { date: '2025-07-30', title: 'Dodanie Szeziego i bota Rythm', category: 'Serwer', description: '' },
  { date: '2025-08-07', title: 'OG Gamepedia Minecraft', category: 'Ważne momenty', description: '' },
  { date: '2025-08-11', title: 'Powstał kanał ogólny', category: 'Serwer', description: '' },
  { date: '2025-08-11', title: 'Dodanie Bandziora na serwer', category: 'Serwer', description: '' },
  { date: '2025-11-30', title: 'Koniec OG Gamepedia Minecraft', category: 'Ważne momenty', description: '' },
  { date: '2025-12-31', title: 'Sylwester u Craziego', category: 'Impreza', description: '' },
  { date: '2026-05-28', title: 'Powstanie Regulaminu Gamepedii', category: 'Ważne momenty', description: '' },
  { date: '2026-06-15', title: 'Największa aktualizacja serwera Discord Gamepedia', category: 'Serwer', description: '' },
  { date: '2026-09-01', title: 'Zerwanie Paulinki z Prowciem', category: 'Ważne momenty', description: '' },
  { date: '2026-09-08', title: 'Start serwera Ostoja x Gamepedia', category: 'Serwer', description: '' },
  { date: '2026-12-07', title: 'Koniec serwera Ostoja x Gamepedia', category: 'Serwer', description: '' }
];

const ERAS = [
  { start: '2025-08-07', end: '2025-11-30', name: 'OG Gamepedia Minecraft', subtitle: 'Pierwszy rozdział serwerowy', accent: '#a77acb', tint: '#f5eefb', number: '01' },
  { start: '2026-09-08', end: '2026-12-07', name: 'Ostoja x Gamepedia', subtitle: 'Wspólny projekt i kolejny etap historii', accent: '#d18bc2', tint: '#fcf0fa', number: '02' }
];

const $ = (id) => document.getElementById(id);
const state = { category: 'Wszystkie', visibleEvents: [], activeIndex: 0, toastTimer: null };
const categories = ['Wszystkie', 'Serwer', 'Impreza', 'Dramy', 'Ważne momenty'];
const categoryClass = {
  'Serwer': 'server',
  'Impreza': 'party',
  'Dramy': 'drama',
  'Ważne momenty': 'important'
};

function parseDate(date) {
  return new Date(`${date}T12:00:00`);
}

function formatDate(date, long = false) {
  return parseDate(date).toLocaleDateString('pl-PL', long
    ? { day: 'numeric', month: 'long', year: 'numeric' }
    : { day: '2-digit', month: 'short' }).replace(/\.$/, '');
}

function durationDays(start, end) {
  const oneDay = 86400000;
  return Math.round((parseDate(end) - parseDate(start)) / oneDay) + 1;
}

function safeText(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function renderEras() {
  $('eras').innerHTML = ERAS.map((era) => {
    const days = durationDays(era.start, era.end);
    return `
      <article class="era-card reveal" style="--accent:${era.accent};--tint:${era.tint}">
        <div class="era-card__top"><span class="era-card__label">ROZDZIAŁ SERWEROWY</span><span class="era-card__number">${era.number} / 02</span></div>
        <h3>${safeText(era.name)}</h3>
        <div class="era-card__sub">${safeText(era.subtitle)}</div>
        <div class="era-track" aria-label="Okres od ${formatDate(era.start, true)} do ${formatDate(era.end, true)}">
          <div class="era-track__line"><span class="era-track__fill"></span><i class="era-track__pin era-track__pin--start"></i><i class="era-track__pin era-track__pin--end"></i></div>
          <div class="era-track__dates"><span>${formatDate(era.start)} ${era.start.slice(0, 4)}</span><span>${formatDate(era.end)} ${era.end.slice(0, 4)}</span></div>
        </div>
        <div class="era-card__foot"><span>START <b>↗</b> ZAKOŃCZENIE</span><span class="era-card__duration">${days} DNI</span></div>
      </article>`;
  }).join('');
}

function renderFilters() {
  $('filters').innerHTML = categories.map((category) => `
    <button type="button" class="filter-chip${category === state.category ? ' active' : ''}" data-category="${safeText(category)}" aria-pressed="${category === state.category}">${safeText(category)}</button>
  `).join('');
}

function getFilteredEvents() {
  const query = $('searchInput').value.trim().toLocaleLowerCase('pl');
  const direction = $('sortSelect').value;
  return EVENTS
    .map((event, index) => ({ ...event, originalIndex: index }))
    .filter((event) => state.category === 'Wszystkie' || event.category === state.category)
    .filter((event) => `${event.title} ${event.description} ${event.category} ${event.date}`.toLocaleLowerCase('pl').includes(query))
    .sort((a, b) => direction === 'desc'
      ? b.date.localeCompare(a.date) || a.originalIndex - b.originalIndex
      : a.date.localeCompare(b.date) || a.originalIndex - b.originalIndex);
}

function eventCard(event, index) {
  const kind = categoryClass[event.category] || 'important';
  const description = event.description ? `<p class="event-card__desc">${safeText(event.description)}</p>` : '';
  return `
    <button class="event-card event-card--${kind}" type="button" data-event-index="${event.originalIndex}" style="--delay:${Math.min(index, 7) * 55}ms">
      <span class="event-card__meta"><span class="event-card__date">${formatDate(event.date)} · ${event.date.slice(0, 4)}</span><span class="event-card__category">${safeText(event.category)}</span></span>
      <span class="event-card__title">${safeText(event.title)}</span>
      ${description}
      <span class="event-card__bottom"><span>OTWÓRZ WSPOMNIENIE</span><span class="event-card__open" aria-hidden="true">↗</span></span>
    </button>`;
}

function renderArchive() {
  const filtered = getFilteredEvents();
  state.visibleEvents = filtered;
  const grouped = {};
  filtered.forEach((event) => {
    const year = event.date.slice(0, 4);
    if (!grouped[year]) grouped[year] = [];
    grouped[year].push(event);
  });

  const years = Object.keys(grouped).sort((a, b) => $('sortSelect').value === 'desc' ? b.localeCompare(a) : a.localeCompare(b));
  const archiveMarkup = years.map((year) => `
    <section class="archive-year">
      <div class="year-marker"><div class="year-marker__inner"><div class="year-marker__number">${year}</div><div class="year-marker__caption">ROZDZIAŁ ${year}</div><div class="year-marker__ornament">${grouped[year].length} ${grouped[year].length === 1 ? 'MOMENT' : 'MOMENTY'}</div></div></div>
      <div class="event-grid">${grouped[year].map((event, index) => eventCard(event, index)).join('')}</div>
    </section>`).join('');

  $('archiveBoard').innerHTML = archiveMarkup || '<div class="empty-state"><strong>Nic tu nie ma… jeszcze.</strong>Nie znaleziono pasujących momentów. Zmień kategorię lub wyszukiwaną frazę.</div>';
  const count = filtered.length;
  $('resultCount').textContent = `${count} ${count === 1 ? 'MOMENT' : 'MOMENTÓW'}`;
  observeReveals($('archiveBoard'));
}

function showMemory(eventIndex, source = 'archive') {
  const itemIndex = state.visibleEvents.findIndex((event) => event.originalIndex === eventIndex);
  const fallbackIndex = EVENTS.findIndex((event, index) => index === eventIndex);
  state.activeIndex = itemIndex >= 0 ? itemIndex : Math.max(0, fallbackIndex);
  const item = itemIndex >= 0 ? state.visibleEvents[itemIndex] : { ...EVENTS[fallbackIndex], originalIndex: fallbackIndex };
  if (!item || !item.title) return;

  $('modalDate').textContent = formatDate(item.date, true);
  $('modalTitle').textContent = item.title;
  $('modalDescription').textContent = item.description || 'Ten moment jest częścią historii Gamepedii. Został zapisany w archiwum, aby można było do niego wrócić.';
  $('modalCategory').textContent = item.category;
  $('modalStamp').textContent = `MOMENT ${String(item.originalIndex + 1).padStart(2, '0')}`;
  $('memoryModal').classList.add('is-open');
  $('memoryModal').setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  $('modalClose').focus({ preventScroll: true });
  if (source === 'random') showToast('Wspomnienie odnalezione');
}

function moveMemory(step) {
  if (!state.visibleEvents.length) return;
  state.activeIndex = (state.activeIndex + step + state.visibleEvents.length) % state.visibleEvents.length;
  showMemory(state.visibleEvents[state.activeIndex].originalIndex);
}

function closeMemory() {
  $('memoryModal').classList.remove('is-open');
  $('memoryModal').setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function randomMemory() {
  const items = state.visibleEvents.length ? state.visibleEvents : EVENTS.map((event, originalIndex) => ({ ...event, originalIndex }));
  if (!items.length) return;
  const randomIndex = Math.floor(Math.random() * items.length);
  showMemory(items[randomIndex].originalIndex, 'random');
}

function showToast(message) {
  $('toastText').textContent = message;
  $('toast').classList.add('is-visible');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => $('toast').classList.remove('is-visible'), 2200);
}

function observeReveals(root = document) {
  const elements = root.querySelectorAll('.reveal:not(.is-visible), .event-card:not(.is-visible)');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -25px 0px' });
  elements.forEach((element) => observer.observe(element));
}

function animateCounters() {
  document.querySelectorAll('[data-count]').forEach((counter) => {
    const target = Number(counter.dataset.count);
    const start = performance.now();
    const duration = 950;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function updateScrollChrome() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  $('readingProgress').style.width = `${progress}%`;
  document.querySelector('.topbar').classList.toggle('scrolled', window.scrollY > 24);
}

function initPointerGlow() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.addEventListener('pointermove', (event) => {
    const card = event.target.closest('.event-card, .era-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
  }, { passive: true });
}

function initEvents() {
  $('filters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    state.category = button.dataset.category;
    renderFilters();
    renderArchive();
  });
  $('searchInput').addEventListener('input', renderArchive);
  $('sortSelect').addEventListener('change', renderArchive);
  $('archiveBoard').addEventListener('click', (event) => {
    const card = event.target.closest('[data-event-index]');
    if (card) showMemory(Number(card.dataset.eventIndex));
  });
  $('randomHero').addEventListener('click', randomMemory);
  $('randomTop').addEventListener('click', randomMemory);
  $('modalClose').addEventListener('click', closeMemory);
  $('memoryModal').addEventListener('click', (event) => {
    if (event.target.matches('[data-close-modal]')) closeMemory();
  });
  $('prevMemory').addEventListener('click', () => moveMemory(-1));
  $('nextMemory').addEventListener('click', () => moveMemory(1));
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && !$('memoryModal').classList.contains('is-open')) {
      event.preventDefault();
      $('searchInput').focus();
    }
    if (event.key === 'Escape' && $('memoryModal').classList.contains('is-open')) closeMemory();
    if ($('memoryModal').classList.contains('is-open') && event.key === 'ArrowLeft') moveMemory(-1);
    if ($('memoryModal').classList.contains('is-open') && event.key === 'ArrowRight') moveMemory(1);
  });
}

function init() {
  renderEras();
  renderFilters();
  renderArchive();
  observeReveals();
  animateCounters();
  initEvents();
  initPointerGlow();
  updateScrollChrome();
  window.addEventListener('scroll', updateScrollChrome, { passive: true });
  window.addEventListener('resize', updateScrollChrome, { passive: true });
}

document.addEventListener('DOMContentLoaded', init);
