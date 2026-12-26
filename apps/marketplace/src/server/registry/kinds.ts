// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Kind, Thing } from '@marketplace/core/kinds/util';
import { USER_KIND } from '@marketplace/entities/user/model';
import { ADDRESS_KIND } from '@marketplace/entities/address/model';
import { METRIC_KIND } from '@marketplace/entities/metric/model';
import { MEDIA_ASSET_KIND } from '@marketplace/entities/media-asset/model';
import { CLIENT_KIND } from '@marketplace/entities/client/model';
import { MARKET_KIND } from '@marketplace/entities/market/model';
import { CATEGORY_KIND } from '@marketplace/entities/category/model';
import { SELLER_KIND } from '@marketplace/entities/seller/model';
import { LISTING_KIND } from '@marketplace/entities/listing/model';
import { COLLECTION_KIND } from '@marketplace/entities/collection/model';
import { GUIDE_KIND } from '@marketplace/entities/guide/model';
import { REVIEW_KIND } from '@marketplace/entities/review/model';
import { COMMENT_KIND } from '@marketplace/entities/comment/model';
import { SAVED_SEARCH_KIND } from '@marketplace/entities/saved-search/model';
import { QUESTION_KIND } from '@marketplace/entities/question/model';
import { BOOKING_KIND } from '@marketplace/entities/booking/model';
import { OFFER_KIND } from '@marketplace/entities/offer/model';
import { BID_KIND } from '@marketplace/entities/bid/model';
import { ORDER_KIND } from '@marketplace/entities/order/model';
import { SHIPMENT_KIND } from '@marketplace/entities/shipment/model';
import { PAYMENT_KIND } from '@marketplace/entities/payment/model';
import { PAYOUT_KIND } from '@marketplace/entities/payout/model';
import { INVOICE_KIND } from '@marketplace/entities/invoice/model';
import { CLAIM_KIND } from '@marketplace/entities/claim/model';
import { PROMOTION_KIND } from '@marketplace/entities/promotion/model';
import { CAMPAIGN_KIND } from '@marketplace/entities/campaign/model';
import { CONVERSATION_KIND } from '@marketplace/entities/conversation/model';
import { NOTIFICATION_KIND } from '@marketplace/entities/notification/model';
import { ABUSE_REPORT_KIND } from '@marketplace/entities/abuse-report/model';
import { CASE_KIND } from '@marketplace/entities/case/model';
import { SOURCE_CONNECTION_KIND } from '@marketplace/entities/source-connection/model';
import { QUOTE_KIND } from '@marketplace/entities/quote/model';
import { TASK_KIND } from '@marketplace/entities/task/model';
import { DOCUMENT_KIND } from '@marketplace/entities/document/model';
import { COMPANY_KIND } from '@marketplace/entities/company/model';
import { BUDGET_KIND } from '@marketplace/entities/budget/model';
import { ITEM_KIND } from '@marketplace/entities/item/model';
import { SEGMENT_KIND } from '@marketplace/entities/segment/model';
import { SUPPLIER_KIND } from '@marketplace/entities/supplier/model';
import { SUPPLIER_PRICE_KIND } from '@marketplace/entities/supplier-price/model';
import { PURCHASE_ORDER_KIND } from '@marketplace/entities/purchase-order/model';
import { STORAGE_PLACE_KIND } from '@marketplace/entities/storage-place/model';
import { STOCK_ITEM_KIND } from '@marketplace/entities/stock-item/model';
import { STOCK_MOVEMENT_KIND } from '@marketplace/entities/stock-movement/model';
import { VEHICLE_KIND } from '@marketplace/entities/vehicle/model';
import { ROUTE_KIND } from '@marketplace/entities/route/model';
import { DELIVERY_AREA_KIND } from '@marketplace/entities/delivery-area/model';
import { STORE_KIND } from '@marketplace/entities/store/model';
import { TILL_KIND } from '@marketplace/entities/till/model';
import { SHIFT_KIND } from '@marketplace/entities/shift/model';
import { TIME_ENTRY_KIND } from '@marketplace/entities/time-entry/model';
import { ABSENCE_KIND } from '@marketplace/entities/absence/model';
import { TRAINING_KIND } from '@marketplace/entities/training/model';
import { LEDGER_ACCOUNT_KIND } from '@marketplace/entities/ledger-account/model';
import { LEDGER_ENTRY_KIND } from '@marketplace/entities/ledger-entry/model';
import { BANK_TRANSACTION_KIND } from '@marketplace/entities/bank-transaction/model';
import { REQUISITION_KIND } from '@marketplace/entities/requisition/model';
import { RECALL_KIND } from '@marketplace/entities/recall/model';
import { REPAIR_KIND } from '@marketplace/entities/repair/model';
import { AUCTION_SALE_KIND } from '@marketplace/entities/auction-sale/model';
import { CONSIGNMENT_KIND } from '@marketplace/entities/consignment/model';
import { LOT_KIND } from '@marketplace/entities/lot/model';
import { BIDDER_KIND } from '@marketplace/entities/bidder/model';
import { ARTICLE_KIND } from '@marketplace/entities/article/model';
import { MESSAGE_TEMPLATE_KIND } from '@marketplace/entities/message-template/model';
import { FORM_KIND } from '@marketplace/entities/form/model';
import { FORM_ANSWER_KIND } from '@marketplace/entities/form-answer/model';
import { MARKETING_CAMPAIGN_KIND } from '@marketplace/entities/marketing-campaign/model';
import { PARTNER_KIND } from '@marketplace/entities/partner/model';
import { JOB_KIND } from '@marketplace/entities/job/model';
import { JOB_APPLICATION_KIND } from '@marketplace/entities/job-application/model';
import { APP_KIND } from '@marketplace/entities/app/model';
import { WORKFLOW_KIND } from '@marketplace/entities/workflow/model';
import { WORKFLOW_RUN_KIND } from '@marketplace/entities/workflow-run/model';
import { INSTALLED_APP_KIND } from '@marketplace/entities/installed-app/model';
import { API_KEY_KIND } from '@marketplace/entities/api-key/model';
import { WEBHOOK_KIND } from '@marketplace/entities/webhook/model';
import { WEBHOOK_DELIVERY_KIND } from '@marketplace/entities/webhook-delivery/model';
import { API_REQUEST_KIND } from '@marketplace/entities/api-request/model';
import { COURSE_KIND } from '@marketplace/entities/course/model';
import { COURSE_PROGRESS_KIND } from '@marketplace/entities/course-progress/model';
import { LIVE_SHOW_KIND } from '@marketplace/entities/live-show/model';
import { VENUE_KIND } from '@marketplace/entities/venue/model';
import { VENUE_EVENT_KIND } from '@marketplace/entities/venue-event/model';
import { SEASON_KIND } from '@marketplace/entities/season/model';
import { TICKET_KIND } from '@marketplace/entities/ticket/model';
import { PLAN_KIND } from '@marketplace/entities/plan/model';
import { ASSET_KIND } from '@marketplace/entities/asset/model';
import { CARRIER_KIND } from '@marketplace/entities/carrier/model';
import { APPROVAL_RULE_KIND } from '@marketplace/entities/approval-rule/model';
import { BUSINESS_RULE_KIND } from '@marketplace/entities/business-rule/model';
import { CATALOG_KIND } from '@marketplace/entities/catalog/model';
import { CERTIFICATE_KIND } from '@marketplace/entities/certificate/model';
import { CONTRACT_KIND } from '@marketplace/entities/contract/model';
import { COVER_KIND } from '@marketplace/entities/cover/model';
import { EXPERIMENT_KIND } from '@marketplace/entities/experiment/model';
import { GOAL_KIND } from '@marketplace/entities/goal/model';
import { INCIDENT_KIND } from '@marketplace/entities/incident/model';
import { POLICY_KIND } from '@marketplace/entities/policy/model';
import { PRICE_LIST_KIND } from '@marketplace/entities/price-list/model';
import { PROJECT_KIND } from '@marketplace/entities/project/model';
import { RATE_CARD_KIND } from '@marketplace/entities/rate-card/model';
import { RELEASE_KIND } from '@marketplace/entities/release/model';
import { RENTAL_KIND } from '@marketplace/entities/rental/model';
import { REPORT_KIND } from '@marketplace/entities/report/model';
import { REWARD_KIND } from '@marketplace/entities/reward/model';
import { ROLE_KIND } from '@marketplace/entities/role/model';
import { SUBSCRIPTION_KIND } from '@marketplace/entities/subscription/model';
import { SYNC_RUN_KIND } from '@marketplace/entities/sync-run/model';

