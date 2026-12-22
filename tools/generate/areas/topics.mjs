/** What a domain says when something happened, and when it says so. */

/**
 * @property on `create`, a status, `ask` (a form was sent), `save` (settings
 *   were kept), or `tell`: a method somebody calls when they notice
 * @property from the domains this counts for, when they differ
 */
export const TOPICS = {
  'offer.received': { on: 'create', text: 'New offer for {what}', value: 'listingName' },
  'offer.accepted': { on: 'accepted', text: 'Your offer for {what} was accepted. Pay within two days to keep it.', value: 'listingName', tone: 'success', action: ['Pay now', 'checkout.start', 'offerId'] },
  'auction.outbid': { on: 'tell', method: 'tellOutbid', about: 'Somebody was quicker, so the bidder can bid again.', text: 'Somebody bid more than you for {what}', value: 'listingName', tone: 'warning' },
  'order.placed': { on: 'ask', text: 'Your order is in. Thank you!', tone: 'success' },
  'order.shipped': { on: 'sent', text: 'Parcel {what} is on its way', value: 'trackingNumber' },
  'order.cancelled': { on: 'ask', text: 'An order was cancelled before it was sent', tone: 'warning' },
  'return.requested': { on: 'ask', text: 'A buyer wants to send something back' },
  'refund.sent': { on: 'ask', text: 'The seller decided about your return', tone: 'success' },
  'claim.opened': { on: 'create', text: 'New claim: {what}', value: 'subject', tone: 'warning' },
  'claim.resolved': { on: 'decided', text: 'We decided about “{what}”', value: 'subject', tone: 'success' },
  'payout.sent': { on: 'paid', text: 'Payment {what} went out', value: 'reference', tone: 'success' },
  'listing.published': { on: 'create', text: 'New here: {what}', value: 'title' },
  'listing.price-dropped': { on: 'tell', method: 'tellPriceDrop', about: 'Everyone who saved it wants to know.', text: '{what} costs less than before', value: 'title', tone: 'success' },
  'listing.reported': { on: 'create', text: 'Somebody reported {what}', value: 'subjectText', tone: 'warning' },
  'listing.blocked': { on: 'rejected', text: '{what} was taken offline. Open it to see why.', value: 'title', tone: 'danger' },
  'case.opened': { on: 'create', text: 'New case: {what}', value: 'subject' },
  'case.answered': { on: 'ask', text: 'We answered your question', tone: 'success' },
  'identity.submitted': { on: 'ask', text: 'Somebody sent us their document' },
  'identity.approved': { on: 'active', text: 'We know who you are now. Your badge is on your profile.', tone: 'success' },
  'review.posted': { on: 'create', text: 'New review: {what}', value: 'title' },
  'question.asked': { on: 'tell', method: 'tellQuestion', about: 'The seller should answer it soon.', text: 'New question: {what}', value: 'text' },
  'market.published': { on: 'ask', text: 'A new version of the market is live', tone: 'success' },
  'market.announcement': { on: 'create', text: '{what}', value: 'title' },
  'campaign.budget-spent': { on: 'tell', method: 'tellBudgetSpent', about: 'The ads stop until somebody adds money.', text: 'The budget of {what} is used up', value: 'name', tone: 'warning' },
  'insight.triggered': { on: 'tell', method: 'tellInsight', about: 'A number moved further than its owner wanted.', text: '{what}', value: 'title', tone: 'warning' },
  'search.new-match': { on: 'tell', method: 'tellNewMatch', about: 'Something new fits a saved search.', text: 'New match for your search: {what}', value: 'title' },
  'wanted.posted': { on: 'ask', text: 'Somebody is looking for something you may have' },
  'session.new-device': { on: 'tell', method: 'tellNewDevice', about: 'Somebody signed in from somewhere new.', text: '{what} signed in on a new device', value: 'name', tone: 'warning' },
  'role.changed': { on: 'tell', method: 'tellRoleChange', about: 'What this person may do is different now.', text: '{what} has a new role', value: 'name' },
  'support-access.requested': { on: 'ask', text: 'Our support would like to look into your account' },
  'support-access.started': { on: 'tell', method: 'tellAccessStarted', about: 'Goes into the log, so everybody can check it later.', text: 'Support opened the account of {what}', value: 'name' },
  'source.failed': { on: 'tell', method: 'tellFailure', about: 'It stopped answering.', text: '{what} stopped answering', value: 'name', tone: 'danger' },
  'import.finished': { on: 'tell', method: 'tellFinished', about: 'What came in is waiting to be looked at.', text: 'The import from {what} is done', value: 'name', tone: 'success' },
  'module.switched': { on: 'save', text: 'A module was switched on or off' },
};

/** The page an action opens, inside its domain. `undefined` is the first one. */
export const OPENS = {
  'offer.start': 'make-an-offer',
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
  'identity.confirm': 'confirm-it-s-you',
  'company.switch': 'choose-a-company',
  'repricing.start': 'price-suggestions',
};

