import { FINANCE_AUCTION_RULES } from './finance-auction-rules';
import { COMPANY_STOCK_ENTITY_RULES } from './entity-rules-company-stock';

/**
 * Who may see and change what. The systems behind us decide more, such as
 * whether an order can still be cancelled; this keeps people out of each
 * other's things before anything is asked.
 */
export interface EntityRules {
  /** In addresses, such as `abuse-reports`. */
  readonly plural: string;
  /**
   * - `anyone`: everything in `publicStatuses`
   * - `theirs`: only who it belongs to
   * - otherwise the permissions of which one is enough
   */
  readonly read: 'anyone' | 'theirs' | readonly string[];
  readonly create: 'anyone' | 'signed-in' | readonly string[];
  /** Sees and changes everything of this kind. */
  readonly staff: readonly string[];
  /** Staff who see everything of this kind, and change nothing. */
  readonly look?: readonly string[];
  /**
   * Staff who see everything of this kind and change only these fields, by
   * permission: whoever gives out roles can't block anybody.
   */
  readonly partly?: Readonly<Record<string, readonly string[]>>;
  readonly publicStatuses?: readonly string[];
  /** In no list, but whoever comes from somewhere else still finds it. */
  readonly unlistedStatuses?: readonly string[];
  /** Fields with the id of a person it belongs to. The first one made it. */
  readonly people?: readonly string[];
  /** Somebody it was given to, without having made it: whose id is in which field, and what they may change. */
  readonly givenTo?: {
    readonly field: string;
    /** Only these values, or any. */
    readonly changes: Readonly<Record<string, readonly string[] | 'any'>>;
  };
  /** The field with the seller it belongs to. */
  readonly seller?: string;
  /** Both sides of the order it is about can see it, and the seller changes it. */
  readonly throughOrder?: boolean;
  /** The seller of the listing it is about is the seller here too. */
  readonly throughListing?: boolean;
  /** Off the market while its seller is, such as one who was blocked. */
  readonly hiddenWithSeller?: boolean;
  /** Fields nobody sees or filters by who isn't staff or the owner. */
  readonly privateFields?: readonly string[];
  /** Fields only staff can set. */
  readonly staffFields?: readonly string[];
  /**
   * What the seller says about something another person made. They can't change
   * the rest, such as the stars of a review, and nobody else can say it for them.
   */
  readonly sellerFields?: readonly string[];
  /**
   * Fields nobody sets here, not even staff: the server itself counts and signs
   * them, such as the published versions of a workflow.
   */
  readonly systemFields?: readonly string[];
  /** Settled once it is made, such as what an order costs. */
  readonly fixedFields?: readonly string[];
  /**
   * What somebody in a shop's team needs, one of these, to change what is the
   * shop's. Without it, whatever `create` asks for. Just looking isn't enough.
   */
  readonly teamNeeds?: readonly string[];
  /** Steps only the seller can take. */
  readonly sellerStatuses?: readonly string[];
  /**
   * Steps only staff can take, by the status they start from:
   * `{ review: ['running'] }`. Nobody else begins with one of them either.
   */
  readonly approvals?: Readonly<Record<string, readonly string[]>>;
  /** What only staff can turn it into, whatever it is now. */
  readonly staffStatuses?: readonly string[];
  /** Those that are up to the maker after all, by the status it has now. */
  readonly makerAnswers?: Readonly<Record<string, readonly string[]>>;
}

/** The parts of automation that keep what they do as a kind of workflow. */
const AUTOMATION = ['workflows', 'templates', 'approvals'];

const CONTENT = ['content.articles.manage'];
const FORMS = [
  'content.forms.manage',
  'content.surveys.manage',
  'content.content-types.manage',
];

