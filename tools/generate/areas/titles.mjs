/** What people read on top of a page whose name says too little. */
const TITLES = {
  'discovery/categories/category-index': 'All categories',
  'discovery/collections/collection-index': 'Collections',
  'discovery/guides/guide-index': 'Guides and advice',
  'discovery/trends/trends': 'What grows right now',
  'insights/summary/insights-home': 'How your shop is doing',
};
export const titleOf = (page) =>
  TITLES[page.configName] ?? page.name[0].toUpperCase() + page.name.slice(1);
