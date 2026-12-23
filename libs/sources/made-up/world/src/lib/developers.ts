/** What others built on top of the made-up platform, and what they use for it. */
export interface WorldApp {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly category:
    | 'shipping'
    | 'accounting'
    | 'marketing'
    | 'support'
    | 'stock'
    | 'design';
  readonly permissions: readonly string[];
  readonly places: readonly string[];
  /** A month. Nothing for a free one. */
  readonly price?: number;
}
export interface WorldKey {
  readonly id: string;
  readonly name: string;
  readonly ownerId: string;
  readonly appId?: string;
  readonly mode: 'test' | 'live';
  readonly scopes: readonly string[];
}
export interface WorldWebhook {
  readonly id: string;
  readonly name: string;
  readonly address: string;
  readonly ownerId: string;
  readonly appId?: string;
  readonly topics: readonly string[];
}

const READ = ['listings.read', 'orders.read'];
const APPS: readonly Omit<WorldApp, 'id'>[] = [
  {
    name: 'Parcel Pilot',
    summary: 'Labels for every carrier in one go',
    category: 'shipping',
    permissions: ['orders.read', 'shipments.write'],
    places: ['order', 'menu'],
    price: 19,
  },
  {
    name: 'Ledger Link',
    summary: 'Your sales in your books, every evening',
    category: 'accounting',
    permissions: ['orders.read', 'payouts.read'],
    places: ['settings'],
    price: 29,
  },
  {
    name: 'Review Radar',
    summary: 'Tells you about reviews before others read them',
    category: 'marketing',
    permissions: ['reviews.read'],
    places: ['menu'],
  },
  {
    name: 'Stock Sense',
    summary: 'Says what runs out next week',
    category: 'stock',
    permissions: ['listings.read', 'orders.read'],
    places: ['listing', 'menu'],
    price: 12,
  },
  {
    name: 'Shelf Sync',
    summary: 'The same stock in your shop and here',
    category: 'stock',
    permissions: ['listings.read', 'listings.write'],
    places: ['settings'],
    price: 15,
  },
  {
    name: 'Kind Words',
    summary: 'Suggests an answer to every question',
    category: 'support',
    permissions: ['questions.read', 'questions.write'],
    places: ['listing'],
  },
  {
    name: 'Clear Cut',
    summary: 'Takes the background off your pictures',
    category: 'design',
    permissions: ['listings.read', 'media.write'],
    places: ['listing'],
    price: 9,
  },
  {
    name: 'Customs Desk',
    summary: 'The papers for parcels that cross a border',
    category: 'shipping',
    permissions: ['orders.read', 'documents.write'],
    places: ['order'],
    price: 24,
  },
  {
    name: 'Second Look',
    summary: 'Finds typing mistakes before buyers do',
    category: 'design',
    permissions: ['listings.read'],
    places: ['listing'],
  },
  {
    name: 'Loyal Lot',
    summary: 'Points for people who come back',
    category: 'marketing',
    permissions: ['orders.read', 'promotions.write'],
    places: ['menu', 'settings'],
    price: 39,
  },
  {
    name: 'Route Mate',
    summary: 'Plans the van for the day',
    category: 'shipping',
    permissions: ['orders.read'],
    places: ['menu'],
    price: 22,
  },
  {
    name: 'Tax Tidy',
    summary: 'Puts every sale under the right tax',
    category: 'accounting',
    permissions: ['orders.read', 'invoices.read'],
    places: ['settings'],
    price: 18,
  },
  {
    name: 'Hello Desk',
    summary: 'All your messages in one place',
    category: 'support',
    permissions: ['conversations.read', 'conversations.write'],
    places: ['menu'],
    price: 25,
  },
  {
    name: 'Price Compass',
    summary: 'What others ask for the same thing',
    category: 'marketing',
    permissions: READ,
    places: ['listing'],
    price: 14,
  },
  {
    name: 'Count Along',
    summary: 'Counts the shelves with your phone',
    category: 'stock',
    permissions: ['listings.read', 'listings.write'],
    places: ['menu'],
  },
  {
    name: 'Frame It',
    summary: 'Pictures of your things in a nice room',
    category: 'design',
    permissions: ['listings.read', 'media.write'],
    places: ['listing'],
    price: 11,
  },
];
export const WORLD_APPS: readonly WorldApp[] = APPS.map((app, index) => ({
  ...app,
  id: `demo:${index + 1}`,
}));

const KEYS: readonly Omit<WorldKey, 'id'>[] = [
  {
    name: 'Trying things out',
    ownerId: 'demo:3',
    mode: 'test',
    scopes: ['listings.read', 'orders.read', 'orders.write'],
  },
  {
    name: 'Price import',
    ownerId: 'demo:2',
    mode: 'live',
    scopes: ['listings.read', 'listings.write'],
  },
  {
    name: 'Our website',
    ownerId: 'demo:2',
    mode: 'live',
    scopes: ['listings.read'],
  },
  { name: 'Nightly backup', ownerId: 'demo:3', mode: 'live', scopes: READ },
  { name: 'Before we go live', ownerId: 'demo:2', mode: 'test', scopes: READ },
  {
    name: 'Labels',
    ownerId: 'demo:27',
    appId: 'demo:1',
    mode: 'live',
    scopes: ['orders.read', 'shipments.write'],
  },
  {
    name: 'Books',
    ownerId: 'demo:54',
    appId: 'demo:2',
    mode: 'live',
    scopes: ['orders.read', 'payouts.read'],
  },
  {
    name: 'The old till',
    ownerId: 'demo:3',
    mode: 'live',
    scopes: ['orders.read', 'orders.write'],
  },
];
export const WORLD_KEYS: readonly WorldKey[] = KEYS.map((key, index) => ({
  ...key,
  id: `demo:${index + 1}`,
}));

const WEBHOOKS: readonly Omit<WorldWebhook, 'id'>[] = [
  {
    name: 'Tell the warehouse',
    address: 'https://hooks.warehouse.invalid/orders',
    ownerId: 'demo:3',
    topics: ['order.placed', 'order.cancelled'],
  },
  {
    name: 'Update our books',
    address: 'https://books.invalid/in',
    ownerId: 'demo:54',
    appId: 'demo:2',
    topics: ['order.placed', 'return.requested'],
  },
  {
    name: 'A message in the chat',
    address: 'https://chat.invalid/hooks/7f3a',
    ownerId: 'demo:3',
    topics: ['case.opened', 'claim.opened'],
  },
  {
    name: 'Print the label',
    address: 'https://parcel-pilot.invalid/labels',
    ownerId: 'demo:27',
    appId: 'demo:1',
    topics: ['order.placed'],
  },
  {
    name: 'New things on our website',
    address: 'https://harbour-supply.invalid/new',
    ownerId: 'demo:2',
    topics: ['listing.published'],
  },
  {
    name: 'The old till',
    address: 'https://till.invalid/events',
    ownerId: 'demo:3',
    topics: ['order.placed', 'stock.low'],
  },
];
export const WORLD_WEBHOOKS: readonly WorldWebhook[] = WEBHOOKS.map(
  (webhook, index) => ({ ...webhook, id: `demo:${index + 1}` }),
);
