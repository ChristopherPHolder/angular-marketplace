/** Somebody to sign in as. */
export interface WorldAccount {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: 'buyer' | 'seller' | 'staff';
  /** `<area>.<domain>.view` and `.manage`, as the plan names them. */
  readonly permissions: readonly string[];
  /** The company they act for. */
  readonly organization?: string;
  /** The seller that company is. */
  readonly sellerId?: string;
}

const SELLING = [
  'selling.overview',
  'selling.editor',
  'selling.inventory',
  'selling.sales',
  'selling.repricing',
  'selling.promotions',
  'selling.shopfront',
  'selling.reputation',
  'selling.shipping',
  'selling.returns-received',
  'selling.offers-received',
  'selling.team',
  'selling.plans',
  'insights.summary',
  'insights.visibility',
  'insights.search-terms',
  'insights.traffic',
  'insights.engagement',
  'insights.conversion',
  'insights.revenue',
  'insights.customers',
  'insights.benchmarks',
  'insights.ad-impact',
  'insights.forecasts',
  'insights.alerts',
  'insights.exports',
];
const STAFF = [
  'studio.markets',
  'studio.themes',
  'studio.layouts',
  'studio.widget-library',
  'studio.catalog',
  'studio.navigation',
  'studio.texts',
  'studio.notification-rules',
  'studio.publishing',
  'studio.modules',
  'studio.presets',
  'studio.interactions',
  'analytics.health',
  'analytics.sales',
  'operations.moderation',
  'operations.reported',
  'operations.disputes',
];

const everything = (domains: readonly string[]) =>
  domains.flatMap((domain) => [`${domain}.view`, `${domain}.manage`]);

/** The first three people of every market, with the same ids there. */
export const ACCOUNTS: readonly WorldAccount[] = [
  {
    id: 'demo:1',
    name: 'Ada Field',
    email: 'ada.field@mail.invalid',
    role: 'buyer',
    permissions: [],
  },
  {
    id: 'demo:2',
    name: 'Milo Brandt',
    email: 'milo.brandt@mail.invalid',
    role: 'seller',
    permissions: everything(SELLING),
    organization: 'Harbour Supply',
    sellerId: 'demo:1',
  },
  {
    id: 'demo:3',
    name: 'Noor Vale',
    email: 'noor.vale@mail.invalid',
    role: 'staff',
    permissions: everything(STAFF),
    organization: 'The marketplace',
  },
];