/** Everything a market keeps records of, by name. */
export const kinds: Readonly<Record<string, Pick<Kind<Thing>, 'read'>>> = {
  user: USER_KIND,
  address: ADDRESS_KIND,
  metric: METRIC_KIND,
  'media-asset': MEDIA_ASSET_KIND,
  client: CLIENT_KIND,
  market: MARKET_KIND,
  category: CATEGORY_KIND,
  seller: SELLER_KIND,
  listing: LISTING_KIND,
  collection: COLLECTION_KIND,
  guide: GUIDE_KIND,
  review: REVIEW_KIND,
  comment: COMMENT_KIND,
  'saved-search': SAVED_SEARCH_KIND,
  question: QUESTION_KIND,
  booking: BOOKING_KIND,
  offer: OFFER_KIND,
  bid: BID_KIND,
  order: ORDER_KIND,
  shipment: SHIPMENT_KIND,
  payment: PAYMENT_KIND,
  payout: PAYOUT_KIND,
  invoice: INVOICE_KIND,
  claim: CLAIM_KIND,
  promotion: PROMOTION_KIND,
  campaign: CAMPAIGN_KIND,
  conversation: CONVERSATION_KIND,
  notification: NOTIFICATION_KIND,
  'abuse-report': ABUSE_REPORT_KIND,
  case: CASE_KIND,
  'source-connection': SOURCE_CONNECTION_KIND,
  quote: QUOTE_KIND,
  task: TASK_KIND,
  document: DOCUMENT_KIND,
  company: COMPANY_KIND,
  budget: BUDGET_KIND,
  item: ITEM_KIND,
  segment: SEGMENT_KIND,
  supplier: SUPPLIER_KIND,
  'supplier-price': SUPPLIER_PRICE_KIND,
  'purchase-order': PURCHASE_ORDER_KIND,
  'storage-place': STORAGE_PLACE_KIND,
  'stock-item': STOCK_ITEM_KIND,
  'stock-movement': STOCK_MOVEMENT_KIND,
  vehicle: VEHICLE_KIND,
  route: ROUTE_KIND,
  'delivery-area': DELIVERY_AREA_KIND,
  store: STORE_KIND,
  till: TILL_KIND,
  shift: SHIFT_KIND,
  'time-entry': TIME_ENTRY_KIND,
  absence: ABSENCE_KIND,
  training: TRAINING_KIND,
  'ledger-account': LEDGER_ACCOUNT_KIND,
  'ledger-entry': LEDGER_ENTRY_KIND,
  'bank-transaction': BANK_TRANSACTION_KIND,
  requisition: REQUISITION_KIND,
  recall: RECALL_KIND,
  repair: REPAIR_KIND,
  'auction-sale': AUCTION_SALE_KIND,
  consignment: CONSIGNMENT_KIND,
  lot: LOT_KIND,
  bidder: BIDDER_KIND,
  article: ARTICLE_KIND,
  'message-template': MESSAGE_TEMPLATE_KIND,
  form: FORM_KIND,
  'form-answer': FORM_ANSWER_KIND,
  'marketing-campaign': MARKETING_CAMPAIGN_KIND,
  partner: PARTNER_KIND,
  job: JOB_KIND,
  'job-application': JOB_APPLICATION_KIND,
  app: APP_KIND,
  workflow: WORKFLOW_KIND,
  'workflow-run': WORKFLOW_RUN_KIND,
  'installed-app': INSTALLED_APP_KIND,
  'api-key': API_KEY_KIND,
  webhook: WEBHOOK_KIND,
  'webhook-delivery': WEBHOOK_DELIVERY_KIND,
  'api-request': API_REQUEST_KIND,
  course: COURSE_KIND,
  'course-progress': COURSE_PROGRESS_KIND,
  'live-show': LIVE_SHOW_KIND,
  venue: VENUE_KIND,
  'venue-event': VENUE_EVENT_KIND,
  season: SEASON_KIND,
  ticket: TICKET_KIND,
  plan: PLAN_KIND,
  asset: ASSET_KIND,
  carrier: CARRIER_KIND,
  'approval-rule': APPROVAL_RULE_KIND,
  'business-rule': BUSINESS_RULE_KIND,
  catalog: CATALOG_KIND,
  certificate: CERTIFICATE_KIND,
  contract: CONTRACT_KIND,
  cover: COVER_KIND,
  experiment: EXPERIMENT_KIND,
  goal: GOAL_KIND,
  incident: INCIDENT_KIND,
  policy: POLICY_KIND,
  'price-list': PRICE_LIST_KIND,
  project: PROJECT_KIND,
  'rate-card': RATE_CARD_KIND,
  release: RELEASE_KIND,
  rental: RENTAL_KIND,
  report: REPORT_KIND,
  reward: REWARD_KIND,
  role: ROLE_KIND,
  subscription: SUBSCRIPTION_KIND,
  'sync-run': SYNC_RUN_KIND,
};
