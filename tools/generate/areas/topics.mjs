/**
 * What a domain says when something happened, and when it says so. Whoever did
 * it reads this. The other side hears about it from the server, in words of
 * its own: see `live/tell-people.ts` in the app.
 */

/**
 * @property on `create`, a status, `send` (a form was sent), `save` (settings
 *   were kept), or the operation in `OPERATIONS` that makes it happen
 * @property when the status a new one must have, for topics on `create`
 * @property from the domains this counts for, when they differ
 */
export const TOPICS = {
  'offer.received': {
    on: 'create',
    text: 'The seller has your offer for {what}',
    value: 'listingName',
  },
  'offer.accepted': {
    on: 'accepted',
    text: 'You accepted the offer for {what}. The buyer has two days to pay.',
    value: 'listingName',
    tone: 'success',
  },
  'auction.outbid': {
    on: 'create',
    when: 'outbid',
    text: 'Somebody bid more than you for {what}',
    value: 'listingName',
    tone: 'warning',
  },
  'order.placed': {
    on: 'send',
    text: 'Your order is in. Thank you!',
    tone: 'success',
  },
  'order.shipped': {
    on: 'sent',
    text: 'We told the buyer that parcel {what} is on its way',
    value: 'trackingNumber',
    tone: 'success',
  },
  'order.cancelled': {
    on: 'send',
    text: 'The order is cancelled',
  },
  'return.requested': {
    on: 'create',
    text: 'The seller knows that you want to send back something from order {what}',
    value: 'orderName',
  },
  'refund.sent': {
    on: 'decided',
    text: 'The buyer has your answer about order {what}',
    value: 'orderName',
    tone: 'success',
  },
  'claim.opened': {
    on: 'create',
    text: 'We passed “{what}” on to the seller',
    value: 'subject',
  },
  'claim.resolved': {
    on: 'decided',
    text: 'We decided about “{what}”',
    value: 'subject',
    tone: 'success',
  },
  'payout.sent': {
    on: 'paid',
    text: 'Payment {what} went out',
    value: 'reference',
    tone: 'success',
  },
  'listing.published': {
    on: 'create',
    text: 'New here: {what}',
    value: 'title',
  },
  'listing.price-dropped': {
    on: 'reprice',
    text: '{what} costs less than before',
    value: 'title',
    tone: 'success',
  },
  'listing.reported': {
    on: 'create',
    text: 'Somebody reported {what}',
    value: 'subjectText',
    tone: 'warning',
  },
  'listing.blocked': {
    on: 'rejected',
    text: '{what} was taken offline. Open it to see why.',
    value: 'title',
    tone: 'danger',
  },
  'case.opened': { on: 'create', text: 'New case: {what}', value: 'subject' },
  'case.answered': {
    on: 'send',
    text: 'We answered your question',
    tone: 'success',
  },
  'identity.submitted': { on: 'send', text: 'Somebody sent us their document' },
  'identity.approved': {
    on: 'active',
    text: 'We know who you are now. Your badge is on your profile.',
    tone: 'success',
  },
  'review.posted': { on: 'create', text: 'New review: {what}', value: 'title' },
  'question.asked': {
    on: 'create',
    text: 'New question: {what}',
    value: 'text',
  },
  'market.published': {
    on: 'send',
    text: 'A new version of the market is live',
    tone: 'success',
  },
  'market.announcement': { on: 'create', text: '{what}', value: 'title' },
  'campaign.budget-spent': {
    on: 'spend',
    text: 'The budget of {what} is used up',
    value: 'name',
    tone: 'warning',
  },
  'insight.triggered': {
    on: 'create',
    text: '{what}',
    value: 'title',
    tone: 'warning',
  },
  'search.new-match': {
    on: 'create',
    text: 'New match for your search: {what}',
    value: 'title',
  },
  'wanted.posted': {
    on: 'send',
    text: 'Somebody is looking for something you may have',
  },
  'session.new-device': {
    on: 'recordSignIn',
    text: 'You signed in on a new device. If that wasn’t you, change your password.',
    tone: 'warning',
  },
  'role.changed': {
    on: 'assign',
    text: '{what} has a new role',
    value: 'name',
  },
  'support-access.requested': {
    on: 'send',
    text: 'Our support would like to look into your account',
  },
  'support-access.started': {
    on: 'openAccount',
    text: 'Support opened the account of {what}',
    value: 'name',
  },
  'source.failed': {
    on: 'check',
    when: 'failing',
    text: '{what} stopped answering',
    value: 'name',
    tone: 'danger',
  },
  'import.finished': {
    on: 'check',
    when: 'connected',
    text: 'The import from {what} is done',
    value: 'name',
    tone: 'success',
  },
  'module.switched': { on: 'save', text: 'A module was switched on or off' },
};

