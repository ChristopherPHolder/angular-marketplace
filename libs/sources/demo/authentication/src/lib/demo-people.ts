import type { AuthenticatedPerson } from '@marketplace/core/authentication/contract';

/** Somebody to try the demo as. */
export interface DemoPerson extends AuthenticatedPerson {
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
  'earnings.balance',
  'earnings.payouts',
  'earnings.fees',
  'earnings.statements',
  'earnings.tax-reports',
  'earnings.seller-credit',
  'advertising.campaigns',
  'advertising.boosts',
  'advertising.audiences',
  'advertising.creatives',
  'advertising.budgets',
  'advertising.reports',
  'advertising.display',
];
const STAFF = [
  'studio.markets',
  'studio.themes',
  'studio.layouts',
  'studio.widget-library',
  'studio.catalog',
  'studio.navigation',
  'studio.content',
  'studio.texts',
  'studio.media-library',
  'studio.broadcasts',
  'studio.notification-rules',
  'studio.audience-rules',
  'studio.experiments',
  'studio.selling-rules',
  'studio.search-tuning',
  'studio.publishing',
  'studio.sources',
  'studio.imports',
  'studio.modules',
  'studio.legal',
  'studio.web-addresses',
  'studio.presets',
  'studio.interactions',
  'analytics.health',
  'analytics.sales',
  'analytics.acquisition',
  'analytics.funnels',
  'analytics.journeys',
  'analytics.search-quality',
  'analytics.supply',
  'analytics.cohorts',
  'analytics.seller-performance',
  'analytics.widget-performance',
  'analytics.service-quality',
  'analytics.dashboards',
  'analytics.reports',
  'operations.moderation',
  'operations.reported',
  'operations.disputes',
  'operations.fraud',
  'operations.support-desk',
  'operations.people',
  'operations.roles',
  'operations.support-access',
  'operations.seller-admin',
  'operations.order-admin',
  'operations.payment-admin',
  'operations.verification-queue',
  'operations.audit',
  'operations.system',
  'platform.clients',
  'platform.packages',
  'platform.blueprints',
  'platform.source-catalog',
  'platform.releases',
  'platform.usage',
  'platform.billing',
  'platform.incidents',
];

const everything = (domains: readonly string[]) =>
  domains.flatMap((domain) => [`${domain}.view`, `${domain}.manage`]);

/** The first three people of every market in the demo, with the same ids there. */
export const DEMO_PEOPLE: readonly DemoPerson[] = [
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

export function demoPerson(id: string): DemoPerson | undefined {
  return DEMO_PEOPLE.find((one) => one.id === id);
}
