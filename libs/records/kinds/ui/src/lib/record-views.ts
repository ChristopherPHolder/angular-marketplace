import { AnyThing, KindViews } from '@marketplace/core/kinds/util';

/** What draws each kind of record, by its name. */
const RECORD_VIEWS: Readonly<
  Record<string, () => Promise<KindViews<AnyThing>>>
> = {
  user: () => import('@marketplace/entities/user/ui').then((m) => m.USER_VIEWS),
  address: () =>
    import('@marketplace/entities/address/ui').then((m) => m.ADDRESS_VIEWS),
  seller: () =>
    import('@marketplace/entities/seller/ui').then((m) => m.SELLER_VIEWS),
  company: () =>
    import('@marketplace/entities/company/ui').then((m) => m.COMPANY_VIEWS),
  client: () =>
    import('@marketplace/entities/client/ui').then((m) => m.CLIENT_VIEWS),
  partner: () =>
    import('@marketplace/entities/partner/ui').then((m) => m.PARTNER_VIEWS),
  role: () => import('@marketplace/entities/role/ui').then((m) => m.ROLE_VIEWS),
  category: () =>
    import('@marketplace/entities/category/ui').then((m) => m.CATEGORY_VIEWS),
  listing: () =>
    import('@marketplace/entities/listing/ui').then((m) => m.LISTING_VIEWS),
  collection: () =>
    import('@marketplace/entities/collection/ui').then(
      (m) => m.COLLECTION_VIEWS,
    ),
  'media-asset': () =>
    import('@marketplace/entities/media-asset/ui').then(
      (m) => m.MEDIA_ASSET_VIEWS,
    ),
  guide: () =>
    import('@marketplace/entities/guide/ui').then((m) => m.GUIDE_VIEWS),
  article: () =>
    import('@marketplace/entities/article/ui').then((m) => m.ARTICLE_VIEWS),
  review: () =>
    import('@marketplace/entities/review/ui').then((m) => m.REVIEW_VIEWS),
  question: () =>
    import('@marketplace/entities/question/ui').then((m) => m.QUESTION_VIEWS),
  catalog: () =>
    import('@marketplace/entities/catalog/ui').then((m) => m.CATALOG_VIEWS),
  offer: () =>
    import('@marketplace/entities/offer/ui').then((m) => m.OFFER_VIEWS),
  order: () =>
    import('@marketplace/entities/order/ui').then((m) => m.ORDER_VIEWS),
  booking: () =>
    import('@marketplace/entities/booking/ui').then((m) => m.BOOKING_VIEWS),
  quote: () =>
    import('@marketplace/entities/quote/ui').then((m) => m.QUOTE_VIEWS),
  invoice: () =>
    import('@marketplace/entities/invoice/ui').then((m) => m.INVOICE_VIEWS),
  claim: () =>
    import('@marketplace/entities/claim/ui').then((m) => m.CLAIM_VIEWS),
  promotion: () =>
    import('@marketplace/entities/promotion/ui').then((m) => m.PROMOTION_VIEWS),
  subscription: () =>
    import('@marketplace/entities/subscription/ui').then(
      (m) => m.SUBSCRIPTION_VIEWS,
    ),
  contract: () =>
    import('@marketplace/entities/contract/ui').then((m) => m.CONTRACT_VIEWS),
  'price-list': () =>
    import('@marketplace/entities/price-list/ui').then(
      (m) => m.PRICE_LIST_VIEWS,
    ),
  'rate-card': () =>
    import('@marketplace/entities/rate-card/ui').then((m) => m.RATE_CARD_VIEWS),
  payment: () =>
    import('@marketplace/entities/payment/ui').then((m) => m.PAYMENT_VIEWS),
  payout: () =>
    import('@marketplace/entities/payout/ui').then((m) => m.PAYOUT_VIEWS),
  'ledger-account': () =>
    import('@marketplace/entities/ledger-account/ui').then(
      (m) => m.LEDGER_ACCOUNT_VIEWS,
    ),
  'ledger-entry': () =>
    import('@marketplace/entities/ledger-entry/ui').then(
      (m) => m.LEDGER_ENTRY_VIEWS,
    ),
  'bank-transaction': () =>
    import('@marketplace/entities/bank-transaction/ui').then(
      (m) => m.BANK_TRANSACTION_VIEWS,
    ),
  budget: () =>
    import('@marketplace/entities/budget/ui').then((m) => m.BUDGET_VIEWS),
  cover: () =>
    import('@marketplace/entities/cover/ui').then((m) => m.COVER_VIEWS),
  report: () =>
    import('@marketplace/entities/report/ui').then((m) => m.REPORT_VIEWS),
  item: () => import('@marketplace/entities/item/ui').then((m) => m.ITEM_VIEWS),
  'stock-item': () =>
    import('@marketplace/entities/stock-item/ui').then(
      (m) => m.STOCK_ITEM_VIEWS,
    ),
  'stock-movement': () =>
    import('@marketplace/entities/stock-movement/ui').then(
      (m) => m.STOCK_MOVEMENT_VIEWS,
    ),
  'storage-place': () =>
    import('@marketplace/entities/storage-place/ui').then(
      (m) => m.STORAGE_PLACE_VIEWS,
    ),
  supplier: () =>
    import('@marketplace/entities/supplier/ui').then((m) => m.SUPPLIER_VIEWS),
  'supplier-price': () =>
    import('@marketplace/entities/supplier-price/ui').then(
      (m) => m.SUPPLIER_PRICE_VIEWS,
    ),
  'purchase-order': () =>
    import('@marketplace/entities/purchase-order/ui').then(
      (m) => m.PURCHASE_ORDER_VIEWS,
    ),
  requisition: () =>
    import('@marketplace/entities/requisition/ui').then(
      (m) => m.REQUISITION_VIEWS,
    ),
  recall: () =>
    import('@marketplace/entities/recall/ui').then((m) => m.RECALL_VIEWS),
  asset: () =>
    import('@marketplace/entities/asset/ui').then((m) => m.ASSET_VIEWS),
  shipment: () =>
    import('@marketplace/entities/shipment/ui').then((m) => m.SHIPMENT_VIEWS),
  vehicle: () =>
    import('@marketplace/entities/vehicle/ui').then((m) => m.VEHICLE_VIEWS),
  route: () =>
    import('@marketplace/entities/route/ui').then((m) => m.ROUTE_VIEWS),
  'delivery-area': () =>
    import('@marketplace/entities/delivery-area/ui').then(
      (m) => m.DELIVERY_AREA_VIEWS,
    ),
  carrier: () =>
    import('@marketplace/entities/carrier/ui').then((m) => m.CARRIER_VIEWS),
  store: () =>
    import('@marketplace/entities/store/ui').then((m) => m.STORE_VIEWS),
  till: () => import('@marketplace/entities/till/ui').then((m) => m.TILL_VIEWS),
  rental: () =>
    import('@marketplace/entities/rental/ui').then((m) => m.RENTAL_VIEWS),
  repair: () =>
    import('@marketplace/entities/repair/ui').then((m) => m.REPAIR_VIEWS),
  'auction-sale': () =>
    import('@marketplace/entities/auction-sale/ui').then(
      (m) => m.AUCTION_SALE_VIEWS,
    ),
  consignment: () =>
    import('@marketplace/entities/consignment/ui').then(
      (m) => m.CONSIGNMENT_VIEWS,
    ),
  lot: () => import('@marketplace/entities/lot/ui').then((m) => m.LOT_VIEWS),
  bidder: () =>
    import('@marketplace/entities/bidder/ui').then((m) => m.BIDDER_VIEWS),
  bid: () => import('@marketplace/entities/bid/ui').then((m) => m.BID_VIEWS),
  'live-show': () =>
    import('@marketplace/entities/live-show/ui').then((m) => m.LIVE_SHOW_VIEWS),
  venue: () =>
    import('@marketplace/entities/venue/ui').then((m) => m.VENUE_VIEWS),
  'venue-event': () =>
    import('@marketplace/entities/venue-event/ui').then(
      (m) => m.VENUE_EVENT_VIEWS,
    ),
  season: () =>
    import('@marketplace/entities/season/ui').then((m) => m.SEASON_VIEWS),
  ticket: () =>
    import('@marketplace/entities/ticket/ui').then((m) => m.TICKET_VIEWS),
  plan: () => import('@marketplace/entities/plan/ui').then((m) => m.PLAN_VIEWS),
  campaign: () =>
    import('@marketplace/entities/campaign/ui').then((m) => m.CAMPAIGN_VIEWS),
  'marketing-campaign': () =>
    import('@marketplace/entities/marketing-campaign/ui').then(
      (m) => m.MARKETING_CAMPAIGN_VIEWS,
    ),
  'message-template': () =>
    import('@marketplace/entities/message-template/ui').then(
      (m) => m.MESSAGE_TEMPLATE_VIEWS,
    ),
  notification: () =>
    import('@marketplace/entities/notification/ui').then(
      (m) => m.NOTIFICATION_VIEWS,
    ),
  conversation: () =>
    import('@marketplace/entities/conversation/ui').then(
      (m) => m.CONVERSATION_VIEWS,
    ),
  segment: () =>
    import('@marketplace/entities/segment/ui').then((m) => m.SEGMENT_VIEWS),
  experiment: () =>
    import('@marketplace/entities/experiment/ui').then(
      (m) => m.EXPERIMENT_VIEWS,
    ),
  reward: () =>
    import('@marketplace/entities/reward/ui').then((m) => m.REWARD_VIEWS),
  goal: () => import('@marketplace/entities/goal/ui').then((m) => m.GOAL_VIEWS),
  task: () => import('@marketplace/entities/task/ui').then((m) => m.TASK_VIEWS),
  shift: () =>
    import('@marketplace/entities/shift/ui').then((m) => m.SHIFT_VIEWS),
  'time-entry': () =>
    import('@marketplace/entities/time-entry/ui').then(
      (m) => m.TIME_ENTRY_VIEWS,
    ),
  absence: () =>
    import('@marketplace/entities/absence/ui').then((m) => m.ABSENCE_VIEWS),
  training: () =>
    import('@marketplace/entities/training/ui').then((m) => m.TRAINING_VIEWS),
  job: () => import('@marketplace/entities/job/ui').then((m) => m.JOB_VIEWS),
  'job-application': () =>
    import('@marketplace/entities/job-application/ui').then(
      (m) => m.JOB_APPLICATION_VIEWS,
    ),
  course: () =>
    import('@marketplace/entities/course/ui').then((m) => m.COURSE_VIEWS),
  'course-progress': () =>
    import('@marketplace/entities/course-progress/ui').then(
      (m) => m.COURSE_PROGRESS_VIEWS,
    ),
  project: () =>
    import('@marketplace/entities/project/ui').then((m) => m.PROJECT_VIEWS),
  document: () =>
    import('@marketplace/entities/document/ui').then((m) => m.DOCUMENT_VIEWS),
  'abuse-report': () =>
    import('@marketplace/entities/abuse-report/ui').then(
      (m) => m.ABUSE_REPORT_VIEWS,
    ),
  case: () => import('@marketplace/entities/case/ui').then((m) => m.CASE_VIEWS),
  'approval-rule': () =>
    import('@marketplace/entities/approval-rule/ui').then(
      (m) => m.APPROVAL_RULE_VIEWS,
    ),
  'business-rule': () =>
    import('@marketplace/entities/business-rule/ui').then(
      (m) => m.BUSINESS_RULE_VIEWS,
    ),
  policy: () =>
    import('@marketplace/entities/policy/ui').then((m) => m.POLICY_VIEWS),
  certificate: () =>
    import('@marketplace/entities/certificate/ui').then(
      (m) => m.CERTIFICATE_VIEWS,
    ),
  incident: () =>
    import('@marketplace/entities/incident/ui').then((m) => m.INCIDENT_VIEWS),
  form: () => import('@marketplace/entities/form/ui').then((m) => m.FORM_VIEWS),
  'form-answer': () =>
    import('@marketplace/entities/form-answer/ui').then(
      (m) => m.FORM_ANSWER_VIEWS,
    ),
  market: () =>
    import('@marketplace/entities/market/ui').then((m) => m.MARKET_VIEWS),
  metric: () =>
    import('@marketplace/entities/metric/ui').then((m) => m.METRIC_VIEWS),
  'source-connection': () =>
    import('@marketplace/entities/source-connection/ui').then(
      (m) => m.SOURCE_CONNECTION_VIEWS,
    ),
  app: () => import('@marketplace/entities/app/ui').then((m) => m.APP_VIEWS),
  'installed-app': () =>
    import('@marketplace/entities/installed-app/ui').then(
      (m) => m.INSTALLED_APP_VIEWS,
    ),
  'api-key': () =>
    import('@marketplace/entities/api-key/ui').then((m) => m.API_KEY_VIEWS),
  webhook: () =>
    import('@marketplace/entities/webhook/ui').then((m) => m.WEBHOOK_VIEWS),
  'webhook-delivery': () =>
    import('@marketplace/entities/webhook-delivery/ui').then(
      (m) => m.WEBHOOK_DELIVERY_VIEWS,
    ),
  'api-request': () =>
    import('@marketplace/entities/api-request/ui').then(
      (m) => m.API_REQUEST_VIEWS,
    ),
  workflow: () =>
    import('@marketplace/entities/workflow/ui').then((m) => m.WORKFLOW_VIEWS),
  'workflow-run': () =>
    import('@marketplace/entities/workflow-run/ui').then(
      (m) => m.WORKFLOW_RUN_VIEWS,
    ),
  'sync-run': () =>
    import('@marketplace/entities/sync-run/ui').then((m) => m.SYNC_RUN_VIEWS),
  release: () =>
    import('@marketplace/entities/release/ui').then((m) => m.RELEASE_VIEWS),
};

/** What one kind of thing is, and what only it has for its views. */
export async function loadRecordViews(
  kind: string,
): Promise<KindViews<AnyThing>> {
  const load = RECORD_VIEWS[kind];
  if (!load) throw new Error(`There is no kind of record "${kind}"`);
  return load();
}