/** The page an action opens, inside its domain. `undefined` is the first one. */
export const OPENS = {
  'offer.start': 'make-an-offer',
  'quote.start': 'ask-for-a-quote',
  'checkout.start': 'checkout',
  'message.start': undefined,
  'report.start': 'report-a-listing',
  'return.start': 'start-a-return',
  'sign-in.start': 'sign-in',
  'boost.start': 'boost-a-listing',
  'review.write': 'write-a-review',
  'insurance.quote': 'insurance-quote',
  'transport.quote': 'transport-quote',
  'valuation.start': 'value-my-item',
  'quote.start': 'ask-for-a-quote',
  'identity.confirm': 'confirm-identity',
  'company.switch': 'choose-a-company',
  'repricing.start': 'price-suggestions',
  'sign.start': 'sign',
  'requisition.start': 'ask-to-buy-something',
  'trade-in.start': 'trade-in-an-item',
  'consignment.start': 'take-in-a-consignment',
  'absentee-bid.start': 'leave-a-bid',
  'task.start': 'hand-out-a-task',
};

/** What the button that leads to a status says. */
export const VERBS = {
  accepted: 'Accept',
  'action-taken': 'Take it down',
  active: 'Make active',
  answered: 'Mark as answered',
  archived: 'Archive',
  authorized: 'Approve',
  away: 'Close for a while',
  blocked: 'Block',
  cancelled: 'Cancel',
  closed: 'Close',
  completed: 'Mark as done',
  confirmed: 'Confirm',
  connected: 'Connect',
  countered: 'Ask for more',
  decided: 'Decide',
  declined: 'Decline',
  delivered: 'Mark as delivered',
  dismissed: 'Dismiss',
  disputed: 'Dispute it',
  draft: 'Back to draft',
  ended: 'End it',
  escalated: 'Ask us to decide',
  hidden: 'Hide',
  investigating: 'Look into it',
  live: 'Put it online',
  maintenance: 'Close for repairs',
  off: 'Switch off',
  open: 'Open again',
  paid: 'Mark as paid',
  paused: 'Pause',
  preparing: 'Start preparing',
  published: 'Publish',
  read: 'Mark as read',
  ready: 'Ready for pickup',
  refunded: 'Pay it back',
  rejected: 'Reject',
  returned: 'Send it back',
  review: 'Send for review',
  running: 'Start',
  scheduled: 'Schedule again',
  sent: 'Mark as sent',
  shipped: 'Mark as sent',
  sold: 'Mark as sold',
  solved: 'Mark as solved',
  visible: 'Show',
  waiting: 'Wait for an answer',
  'waiting-for-buyer': 'Ask the buyer',
  'waiting-for-seller': 'Ask the seller',
  withdrawn: 'Withdraw',
  planned: 'Plan it',
  approved: 'Approve',
  booked: 'Book it',
  diagnosed: 'Mark as diagnosed',
  doing: 'Start on it',
  done: 'Mark as done',
  ignored: 'Ignore',
  listed: 'Put it in a sale',
  locked: 'Lock',
  matched: 'Mark as matched',
  new: 'Match again',
  offered: 'Offer it',
  overdue: 'Mark as overdue',
  passed: 'Mark as passed',
  posted: 'Post it',
  refused: 'Refuse',
  settled: 'Settle',
  working: 'Start work',
  agreed: 'Agree',
  available: 'Make available',
  driving: 'Start the round',
  expired: 'Mark as expired',
  final: 'Make final',
  finished: 'Finish',
  'on-a-break': 'Take a break',
  ordered: 'Mark as ordered',
  'partly-received': 'Partly received',
  received: 'Mark as received',
  retired: 'Retire',
  workshop: 'Send to the workshop',
  'written-off': 'Write off',
  'at-risk': 'Mark as at risk',
  checking: 'Check it',
  dropped: 'Give it up',
  invited: 'Invite again',
  missed: 'Mark as missed',
  reached: 'Mark as reached',
  resolved: 'Mark as resolved',
  revoked: 'Revoke',
  signed: 'Mark as signed',
  testing: 'Try it out',
  valid: 'Accept as valid',
};
/** Asks before it does these. */
export const FINAL = [
  'blocked',
  'cancelled',
  'closed',
  'declined',
  'dismissed',
  'ended',
  'refunded',
  'rejected',
  'withdrawn',
];