export const ENTITY_RULES: Readonly<Record<string, EntityRules>> = {
  ...COMPANY_STOCK_ENTITY_RULES,
  user: {
    plural: 'users',
    read: 'anyone',
    create: 'anyone',
    staff: ['operations.people.manage'],
    look: [
      'operations.people.view',
      'operations.fraud.view',
      'operations.roles.view',
      'operations.verification-queue.view',
      'operations.support-access.view',
    ],
    partly: {
      'operations.roles.manage': ['role'],
      'operations.verification-queue.manage': ['status', 'verified'],
    },
    publicStatuses: ['active'],
    people: ['id'],
    privateFields: ['email', 'phone', 'lastSeenAt', 'purchases'],
    staffFields: ['role', 'status', 'verified'],
  },
  address: {
    plural: 'addresses',
    read: 'theirs',
    create: 'signed-in',
    staff: ['operations.order-admin.manage'],
    people: ['userId'],
  },
  'saved-search': {
    plural: 'saved-searches',
    read: 'theirs',
    create: 'signed-in',
    // What somebody looks for is nobody else's business.
    staff: [],
    people: ['userId'],
    fixedFields: ['query'],
  },
  metric: {
    plural: 'metrics',
    read: ['insights.summary.view', 'analytics.health.view'],
    create: ['analytics.dashboards.manage'],
    staff: ['analytics.dashboards.manage'],
  },
  'media-asset': {
    plural: 'media-assets',
    read: 'anyone',
    create: 'signed-in',
    staff: ['content.media.manage'],
    look: ['content.media.view'],
    publicStatuses: ['ready'],
    people: ['ownerId'],
    // Somebody may have covered something in it, such as a face.
    privateFields: ['original'],
  },
  client: {
    plural: 'clients',
    read: ['platform.clients.view'],
    create: ['platform.clients.manage'],
    staff: ['platform.clients.manage'],
  },
  market: {
    plural: 'markets',
    read: ['studio.markets.view'],
    create: ['studio.markets.manage'],
    staff: ['studio.markets.manage'],
  },
  category: {
    plural: 'categories',
    read: 'anyone',
    create: ['studio.catalog.manage'],
    staff: ['studio.catalog.manage'],
    publicStatuses: ['visible'],
    // What is sold in it still says where it belongs.
    unlistedStatuses: ['hidden'],
  },
  seller: {
    plural: 'sellers',
    read: 'anyone',
    create: 'signed-in',
    teamNeeds: ['selling.shopfront.manage'],
    staff: ['operations.seller-admin.manage'],
    look: ['operations.seller-admin.view'],
    publicStatuses: ['active', 'away'],
    people: ['userId'],
    seller: 'id',
    // The rest is counted, or checked by somebody from the market.
    staffFields: [
      'rating',
      'reviews',
      'sales',
      'answersWithin',
      'verified',
      'joinedAt',
    ],
    // Sellers go on holiday and close, but nobody lets themselves in.
    approvals: {
      pending: ['active', 'away', 'blocked', 'closed'],
      active: ['pending', 'blocked'],
      away: ['pending', 'blocked'],
      blocked: ['pending', 'active', 'away', 'closed'],
      closed: ['pending', 'active', 'away', 'blocked'],
    },
  },
  listing: {
    plural: 'listings',
    read: 'anyone',
    create: ['selling.editor.manage'],
    staff: ['operations.moderation.manage'],
    look: ['operations.moderation.view'],
    publicStatuses: ['live', 'reserved', 'sold'],
    seller: 'sellerId',
    hiddenWithSeller: true,
    approvals: { review: ['live', 'rejected'] },
    // Nobody takes their own listing down for breaking a rule.
    staffStatuses: ['rejected'],
  },
  collection: {
    plural: 'collections',
    read: 'anyone',
    create: CONTENT,
    staff: CONTENT,
    publicStatuses: ['published'],
  },
  guide: {
    plural: 'guides',
    read: 'anyone',
    create: CONTENT,
    staff: CONTENT,
    publicStatuses: ['published'],
  },
  article: {
    plural: 'articles',
    read: 'anyone',
    create: [
      ...CONTENT,
      'content.page-builder.manage',
      'content.social-posts.manage',
    ],
    staff: [
      ...CONTENT,
      'content.page-builder.manage',
      'content.social-posts.manage',
    ],
    look: [
      'content.articles.view',
      'content.home.view',
      'content.calendar.view',
      'content.search-engines.view',
    ],
    partly: {
      // Whoever approves puts it online as well, and that moves the text.
      'content.approvals.manage': [
        'stage',
        'reviewerId',
        'status',
        'publishAt',
        'title',
        'summary',
        'picture',
        'body',
        'changes',
      ],
      'content.calendar.manage': ['status', 'publishAt'],
      'content.translation-desk.manage': ['translations'],
      'content.search-engines.manage': [
        'slug',
        'searchTitle',
        'searchDescription',
        'keyword',
        'unlisted',
      ],
    },
    publicStatuses: ['published'],
    // Whose words these are decides who may approve them.
    systemFields: ['editorId'],
    privateFields: [
      'changes',
      'posts',
      'keyword',
      'stage',
      'editorId',
      'editorName',
      'reviewerId',
      'reviewerName',
    ],
  },
  'message-template': {
    plural: 'message-templates',
    read: ['content.emails.view'],
    create: ['content.emails.manage'],
    staff: ['content.emails.manage'],
  },
  form: {
    plural: 'forms',
    read: 'anyone',
    create: FORMS,
    staff: FORMS,
    look: ['content.forms.view', 'content.surveys.view'],
    publicStatuses: ['open'],
    // Somebody follows a link from an old email. The page says that it closed.
    unlistedStatuses: ['closed'],
    privateFields: ['opened', 'ownerId', 'ownerName'],
  },
  'form-answer': {
    plural: 'form-answers',
    read: ['content.forms.view', 'content.surveys.view'],
    create: FORMS,
    staff: FORMS,
  },
  job: {
    plural: 'jobs',
    read: 'anyone',
    create: ['company-site.applications.manage'],
    staff: ['company-site.applications.manage'],
    look: ['company-site.applications.view'],
    publicStatuses: ['open'],
    // Somebody follows a link they kept. The page says that it is taken.
    unlistedStatuses: ['paused', 'filled', 'closed'],
    privateFields: ['applicants'],
  },
  'job-application': {
    plural: 'job-applications',
    read: ['company-site.applications.view'],
    // Nobody needs an account to apply.
    create: 'anyone',
    staff: ['company-site.applications.manage'],
    staffFields: ['status', 'interviews', 'scores', 'reason'],
  },
  review: {
    plural: 'reviews',
    read: 'anyone',
    create: 'signed-in',
    teamNeeds: ['selling.reputation.manage'],
    staff: ['operations.moderation.manage'],
    publicStatuses: ['published'],
    people: ['authorId'],
    seller: 'sellerId',
    staffFields: ['status'],
    sellerFields: ['answer'],
    fixedFields: ['listingId'],
    systemFields: ['verified', 'helpful', 'writtenAt'],
  },
  comment: {
    plural: 'comments',
    read: 'anyone',
    create: 'signed-in',
    staff: ['operations.moderation.manage'],
    publicStatuses: ['published'],
    people: ['authorId'],
    staffFields: ['status'],
    fixedFields: ['guideId'],
  },
  question: {
    plural: 'questions',
    read: 'anyone',
    create: 'signed-in',
    teamNeeds: ['selling.reputation.manage', 'selling.editor.manage'],
    staff: ['operations.moderation.manage'],
    publicStatuses: ['open', 'answered'],
    people: ['askedById'],
    throughListing: true,
    sellerFields: ['answer'],
    sellerStatuses: ['answered'],
    fixedFields: ['listingId'],
    // Whoever answers does so in their own name.
    systemFields: ['helpful', 'answeredById', 'askedAt', 'answeredAt'],
  },
  booking: {
    plural: 'bookings',
    read: 'theirs',
    create: 'signed-in',
    teamNeeds: ['selling.sales.manage'],
    staff: ['operations.order-admin.manage'],
    people: ['guestId'],
    throughListing: true,
    sellerFields: ['status'],
    sellerStatuses: ['confirmed', 'completed', 'declined', 'missed'],
  },
  offer: {
    plural: 'offers',
    read: 'theirs',
    create: 'signed-in',
    teamNeeds: ['selling.offers-received.manage'],
    staff: ['operations.order-admin.manage'],
    people: ['buyerId'],
    seller: 'sellerId',
    fixedFields: ['listingId', 'askingPrice'],
    sellerFields: ['status', 'counterAmount'],
    sellerStatuses: ['accepted', 'countered', 'declined'],
    // Whoever gets a counter-offer answers it.
    makerAnswers: { countered: ['accepted', 'declined'] },
  },
  bid: {
    plural: 'bids',
    read: 'anyone',
    create: 'signed-in',
    staff: ['operations.fraud.manage'],
    people: ['bidderId'],
    privateFields: ['maximum'],
    staffFields: ['status'],
  },
  order: {
    plural: 'orders',
    read: 'theirs',
    // Whoever buys uses the checkout, which knows the prices.
    create: ['selling.sales.manage', 'operations.order-admin.manage'],
    teamNeeds: ['selling.sales.manage', 'selling.shipping.manage'],
    staff: ['operations.order-admin.manage'],
    look: ['operations.order-admin.view', 'operations.disputes.view'],
    people: ['buyerId'],
    seller: 'sellerId',
    sellerFields: ['status', 'expectedAt'],
    fixedFields: ['lines', 'subtotal', 'delivery', 'tax', 'total'],
    // A buyer may say that it arrived, before the carrier does.
    sellerStatuses: ['paid', 'preparing', 'ready', 'shipped'],
  },
  shipment: {
    plural: 'shipments',
    read: 'theirs',
    create: ['selling.shipping.manage'],
    staff: ['operations.order-admin.manage'],
    look: ['operations.order-admin.view', 'operations.disputes.view'],
    throughOrder: true,
  },
  payment: {
    plural: 'payments',
    read: 'theirs',
    create: 'anyone',
    teamNeeds: ['selling.sales.manage'],
    staff: ['operations.payment-admin.manage'],
    look: ['operations.payment-admin.view', 'operations.fraud.view'],
    partly: { 'operations.fraud.manage': ['status'] },
    people: ['payerId'],
    staffFields: ['status'],
    fixedFields: ['amount', 'orderId'],
    throughOrder: true,
  },
  payout: {
    plural: 'payouts',
    read: 'theirs',
    create: ['earnings.payouts.manage'],
    staff: ['operations.payment-admin.manage'],
    look: ['operations.payment-admin.view'],
    seller: 'sellerId',
    staffFields: ['status'],
  },
  invoice: {
    plural: 'invoices',
    read: 'theirs',
    create: ['earnings.statements.manage'],
    staff: ['operations.order-admin.manage'],
    throughOrder: true,
  },
  claim: {
    plural: 'claims',
    read: 'theirs',
    create: 'signed-in',
    teamNeeds: ['selling.returns-received.manage', 'selling.sales.manage'],
    staff: ['operations.disputes.manage'],
    look: ['operations.disputes.view'],
    people: ['openedById'],
    throughOrder: true,
  },
  promotion: {
    plural: 'promotions',
    read: 'anyone',
    create: ['selling.promotions.manage'],
    staff: ['studio.selling-rules.manage'],
    publicStatuses: ['active'],
    // One without a seller is from the market itself, and only staff changes it.
    seller: 'sellerId',
    hiddenWithSeller: true,
    // Counted at the checkout. Setting it back would undo the limit.
    staffFields: ['used'],
  },
  campaign: {
    plural: 'campaigns',
    // An ad is there to be seen. Whom it is for is no secret, what it costs is.
    read: 'anyone',
    create: ['advertising.campaigns.manage'],
    staff: ['operations.moderation.manage'],
    publicStatuses: ['running'],
    seller: 'advertiserId',
    hiddenWithSeller: true,
    privateFields: ['budget', 'spent', 'impressions', 'clicks', 'sales'],
    staffFields: ['spent', 'impressions', 'clicks', 'sales'],
    approvals: { review: ['running', 'rejected'] },
  },
  conversation: {
    plural: 'conversations',
    read: 'theirs',
    create: 'signed-in',
    staff: ['operations.support-access.manage'],
    look: ['operations.support-access.view'],
    people: ['startedById', 'withId'],
  },
  notification: {
    plural: 'notifications',
    read: 'theirs',
    create: ['studio.broadcasts.manage'],
    staff: ['studio.broadcasts.manage'],
    people: ['recipientId'],
  },
  'abuse-report': {
    plural: 'abuse-reports',
    read: 'theirs',
    create: 'anyone',
    staff: ['operations.reported.manage'],
    look: ['operations.reported.view', 'operations.moderation.view'],
    people: ['reportedById'],
    staffFields: ['decision', 'handledById', 'priority', 'status'],
  },
  case: {
    plural: 'cases',
    read: 'theirs',
    create: 'signed-in',
    staff: ['operations.support-desk.manage'],
    look: ['operations.support-desk.view'],
    people: ['openedById'],
    staffFields: ['assigneeId'],
  },
  'source-connection': {
    plural: 'source-connections',
    read: ['studio.sources.view'],
    create: ['studio.sources.manage'],
    staff: ['studio.sources.manage'],
  },
  quote: {
    plural: 'quotes',
    read: 'theirs',
    create: 'anyone',
    staff: ['operations.order-admin.manage'],
    people: ['customerId'],
  },
  venue: {
    plural: 'venues',
    read: 'anyone',
    create: ['venues.halls.manage'],
    staff: ['venues.halls.manage'],
    look: ['venues.halls.view'],
    publicStatuses: ['open'],
  },
  'venue-event': {
    plural: 'venue-events',
    read: 'anyone',
    create: ['venues.events.manage'],
    staff: ['venues.events.manage'],
    look: ['venues.events.view', 'venues.box-office.view', 'venues.entry.view'],
    partly: {
      'venues.price-plans.manage': ['zones'],
      'venues.holds.manage': ['holds'],
    },
    publicStatuses: ['announced', 'on-sale', 'paused', 'over', 'cancelled'],
    // Whom a place is kept for is between the house and them.
    privateFields: ['holds', 'inside', 'revenue'],
  },
  season: {
    plural: 'seasons',
    read: 'anyone',
    create: ['venues.seasons.manage'],
    staff: ['venues.seasons.manage'],
    look: ['venues.seasons.view'],
    publicStatuses: ['on-sale'],
  },
  ticket: {
    plural: 'tickets',
    // Those for resale, without who sells them and what opens the door.
    read: 'anyone',
    publicStatuses: ['offered'],
    privateFields: [
      'code',
      'holdCode',
      'buyerId',
      'buyerName',
      'holderName',
      'desk',
      'paidWith',
    ],
    // Everybody else buys at the desk, which holds the place first.
    create: ['venues.box-office.manage'],
    staff: ['venues.box-office.manage'],
    look: ['venues.box-office.view', 'venues.entry.view'],
    partly: { 'venues.entry.manage': ['status', 'gate'] },
    people: ['buyerId'],
    fixedFields: ['eventId', 'placeId', 'channel', 'seasonId', 'needsProof'],
    approvals: {
      reserved: ['valid'],
      valid: ['inside'],
      inside: ['outside'],
      outside: ['inside'],
    },
  },
  task: {
    plural: 'tasks',
    read: 'theirs',
    create: ['content.approvals.manage', 'automation.approvals.manage'],
    staff: ['content.approvals.manage', 'automation.approvals.manage'],
    look: ['content.approvals.view', 'automation.approvals.view'],
    people: ['createdById'],
    // Whoever does it says how far they are. What it is, others decide.
    givenTo: {
      field: 'assigneeId',
      changes: {
        status: ['open', 'doing', 'waiting', 'done'],
        steps: 'any',
        note: 'any',
      },
    },
  },
  item: {
    plural: 'items',
    read: ['marketing.launches.view'],
    create: ['marketing.launches.manage'],
    staff: ['marketing.launches.manage'],
  },
  segment: {
    plural: 'segments',
    read: [
      'marketing.campaigns.view',
      'marketing.newsletters.view',
      'marketing.customer-journeys.view',
      'marketing.recommendations.view',
    ],
    create: ['marketing.campaigns.manage'],
    staff: ['marketing.campaigns.manage'],
  },
  store: {
    plural: 'stores',
    read: 'anyone',
    create: ['content.page-builder.manage'],
    staff: ['content.page-builder.manage'],
    publicStatuses: ['open', 'on-a-break'],
  },
  workflow: {
    plural: 'workflows',
    read: AUTOMATION.map((domain) => `automation.${domain}.view`),
    create: AUTOMATION.map((domain) => `automation.${domain}.manage`),
    staff: AUTOMATION.map((domain) => `automation.${domain}.manage`),
    people: ['ownerId'],
    // What runs is the published version, and that is made by publishing. It
    // runs in the name of its owner, so nobody can put somebody else in charge.
    systemFields: [
      ...['ownerId', 'version', 'versions', 'trigger', 'updatedAt'],
      ...['runs', 'successRate', 'lastRunAt'],
    ],
  },
  'workflow-run': {
    plural: 'workflow-runs',
    read: ['automation.runs.view', 'automation.workflows.view'],
    // Runs are written by whoever runs them, and by nobody else.
    create: [],
    staff: [],
  },
  ...FINANCE_AUCTION_RULES,
};

/** `listings` → `listing` */
export const KIND_BY_PLURAL: ReadonlyMap<string, string> = new Map(
  Object.entries(ENTITY_RULES).map(([kind, { plural }]) => [plural, kind]),
);