/** What the button that leads to a status says. */
export const VERBS = {
  accepted: 'Accept', 'action-taken': 'Take it down', active: 'Make active', answered: 'Mark as answered',
  archived: 'Archive', authorized: 'Approve', away: 'Close for a while', blocked: 'Block', cancelled: 'Cancel',
  closed: 'Close', completed: 'Mark as done', confirmed: 'Confirm', connected: 'Connect', countered: 'Ask for more',
  decided: 'Decide', declined: 'Decline', delivered: 'Mark as delivered', dismissed: 'Dismiss', disputed: 'Dispute it',
  draft: 'Back to draft', ended: 'End it', escalated: 'Ask us to decide', hidden: 'Hide', investigating: 'Look into it',
  live: 'Put it online', maintenance: 'Close for repairs', off: 'Switch off', open: 'Open again', paid: 'Mark as paid',
  paused: 'Pause', preparing: 'Start preparing', published: 'Publish', read: 'Mark as read', ready: 'Ready for pickup',
  refunded: 'Pay it back', rejected: 'Reject', returned: 'Send it back', review: 'Send for review', running: 'Start',
  scheduled: 'Schedule again', sent: 'Mark as sent', shipped: 'Mark as sent', sold: 'Mark as sold', solved: 'Mark as solved',
  visible: 'Show', waiting: 'Wait for an answer', 'waiting-for-buyer': 'Ask the buyer', 'waiting-for-seller': 'Ask the seller',
  withdrawn: 'Withdraw', planned: 'Plan it',
};
/** Asks before it does these. */
export const FINAL = ['blocked', 'cancelled', 'closed', 'declined', 'dismissed', 'ended', 'refunded', 'rejected', 'withdrawn'];

/** The numbers of a domain that reports, and what they can be split by. */
export const REPORTS = {
  'insights/summary': [['revenue', 'Revenue', 'money'], ['orders', 'Orders'], ['views', 'Views'], ['rating', 'Rating']],
  'insights/visibility': [['impressions', 'Times shown'], ['position', 'Average place'], ['click-rate', 'Clicks per 100']],
  'insights/search-terms': [['searches', 'Searches'], ['search-clicks', 'Clicks from search']],
  'insights/traffic': [['views', 'Views'], ['visitors', 'Visitors'], ['time-on-page', 'Seconds on a page']],
  'insights/engagement': [['favorites', 'Saved'], ['questions', 'Questions'], ['shares', 'Shared']],
  'insights/conversion': [['orders', 'Orders'], ['bag-adds', 'Put in a bag'], ['conversion', 'Orders per 100 views']],
  'insights/revenue': [['revenue', 'Revenue', 'money'], ['orders', 'Orders'], ['refunds', 'Paid back', 'money']],
  'insights/customers': [['buyers', 'Buyers'], ['repeat-buyers', 'Came back']],
  'insights/benchmarks': [['price-index', 'Price against others'], ['answer-time', 'Hours to answer']],
  'insights/ad-impact': [['ad-orders', 'Orders from ads'], ['ad-spend', 'Spent on ads', 'money']],
  'insights/forecasts': [['demand', 'Expected searches'], ['supply', 'Expected listings']],
  'insights/alerts': [['alerts', 'Alerts']],
  'insights/exports': [['exports', 'Files made']],
  'analytics/health': [['visitors', 'Visitors'], ['orders', 'Orders'], ['new-listings', 'New listings'], ['open-claims', 'Open claims'], ['revenue', 'Revenue', 'money'], ['answer-time', 'Hours to answer']],
  'analytics/sales': [['revenue', 'Revenue', 'money'], ['orders', 'Orders'], ['average-order', 'Average order', 'money']],
  'analytics/acquisition': [['new-visitors', 'New visitors'], ['sign-ups', 'New accounts'], ['cost-per-account', 'Cost of an account', 'money']],
  'analytics/funnels': [['started', 'Started'], ['finished', 'Finished']],
  'analytics/journeys': [['journeys', 'Journeys'], ['steps', 'Steps each']],
  'analytics/search-quality': [['searches', 'Searches'], ['empty-searches', 'Without results'], ['search-clicks', 'Clicks on results']],
  'analytics/supply': [['new-listings', 'New listings'], ['searches', 'Searches'], ['sell-through', 'Sold per 100 listed']],
  'analytics/cohorts': [['returning', 'Came back'], ['sign-ups', 'New accounts']],
  'analytics/seller-performance': [['active-sellers', 'Active sellers'], ['answer-time', 'Hours to answer'], ['revenue', 'Revenue', 'money']],
  'analytics/widget-performance': [['widget-views', 'Seen'], ['widget-clicks', 'Clicked']],
  'analytics/service-quality': [['cases', 'Cases'], ['claims', 'Claims'], ['answer-time', 'Hours to answer']],
  'analytics/dashboards': [['revenue', 'Revenue', 'money'], ['visitors', 'Visitors'], ['orders', 'Orders']],
  'analytics/reports': [['orders', 'Orders'], ['revenue', 'Revenue', 'money']],
};
/** What the first number of a domain is split by. */
export const SPLITS = {
  'insights/visibility': 'place', 'insights/search-terms': 'term', 'insights/traffic': 'source', 'insights/conversion': 'step',
  'insights/revenue': 'listing', 'insights/customers': 'country', 'analytics/sales': 'category', 'analytics/acquisition': 'channel',
  'analytics/funnels': 'step', 'analytics/journeys': 'path', 'analytics/search-quality': 'term', 'analytics/supply': 'category',
  'analytics/seller-performance': 'seller', 'analytics/widget-performance': 'widget', 'analytics/service-quality': 'reason',
};