/** The numbers of a domain that reports, and what they can be split by. */
export const REPORTS = {
  'insights/summary': [
    ['revenue', 'Revenue', 'money'],
    ['orders', 'Orders'],
    ['views', 'Views'],
    ['rating', 'Rating'],
  ],
  'insights/visibility': [
    ['impressions', 'Times shown'],
    ['position', 'Average place'],
    ['click-rate', 'Clicks per 100'],
  ],
  'insights/search-terms': [
    ['searches', 'Searches'],
    ['search-clicks', 'Clicks from search'],
  ],
  'insights/traffic': [
    ['views', 'Views'],
    ['visitors', 'Visitors'],
    ['time-on-page', 'Seconds on a page'],
  ],
  'insights/engagement': [
    ['favorites', 'Saved'],
    ['questions', 'Questions'],
    ['shares', 'Shared'],
  ],
  'insights/conversion': [
    ['orders', 'Orders'],
    ['bag-adds', 'Put in a bag'],
    ['conversion', 'Orders per 100 views'],
  ],
  'insights/revenue': [
    ['revenue', 'Revenue', 'money'],
    ['orders', 'Orders'],
    ['refunds', 'Paid back', 'money'],
  ],
  'insights/customers': [
    ['buyers', 'Buyers'],
    ['repeat-buyers', 'Came back'],
  ],
  'insights/benchmarks': [
    ['price-index', 'Price against others'],
    ['answer-time', 'Hours to answer'],
  ],
  'insights/ad-impact': [
    ['ad-orders', 'Orders from ads'],
    ['ad-spend', 'Spent on ads', 'money'],
  ],
  'insights/forecasts': [
    ['demand', 'Expected searches'],
    ['supply', 'Expected listings'],
  ],
  'insights/alerts': [['alerts', 'Alerts']],
  'insights/exports': [['exports', 'Files made']],
  'analytics/health': [
    ['visitors', 'Visitors'],
    ['orders', 'Orders'],
    ['new-listings', 'New listings'],
    ['open-claims', 'Open claims'],
    ['revenue', 'Revenue', 'money'],
    ['answer-time', 'Hours to answer'],
  ],
  'analytics/sales': [
    ['revenue', 'Revenue', 'money'],
    ['orders', 'Orders'],
    ['average-order', 'Average order', 'money'],
  ],
  'analytics/acquisition': [
    ['new-visitors', 'New visitors'],
    ['sign-ups', 'New accounts'],
    ['cost-per-account', 'Cost of an account', 'money'],
  ],
  'analytics/funnels': [
    ['started', 'Started'],
    ['finished', 'Finished'],
  ],
  'analytics/journeys': [
    ['journeys', 'Journeys'],
    ['steps', 'Steps each'],
  ],
  'analytics/search-quality': [
    ['searches', 'Searches'],
    ['empty-searches', 'Without results'],
    ['search-clicks', 'Clicks on results'],
  ],
  'analytics/supply': [
    ['new-listings', 'New listings'],
    ['searches', 'Searches'],
    ['sell-through', 'Sold per 100 listed'],
  ],
  'analytics/cohorts': [
    ['returning', 'Came back'],
    ['sign-ups', 'New accounts'],
  ],
  'analytics/seller-performance': [
    ['active-sellers', 'Active sellers'],
    ['answer-time', 'Hours to answer'],
    ['revenue', 'Revenue', 'money'],
  ],
  'analytics/widget-performance': [
    ['widget-views', 'Seen'],
    ['widget-clicks', 'Clicked'],
  ],
  'analytics/service-quality': [
    ['cases', 'Cases'],
    ['claims', 'Claims'],
    ['answer-time', 'Hours to answer'],
  ],
  'analytics/dashboards': [
    ['revenue', 'Revenue', 'money'],
    ['visitors', 'Visitors'],
    ['orders', 'Orders'],
  ],
  'analytics/reports': [
    ['orders', 'Orders'],
    ['revenue', 'Revenue', 'money'],
  ],
};
/** What the first number of a domain is split by. */
export const SPLITS = {
  'insights/visibility': 'place',
  'insights/search-terms': 'term',
  'insights/traffic': 'source',
  'insights/conversion': 'step',
  'insights/revenue': 'listing',
  'insights/customers': 'country',
  'analytics/sales': 'category',
  'analytics/acquisition': 'channel',
  'analytics/funnels': 'step',
  'analytics/journeys': 'path',
  'analytics/search-quality': 'term',
  'analytics/supply': 'category',
  'analytics/seller-performance': 'seller',
  'analytics/widget-performance': 'widget',
  'analytics/service-quality': 'reason',
};

