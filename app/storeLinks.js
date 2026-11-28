// Store links: each deal links out to the store's own search for the
// product name, so the link always lands on that store's listing for the
// product. No product URLs are guessed or stored; the search URL is the
// store's public search endpoint with the product name as the query.

const SEARCH_URLS = {
  Amazon: (q) => `https://www.amazon.com/s?k=${q}`,
  'Best Buy': (q) => `https://www.bestbuy.com/site/searchpage.jsp?st=${q}`,
  Walmart: (q) => `https://www.walmart.com/search?q=${q}`,
  Target: (q) => `https://www.target.com/s?searchTerm=${q}`,
  Costco: (q) => `https://www.costco.com/CatalogSearch?dept=All&keyword=${q}`,
  'Kohl’s': (q) => `https://www.kohls.com/search.jsp?search=${q}`,
  'Lowe’s': (q) => `https://www.lowes.com/search?searchTerm=${q}`,
  'Home Depot': (q) => `https://www.homedepot.com/s/${q}`,
  'Sam’s Club': (q) => `https://www.samsclub.com/s/${q}`,
};

export function storeLink(store, productName) {
  const build = SEARCH_URLS[store];
  if (!build) return '#';
  return build(encodeURIComponent(productName));
}
