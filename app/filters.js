// Filtering and sorting: the state the toolbar controls, and the one
// function that turns the full deal list into the list on screen.

import { dealScore } from './verdict.js';

export const DEFAULT_FILTERS = {
  query: '',
  category: 'all',
  store: 'all',
  minDiscount: 0,
  verdict: 'all',
  sort: 'verdict',
};

export function applyFilters(deals, f) {
  const q = f.query.trim().toLowerCase();
  const list = deals.filter((d) => {
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    if (f.category !== 'all' && d.category !== f.category) return false;
    if (f.store !== 'all' && d.store !== f.store) return false;
    if (f.verdict !== 'all' && d.verdict !== f.verdict) return false;
    const pct = Math.round((1 - d.sale / d.usual) * 100);
    if (pct < f.minDiscount) return false;
    return true;
  });
  switch (f.sort) {
    case 'discount':
      list.sort((a, b) => (1 - b.sale / b.usual) - (1 - a.sale / a.usual));
      break;
    case 'price-low':
      list.sort((a, b) => a.sale - b.sale);
      break;
    case 'price-high':
      list.sort((a, b) => b.sale - a.sale);
      break;
    case 'saved':
      list.sort((a, b) => (b.usual - b.sale) - (a.usual - a.sale));
      break;
    default: // 'verdict'
      list.sort((a, b) => dealScore(b) - dealScore(a));
  }
  return list;
}
