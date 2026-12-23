import type { MenuSection, WorkArea } from '@marketplace/core/navigation/ui';

/** A part of the app for the people who run a market, or the company behind it. */
export interface StaffArea extends WorkArea {
  /** Which domains stand together in the menu. Whatever is missing comes last. */
  readonly sections?: Readonly<Record<string, readonly string[]>>;
}

const MARKET = 'The market';
const GOODS = 'Goods';
const PEOPLE = 'People and customers';
const COMPANY = 'The company';

/** In the order of the menu. An area shows once it has a domain somebody may open. */
export const STAFF_AREAS: readonly StaffArea[] = [
  {
    path: 'studio',
    label: 'Studio',
    icon: 'sliders',
    group: MARKET,
    sections: {
      Look: ['themes', 'layouts', 'widget-library', 'presets', 'interactions'],
      'What is sold': ['catalog', 'selling-rules', 'search-tuning'],
      'Words and ways': ['navigation', 'texts', 'legal', 'web-addresses'],
      'Who gets what': [
        'notification-rules',
        'audience-rules',
        'broadcasts',
        'experiments',
      ],
      Data: ['sources', 'imports'],
      'The whole market': ['markets', 'modules', 'publishing'],
    },
  },
  { path: 'content', label: 'Content', icon: 'edit', group: MARKET },
  { path: 'analytics', label: 'Analytics', icon: 'chart', group: MARKET },
  { path: 'operations', label: 'Operations', icon: 'shield', group: MARKET },
  { path: 'records', label: 'Records', icon: 'search', group: MARKET },
  { path: 'automation', label: 'Automation', icon: 'refresh', group: MARKET },
  {
    path: 'trust-safety',
    label: 'Trust and safety',
    icon: 'shield',
    group: MARKET,
  },
  { path: 'commissions', label: 'Commissions', icon: 'receipt', group: MARKET },
  {
    path: 'seller-relations',
    label: 'Seller relations',
    icon: 'users',
    group: MARKET,
  },
  { path: 'reporting', label: 'Reporting', icon: 'chart', group: MARKET },
  {
    path: 'personalization',
    label: 'Personalization',
    icon: 'sparkles',
    group: MARKET,
  },
  { path: 'merchandising', label: 'Merchandising', icon: 'tag', group: MARKET },
  {
    path: 'rules-engine',
    label: 'Rules engine',
    icon: 'sliders',
    group: MARKET,
  },
  { path: 'rewards', label: 'Rewards', icon: 'heart', group: MARKET },
  { path: 'warehouse', label: 'Warehouse', icon: 'package', group: GOODS },
  { path: 'fleet', label: 'Fleet', icon: 'truck', group: GOODS },
  { path: 'stores', label: 'Stores', icon: 'store', group: GOODS },
  { path: 'purchasing', label: 'Purchasing', icon: 'download', group: GOODS },
  { path: 'product-data', label: 'Product data', icon: 'tag', group: GOODS },
  { path: 'repairs', label: 'Repairs', icon: 'settings', group: GOODS },
  { path: 'saleroom', label: 'Saleroom', icon: 'gavel', group: GOODS },
  { path: 'customers', label: 'Customers', icon: 'users', group: PEOPLE },
  { path: 'marketing', label: 'Marketing', icon: 'sparkles', group: PEOPLE },
  { path: 'venues', label: 'Venues', icon: 'map-pin', group: PEOPLE },
  { path: 'staff', label: 'Staff', icon: 'user', group: PEOPLE },
  { path: 'helpdesk', label: 'Helpdesk', icon: 'message', group: COMPANY },
  { path: 'projects', label: 'Projects', icon: 'list', group: COMPANY },
  { path: 'planning', label: 'Planning', icon: 'calendar', group: COMPANY },
  { path: 'fulfilment', label: 'Fulfilment', icon: 'package', group: GOODS },
  {
    path: 'returns-center',
    label: 'Returns center',
    icon: 'refresh',
    group: GOODS,
  },
  {
    path: 'shipping-desk',
    label: 'Shipping desk',
    icon: 'truck',
    group: GOODS,
  },
  { path: 'cross-border', label: 'Cross border', icon: 'globe', group: GOODS },
  { path: 'quality', label: 'Quality', icon: 'check', group: GOODS },
  { path: 'facilities', label: 'Facilities', icon: 'settings', group: COMPANY },
  { path: 'finance', label: 'Finance', icon: 'receipt', group: COMPANY },
  { path: 'compliance', label: 'Compliance', icon: 'lock', group: COMPANY },
  { path: 'platform', label: 'Platform', icon: 'globe', group: COMPANY },
  { path: 'insurance', label: 'Insurance', icon: 'shield', group: COMPANY },
  {
    path: 'sustainability',
    label: 'Sustainability',
    icon: 'sparkles',
    group: COMPANY,
  },
  { path: 'treasury', label: 'Treasury', icon: 'receipt', group: COMPANY },
  { path: 'integrations', label: 'Integrations', icon: 'link', group: COMPANY },
  { path: 'identity', label: 'Identity', icon: 'lock', group: COMPANY },
];

/** The places of one area in their groups. A group without any goes. */
export function sectionsOf(
  { path: area, sections = {} }: StaffArea,
  places: MenuSection['places'],
): readonly MenuSection[] {
  const groups = Object.entries(sections).map(([label, domains]) => ({
    label,
    places: domains.flatMap((domain) =>
      places.filter(({ path }) => path === `${area}/${domain}`),
    ),
  }));
  const placed = new Set(groups.flatMap((group) => group.places));
  const others = places.filter((place) => !placed.has(place));
  return [
    ...groups,
    { label: groups.length ? 'More' : undefined, places: others },
  ].filter((group) => group.places.length);
}
