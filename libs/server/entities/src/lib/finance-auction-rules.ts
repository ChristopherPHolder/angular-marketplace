import type { EntityRules } from './entity-rules';

/** Only the company's own people see its books: whoever works in one of these parts of finance. */
const books = (plural: string, ...domains: readonly string[]): EntityRules => ({
  plural,
  read: domains.map((domain) => `finance.${domain}.view`),
  create: domains.map((domain) => `finance.${domain}.manage`),
  staff: domains.map((domain) => `finance.${domain}.manage`),
});

/** Who runs the auctions. */
const SALEROOM = ['sales', 'lots', 'consignments', 'bidders', 'settlement'];
const AUCTIONEERS = SALEROOM.map((domain) => `saleroom.${domain}.manage`);

export const FINANCE_AUCTION_RULES: Readonly<Record<string, EntityRules>> = {
  'ledger-account': books('ledger-accounts', 'ledger', 'accounts'),
  'ledger-entry': books('ledger-entries', 'ledger', 'month-end'),
  'bank-transaction': books('bank-transactions', 'bank-matching'),
  'auction-sale': {
    plural: 'auction-sales',
    read: 'anyone',
    create: AUCTIONEERS,
    staff: AUCTIONEERS,
    publicStatuses: ['planned', 'open', 'closed', 'settled'],
  },
  consignment: {
    plural: 'consignments',
    read: 'theirs',
    create: 'signed-in',
    staff: AUCTIONEERS,
    people: ['consignorId'],
    staffFields: ['commission'],
    staffStatuses: ['accepted', 'listed', 'sold', 'declined'],
  },
  lot: {
    plural: 'lots',
    read: 'anyone',
    create: AUCTIONEERS,
    staff: AUCTIONEERS,
    publicStatuses: ['open', 'sold', 'settled', 'unsold'],
    // Nobody else learns the price below which it isn't sold.
    privateFields: ['reserve'],
    systemFields: ['highest', 'bids'],
  },
  bidder: {
    plural: 'bidders',
    read: 'theirs',
    create: 'signed-in',
    staff: AUCTIONEERS,
    people: ['userId'],
    staffFields: ['status', 'limit', 'depositPaid'],
    systemFields: ['bids', 'won'],
  },
  'marketing-campaign': {
    plural: 'marketing-campaigns',
    read: ['marketing.plan.view', 'marketing.campaigns.view'],
    create: ['marketing.campaigns.manage'],
    staff: ['marketing.plan.manage', 'marketing.campaigns.manage'],
  },
  partner: {
    plural: 'partners',
    read: 'anyone',
    create: 'signed-in',
    staff: ['marketing.partners.manage', 'marketing.creators.manage'],
    publicStatuses: ['active'],
    people: ['userId'],
    privateFields: ['email', 'commission', 'orders', 'earned', 'paid'],
    staffFields: ['status', 'level', 'commission'],
    systemFields: ['orders', 'earned', 'paid'],
  },
};
