import { RecordViews } from '@marketplace/records/parts/util';

/** What draws every kind of record, by its name. Loaded once somebody asks for it. */
const RECORD_VIEWS: Readonly<Record<string, () => Promise<RecordViews>>> = {
  user: async () => (await import('./user')).userViews,
  address: async () => (await import('./address')).addressViews,
  seller: async () => (await import('./seller')).sellerViews,
  company: async () => (await import('./company')).companyViews,
  client: async () => (await import('./client')).clientViews,
  partner: async () => (await import('./partner')).partnerViews,
  role: async () => (await import('./role')).roleViews,
  category: async () => (await import('./category')).categoryViews,
  listing: async () => (await import('./listing')).listingViews,
  collection: async () => (await import('./collection')).collectionViews,
  'media-asset': async () => (await import('./media-asset')).mediaAssetViews,
  guide: async () => (await import('./guide')).guideViews,
  article: async () => (await import('./article')).articleViews,
  review: async () => (await import('./review')).reviewViews,
  question: async () => (await import('./question')).questionViews,
  catalog: async () => (await import('./catalog')).catalogViews,
  offer: async () => (await import('./offer')).offerViews,
  order: async () => (await import('./order')).orderViews,
  booking: async () => (await import('./booking')).bookingViews,
  quote: async () => (await import('./quote')).quoteViews,
  invoice: async () => (await import('./invoice')).invoiceViews,
  claim: async () => (await import('./claim')).claimViews,
  promotion: async () => (await import('./promotion')).promotionViews,
  subscription: async () => (await import('./subscription')).subscriptionViews,
  contract: async () => (await import('./contract')).contractViews,
  'price-list': async () => (await import('./price-list')).priceListViews,
  'rate-card': async () => (await import('./rate-card')).rateCardViews,
  payment: async () => (await import('./payment')).paymentViews,
  payout: async () => (await import('./payout')).payoutViews,
  'ledger-account': async () =>
    (await import('./ledger-account')).ledgerAccountViews,
  'ledger-entry': async () => (await import('./ledger-entry')).ledgerEntryViews,
  'bank-transaction': async () =>
    (await import('./bank-transaction')).bankTransactionViews,
  budget: async () => (await import('./budget')).budgetViews,
  cover: async () => (await import('./cover')).coverViews,
  report: async () => (await import('./report')).reportViews,
  item: async () => (await import('./item')).itemViews,
  'stock-item': async () => (await import('./stock-item')).stockItemViews,
  'stock-movement': async () =>
    (await import('./stock-movement')).stockMovementViews,
  'storage-place': async () =>
    (await import('./storage-place')).storagePlaceViews,
  supplier: async () => (await import('./supplier')).supplierViews,
  'supplier-price': async () =>
    (await import('./supplier-price')).supplierPriceViews,
  'purchase-order': async () =>
    (await import('./purchase-order')).purchaseOrderViews,
  requisition: async () => (await import('./requisition')).requisitionViews,
  recall: async () => (await import('./recall')).recallViews,
  asset: async () => (await import('./asset')).assetViews,
  shipment: async () => (await import('./shipment')).shipmentViews,
  vehicle: async () => (await import('./vehicle')).vehicleViews,
  route: async () => (await import('./route')).routeViews,
  'delivery-area': async () =>
    (await import('./delivery-area')).deliveryAreaViews,
  carrier: async () => (await import('./carrier')).carrierViews,
  store: async () => (await import('./store')).storeViews,
  till: async () => (await import('./till')).tillViews,
  rental: async () => (await import('./rental')).rentalViews,
  repair: async () => (await import('./repair')).repairViews,
  'auction-sale': async () => (await import('./auction-sale')).auctionSaleViews,
  consignment: async () => (await import('./consignment')).consignmentViews,
  lot: async () => (await import('./lot')).lotViews,
  bidder: async () => (await import('./bidder')).bidderViews,
  bid: async () => (await import('./bid')).bidViews,
  'live-show': async () => (await import('./live-show')).liveShowViews,
  venue: async () => (await import('./venue')).venueViews,
  'venue-event': async () => (await import('./venue-event')).venueEventViews,
  season: async () => (await import('./season')).seasonViews,
  ticket: async () => (await import('./ticket')).ticketViews,
  plan: async () => (await import('./plan')).planViews,
  campaign: async () => (await import('./campaign')).campaignViews,
  'marketing-campaign': async () =>
    (await import('./marketing-campaign')).marketingCampaignViews,
  'message-template': async () =>
    (await import('./message-template')).messageTemplateViews,
  notification: async () => (await import('./notification')).notificationViews,
  conversation: async () => (await import('./conversation')).conversationViews,
  segment: async () => (await import('./segment')).segmentViews,
  experiment: async () => (await import('./experiment')).experimentViews,
  reward: async () => (await import('./reward')).rewardViews,
  goal: async () => (await import('./goal')).goalViews,
  task: async () => (await import('./task')).taskViews,
  shift: async () => (await import('./shift')).shiftViews,
  'time-entry': async () => (await import('./time-entry')).timeEntryViews,
  absence: async () => (await import('./absence')).absenceViews,
  training: async () => (await import('./training')).trainingViews,
  job: async () => (await import('./job')).jobViews,
  'job-application': async () =>
    (await import('./job-application')).jobApplicationViews,
  course: async () => (await import('./course')).courseViews,
  'course-progress': async () =>
    (await import('./course-progress')).courseProgressViews,
  project: async () => (await import('./project')).projectViews,
  document: async () => (await import('./document')).documentViews,
  'abuse-report': async () => (await import('./abuse-report')).abuseReportViews,
  case: async () => (await import('./case')).caseViews,
  'approval-rule': async () =>
    (await import('./approval-rule')).approvalRuleViews,
  'business-rule': async () =>
    (await import('./business-rule')).businessRuleViews,
  policy: async () => (await import('./policy')).policyViews,
  certificate: async () => (await import('./certificate')).certificateViews,
  incident: async () => (await import('./incident')).incidentViews,
  form: async () => (await import('./form')).formViews,
  'form-answer': async () => (await import('./form-answer')).formAnswerViews,
  market: async () => (await import('./market')).marketViews,
  metric: async () => (await import('./metric')).metricViews,
  'source-connection': async () =>
    (await import('./source-connection')).sourceConnectionViews,
  app: async () => (await import('./app')).appViews,
  'installed-app': async () =>
    (await import('./installed-app')).installedAppViews,
  'api-key': async () => (await import('./api-key')).apiKeyViews,
  webhook: async () => (await import('./webhook')).webhookViews,
  'webhook-delivery': async () =>
    (await import('./webhook-delivery')).webhookDeliveryViews,
  'api-request': async () => (await import('./api-request')).apiRequestViews,
  workflow: async () => (await import('./workflow')).workflowViews,
  'workflow-run': async () => (await import('./workflow-run')).workflowRunViews,
  'sync-run': async () => (await import('./sync-run')).syncRunViews,
  release: async () => (await import('./release')).releaseViews,
};

export async function loadRecordViews(kind: string): Promise<RecordViews> {
  const load = RECORD_VIEWS[kind];
  if (!load) throw new Error(`There is no kind of record "${kind}"`);
  return load();
}
