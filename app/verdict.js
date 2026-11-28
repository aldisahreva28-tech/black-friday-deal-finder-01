// Verdicts: what the coloured chip on each deal card says, and the score
// (0-100) that orders the "Best verdict first" sort. A new low is the
// strongest signal; a big percentage cut with a big dollar saving comes
// next; a routine sale is an honest, small cut; an inflated one is a
// discount built on a padded list price.

export const VERDICTS = {
  'new-low': { label: 'NEW LOW', rank: 4, blurb: 'Lowest price found this season' },
  strong: { label: 'STRONG DEAL', rank: 3, blurb: 'A real cut, worth buying' },
  routine: { label: 'ROUTINE SALE', rank: 2, blurb: 'A fair cut, nothing special' },
  inflated: { label: 'INFLATED', rank: 1, blurb: 'Discount built on a padded list price' },
};

export function verdictInfo(key) {
  return VERDICTS[key] ?? VERDICTS.routine;
}

// Score a deal for sorting: verdict rank dominates, then discount size,
// then dollars saved. Keeps the best-verdict deals at the top.
export function dealScore(deal) {
  const pct = 1 - deal.sale / deal.usual;
  const saved = deal.usual - deal.sale;
  return verdictInfo(deal.verdict).rank * 1000 + pct * 100 + Math.min(saved, 500) / 10;
}
