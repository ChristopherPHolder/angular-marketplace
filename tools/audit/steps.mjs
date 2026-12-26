/**
 * What somebody does. `click` is the link they follow, and `$market` the address
 * of the market. `onlyIfThere` leaves the step out where a market has no such
 * link: nobody puts a house into a bag, and who sells one thing has no categories.
 */
export const STEPS = [
  { name: 'Arrive' },
  { name: 'Open a listing', click: 'main a[href*="/listing/details/"]' },
  {
    name: 'See the bag',
    click: 'a[href$="/purchase/bag"]',
    onlyIfThere: true,
  },
  { name: 'Back to the start', click: 'a[href="$market"]' },
  {
    name: 'Open a category',
    click: 'a[href*="/discovery/categories/category/"]',
    onlyIfThere: true,
  },
  {
    name: 'Open a listing from it',
    click: 'main a[href*="/listing/details/"]',
  },
];
