// Deal Verdict — wiring: fills the toolbar from the data, re-renders the
// grid whenever a control changes, and keeps the result count honest.

import { CATEGORIES, CHECKED_NOTE, DEALS, STORES } from './data.js';
import { DEFAULT_FILTERS, applyFilters } from './filters.js';
import { renderDeals, renderStats } from './render.js';

const grid = document.getElementById('grid');
const count = document.getElementById('count');
const statsBar = document.getElementById('stats');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('discount');
const sortSelect = document.getElementById('sort');
const verdictChips = document.querySelectorAll('[data-verdict]');

const filters = { ...DEFAULT_FILTERS };

function fillSelect(select, items, allLabel) {
  for (const item of items) {
    const opt = document.createElement('option');
    opt.value = item;
    opt.textContent = item;
    select.append(opt);
  }
  select.value = 'all';
}

function refresh() {
  const shown = applyFilters(DEALS, filters);
  renderDeals(grid, shown);
  count.textContent = shown.length === DEALS.length
    ? `Showing all ${DEALS.length} deals`
    : `Showing ${shown.length} of ${DEALS.length} deals`;
}

fillSelect(categorySelect, CATEGORIES);
fillSelect(storeSelect, STORES);

searchInput.addEventListener('input', () => { filters.query = searchInput.value; refresh(); });
categorySelect.addEventListener('change', () => { filters.category = categorySelect.value; refresh(); });
storeSelect.addEventListener('change', () => { filters.store = storeSelect.value; refresh(); });
discountSelect.addEventListener('change', () => { filters.minDiscount = Number(discountSelect.value); refresh(); });
sortSelect.addEventListener('change', () => { filters.sort = sortSelect.value; refresh(); });

for (const chip of verdictChips) {
  chip.addEventListener('click', () => {
    filters.verdict = chip.dataset.verdict;
    for (const c of verdictChips) c.classList.toggle('active', c === chip);
    refresh();
  });
}

document.getElementById('checked-note').textContent = CHECKED_NOTE;
renderStats(statsBar, DEALS);
refresh();
