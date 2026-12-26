/** What somebody does. `click` is the link they follow, and `$market` the address of the market. */
export const STEPS = [
  { name: 'Arrive' },
  { name: 'Open a listing', click: 'main a[href*="/listing/details/"]' },
  { name: 'See the bag', click: 'a[href$="/purchase/bag"]' },
  { name: 'Back to the start', click: 'a[href="$market"]' },
  {
    name: 'Open a category',
    click: 'a[href*="/discovery/categories/category/"]',
  },
  {
    name: 'Open a listing from it',
    click: 'main a[href*="/listing/details/"]',
  },
];