/** Other numbers a domain splits: the method that does it, and what it is for. */
export const MORE_SPLITS = {
  'insights/search-terms': {
    call: 'missed',
    metric: 'missed-searches',
    by: 'term',
    doc: 'What people searched for without finding anything.',
  },
};

/** What a new one is called where it is made: people ask a question and book a viewing. */
const CREATING = {
  question: 'ask',
  offer: 'offer',
  bid: 'bid',
  review: 'write',
  claim: 'open',
  case: 'open',
  'abuse-report': 'report',
  booking: 'book',
  conversation: 'start',
  payment: 'pay',
  listing: 'publish',
  order: 'place',
  quote: 'request',
  user: 'invite',
  campaign: 'plan',
  promotion: 'plan',
  seller: 'apply',
  guide: 'publish',
  'source-connection': 'connect',
  shipment: 'announce',
  payout: 'schedule',
  invoice: 'issue',
};
const CREATING_AT = {
  'insights/alerts': 'raise',
  'search/saved-searches': 'match',
  'studio/broadcasts': 'announce',
};
export const createVerb = (domain) =>
  CREATING_AT[domain.path] ?? CREATING[domain.main?.name] ?? 'add';

/**
 * Operations with a rule of their own, and what they say when it applies.
 *
 * @property code the method. `push` is replaced by telling others about `subject`
 * @property test what happens, and that others hear of it
 */
