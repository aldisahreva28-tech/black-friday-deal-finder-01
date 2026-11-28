// Rendering: turns a list of deals into cards, and the stats bar into
// numbers. All text comes from data.js; nothing is fetched.

import { CHECKED_ON, discountPct, money } from './data.js';
import { storeLink } from './storeLinks.js';
import { verdictInfo } from './verdict.js';

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const v = verdictInfo(deal.verdict);
  const card = el('article', 'card');

  const top = el('div', 'card-top');
  top.append(el('span', 'store', deal.store), el('span', 'category', deal.category));
  card.append(top);

  const name = el('h3', 'name', deal.name);
  card.append(name);

  const prices = el('div', 'prices');
  const sale = el('span', 'sale', money(deal.sale));
  const usual = el('span', 'usual', money(deal.usual));
  const off = el('span', 'off', `−${pct}%`);
  prices.append(sale, usual, off);
  card.append(prices);

  const saved = el('p', 'saved', `You save ${money(deal.usual - deal.sale)}`);
  card.append(saved);

  const verdict = el('div', `verdict verdict-${deal.verdict}`);
  verdict.append(el('span', 'verdict-label', v.label));
  verdict.append(el('span', 'verdict-evidence', deal.evidence));
  card.append(verdict);

  const meta = el('p', 'meta', `Checked ${CHECKED_ON} · Source: ${deal.source}`);
  card.append(meta);

  const link = el('a', 'store-link', `View at ${deal.store} →`);
  link.href = storeLink(deal.store, deal.name);
  link.target = '_blank';
  link.rel = 'noopener';
  card.append(link);
  return card;
}

export function renderDeals(container, deals) {
  container.replaceChildren();
  if (deals.length === 0) {
    const empty = el('p', 'empty', 'No deals match those filters. Try clearing the search or lowering the minimum discount.');
    container.append(empty);
    return;
  }
  for (const d of deals) container.append(dealCard(d));
}

export function renderStats(bar, deals) {
  const total = deals.length;
  const stores = new Set(deals.map((d) => d.store)).size;
  const newLows = deals.filter((d) => d.verdict === 'new-low').length;
  const avg = total ? Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / total) : 0;
  const best = deals.reduce((a, b) => (discountPct(b) > discountPct(a) ? b : a), deals[0]);
  bar.replaceChildren();
  const items = [
    [`${total}`, 'deals checked'],
    [`${stores}`, 'stores'],
    [`${newLows}`, 'new lows'],
    [`${avg}%`, 'average discount'],
    [best ? money(best.sale) : '—', 'cheapest big TV'],
  ];
  for (const [num, label] of items) {
    const stat = el('div', 'stat');
    stat.append(el('span', 'stat-num', num), el('span', 'stat-label', label));
    bar.append(stat);
  }
}