export const OPERATIONS = {
  reprice: {
    code: (
      push,
    ) => `/** Remembers what it cost before. Everybody who saved it hears of a lower price. */
  async reprice(listing: Listing, price: Listing['price']): Promise<Listing> {
    const repriced = await this.change(listing.id, { price, previousPrice: listing.price });
    if (price.amount < listing.price.amount) {
      ${push('repriced')}
    }
    return repriced;
  }`,
    tests: (topic) => [
      `it('tells others when something gets cheaper', async () => {
    const { store, listingFake } = createStore();
    const listing = listingMother.build({ price: { amount: 80, currency: 'EUR' } });
    listingFake.setListings([listing]);

    await store.reprice(listing, { amount: 60, currency: 'EUR' });

    expect(listingFake.getListings()).toMatchObject([{ price: { amount: 60 }, previousPrice: { amount: 80 } }]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: '${topic}' }]);
  });`,
      `it('keeps quiet when it gets more expensive', async () => {
    const { store, listingFake } = createStore();
    const listing = listingMother.build({ price: { amount: 80, currency: 'EUR' } });
    listingFake.setListings([listing]);

    await store.reprice(listing, { amount: 90, currency: 'EUR' });

    expect(TestBed.inject(Notifications).open()).toEqual([]);
  });`,
    ],
  },
  spend: {
    code: (
      push,
    ) => `/** Takes money from the budget. Nothing left pauses the campaign. */
  async spend(campaign: Campaign, amount: number): Promise<Campaign> {
    const { budget } = campaign;
    const spent = { currency: budget?.currency ?? ('EUR' as const), amount: (campaign.spent?.amount ?? 0) + amount };
    const isUsedUp = !!budget && spent.amount >= budget.amount;
    const changes = { spent, ...(isUsedUp && { status: 'paused' as const }) };
    const changed = await this.repository.change(campaign.id, changes);
    if (isUsedUp) {
      ${push('changed')}
    }
    this.refresh();
    return changed;
  }`,
    tests: (topic) => [
      `it('pauses a campaign without money, and says so', async () => {
    const { store, campaignFake } = createStore();
    const campaign = campaignMother.build({
      status: 'running',
      budget: { amount: 100, currency: 'EUR' },
      spent: { amount: 95, currency: 'EUR' },
    });
    campaignFake.setCampaigns([campaign]);

    const running = await store.spend(campaign, 2);
    expect(running.status).toBe('running');
    await store.spend(running, 3);

    expect(campaignFake.getCampaigns()).toMatchObject([{ status: 'paused', spent: { amount: 100 } }]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: '${topic}' }]);
  });`,
    ],
  },
  recordSignIn: {
    code: (
      push,
    ) => `/** Somebody signed in from somewhere new, and wants to know if it wasn’t them. */
  recordSignIn(): void {
    ${push()}
    this.refresh();
  }`,
    tests: (topic) => [
      `it('warns about a new device', () => {
    const { store } = createStore();

    store.recordSignIn();

    expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: '${topic}' }]);
  });`,
    ],
  },
  assign: {
    code: (
      push,
    ) => `/** Gives somebody another role. Nothing happens when they have it already. */
  async assign(user: User, role: UserRole): Promise<User> {
    if (user.role === role) return user;
    const assigned = await this.repository.change(user.id, { role });
    ${push('assigned')}
    this.refresh();
    return assigned;
  }`,
    tests: (topic) => [
      `it('tells others about a new role, once', async () => {
    const { store, userFake } = createStore();
    const user = userMother.build({ role: USER_ROLE_OPTIONS[0].value });
    userFake.setUsers([user]);

    const assigned = await store.assign(user, USER_ROLE_OPTIONS[1].value);
    await store.assign(assigned, USER_ROLE_OPTIONS[1].value);

    expect(userFake.getUsers()).toMatchObject([{ role: USER_ROLE_OPTIONS[1].value }]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: '${topic}' }]);
  });`,
    ],
  },
  openAccount: {
    code: (
      push,
    ) => `/** Goes into the log with the reason, so everybody can check it later. */
  async openAccount(user: User, reason: string): Promise<void> {
    await this.send('open-an-account', { reason }, user.id);
    ${push('user')}
  }`,
    tests: (topic) => [
      `it('writes down why support opened an account', async () => {
    const { store, api } = createStore();

    await store.openAccount(userMother.build({ id: 'demo:7' }), 'A parcel got lost');

    expect(api.writes).toMatchObject([{ body: { about: 'demo:7', answers: { reason: 'A parcel got lost' } } }]);
    expect(TestBed.inject(Notifications).about('${topic}')()).toBeDefined();
  });`,
    ],
  },
  check: {
    code: (push, { when }) => `/** Asks again how it is doing. */
  async check(connection: SourceConnection): Promise<SourceConnection> {
    const checked = await this.repository.get(connection.id);
    if (checked.status === '${when}') {
      ${push('checked')}
    }
    this.refresh();
    return checked;
  }`,
    tests: (topic, { when }) => [
      `it('says so when ${when === 'failing' ? 'a source stopped answering' : 'everything came in'}', async () => {
    const { store, sourceConnectionFake } = createStore();
    const connection = sourceConnectionMother.build({ status: 'setup' });
    sourceConnectionFake.setSourceConnections([{ ...connection, status: '${when}' }]);

    await store.check(connection);

    expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: '${topic}' }]);
  });`,
    ],
  },
};

/** A step for the buttons of a page. What people may regret asks twice. */
export const stepOf = (status) =>
  `{ value: '${status}', label: '${VERBS[status]}'${FINAL.includes(status) ? ', isFinal: true' : ''} }`;
