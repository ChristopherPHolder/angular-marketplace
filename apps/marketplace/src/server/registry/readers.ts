// Written by `npm run libraries` from the plan. Changes are overwritten.
import { readUser } from '@marketplace/entities/user/model';
import { readAddress } from '@marketplace/entities/address/model';
import { readMetric } from '@marketplace/entities/metric/model';
import { readMediaAsset } from '@marketplace/entities/media-asset/model';
import { readClient } from '@marketplace/entities/client/model';
import { readMarket } from '@marketplace/entities/market/model';
import { readCategory } from '@marketplace/entities/category/model';
import { readSeller } from '@marketplace/entities/seller/model';
import { readListing } from '@marketplace/entities/listing/model';
import { readCollection } from '@marketplace/entities/collection/model';
import { readGuide } from '@marketplace/entities/guide/model';
import { readReview } from '@marketplace/entities/review/model';
import { readComment } from '@marketplace/entities/comment/model';
import { readQuestion } from '@marketplace/entities/question/model';
import { readBooking } from '@marketplace/entities/booking/model';
import { readOffer } from '@marketplace/entities/offer/model';
import { readBid } from '@marketplace/entities/bid/model';
import { readOrder } from '@marketplace/entities/order/model';
import { readShipment } from '@marketplace/entities/shipment/model';
import { readPayment } from '@marketplace/entities/payment/model';
import { readPayout } from '@marketplace/entities/payout/model';
import { readInvoice } from '@marketplace/entities/invoice/model';
import { readClaim } from '@marketplace/entities/claim/model';
import { readPromotion } from '@marketplace/entities/promotion/model';
import { readCampaign } from '@marketplace/entities/campaign/model';
import { readConversation } from '@marketplace/entities/conversation/model';
import { readNotification } from '@marketplace/entities/notification/model';
import { readAbuseReport } from '@marketplace/entities/abuse-report/model';
import { readCase } from '@marketplace/entities/case/model';
import { readSourceConnection } from '@marketplace/entities/source-connection/model';
import { readQuote } from '@marketplace/entities/quote/model';
import { readTask } from '@marketplace/entities/task/model';
import { readDocument } from '@marketplace/entities/document/model';
import { readCompany } from '@marketplace/entities/company/model';
import { readBudget } from '@marketplace/entities/budget/model';
import { readItem } from '@marketplace/entities/item/model';
import { readSegment } from '@marketplace/entities/segment/model';
import { readSupplier } from '@marketplace/entities/supplier/model';
import { readSupplierPrice } from '@marketplace/entities/supplier-price/model';
import { readPurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { readStoragePlace } from '@marketplace/entities/storage-place/model';
import { readStockItem } from '@marketplace/entities/stock-item/model';
import { readStockMovement } from '@marketplace/entities/stock-movement/model';
import { readVehicle } from '@marketplace/entities/vehicle/model';
import { readRoute } from '@marketplace/entities/route/model';
import { readDeliveryArea } from '@marketplace/entities/delivery-area/model';
import { readStore } from '@marketplace/entities/store/model';
import { readTill } from '@marketplace/entities/till/model';
import { readShift } from '@marketplace/entities/shift/model';
import { readTimeEntry } from '@marketplace/entities/time-entry/model';
import { readAbsence } from '@marketplace/entities/absence/model';
import { readTraining } from '@marketplace/entities/training/model';
import { readLedgerAccount } from '@marketplace/entities/ledger-account/model';
import { readLedgerEntry } from '@marketplace/entities/ledger-entry/model';
import { readBankTransaction } from '@marketplace/entities/bank-transaction/model';
import { readRequisition } from '@marketplace/entities/requisition/model';
import { readRecall } from '@marketplace/entities/recall/model';
import { readRepair } from '@marketplace/entities/repair/model';
import { readAuctionSale } from '@marketplace/entities/auction-sale/model';
import { readConsignment } from '@marketplace/entities/consignment/model';
import { readLot } from '@marketplace/entities/lot/model';
import { readBidder } from '@marketplace/entities/bidder/model';
import { readArticle } from '@marketplace/entities/article/model';
import { readMessageTemplate } from '@marketplace/entities/message-template/model';
import { readForm } from '@marketplace/entities/form/model';
import { readFormAnswer } from '@marketplace/entities/form-answer/model';
import { readMarketingCampaign } from '@marketplace/entities/marketing-campaign/model';
import { readPartner } from '@marketplace/entities/partner/model';
import { readJob } from '@marketplace/entities/job/model';
import { readJobApplication } from '@marketplace/entities/job-application/model';
import { readApp } from '@marketplace/entities/app/model';
import { readWorkflow } from '@marketplace/entities/workflow/model';
import { readWorkflowRun } from '@marketplace/entities/workflow-run/model';
import { readInstalledApp } from '@marketplace/entities/installed-app/model';
import { readApiKey } from '@marketplace/entities/api-key/model';
import { readWebhook } from '@marketplace/entities/webhook/model';
import { readWebhookDelivery } from '@marketplace/entities/webhook-delivery/model';
import { readApiRequest } from '@marketplace/entities/api-request/model';
import { readCourse } from '@marketplace/entities/course/model';
import { readCourseProgress } from '@marketplace/entities/course-progress/model';
import { readLiveShow } from '@marketplace/entities/live-show/model';
import { readVenue } from '@marketplace/entities/venue/model';
import { readVenueEvent } from '@marketplace/entities/venue-event/model';
import { readSeason } from '@marketplace/entities/season/model';
import { readTicket } from '@marketplace/entities/ticket/model';
import { readPlan } from '@marketplace/entities/plan/model';
import { readAsset } from '@marketplace/entities/asset/model';
import { readCarrier } from '@marketplace/entities/carrier/model';
import { readApprovalRule } from '@marketplace/entities/approval-rule/model';
import { readBusinessRule } from '@marketplace/entities/business-rule/model';
import { readCatalog } from '@marketplace/entities/catalog/model';
import { readCertificate } from '@marketplace/entities/certificate/model';
import { readContract } from '@marketplace/entities/contract/model';
import { readCover } from '@marketplace/entities/cover/model';
import { readExperiment } from '@marketplace/entities/experiment/model';
import { readGoal } from '@marketplace/entities/goal/model';
import { readIncident } from '@marketplace/entities/incident/model';
import { readPolicy } from '@marketplace/entities/policy/model';
import { readPriceList } from '@marketplace/entities/price-list/model';
import { readProject } from '@marketplace/entities/project/model';
import { readRateCard } from '@marketplace/entities/rate-card/model';
import { readRelease } from '@marketplace/entities/release/model';
import { readRental } from '@marketplace/entities/rental/model';
import { readReport } from '@marketplace/entities/report/model';
import { readReward } from '@marketplace/entities/reward/model';
import { readRole } from '@marketplace/entities/role/model';
import { readSubscription } from '@marketplace/entities/subscription/model';
import { readSyncRun } from '@marketplace/entities/sync-run/model';

/** Makes sense of one record of a kind, or gives back `undefined`. */
export const readers: Readonly<Record<string, (value: unknown) => unknown>> = {
  user: readUser,
  address: readAddress,
  metric: readMetric,
  'media-asset': readMediaAsset,
  client: readClient,
  market: readMarket,
  category: readCategory,
  seller: readSeller,
  listing: readListing,
  collection: readCollection,
  guide: readGuide,
  review: readReview,
  comment: readComment,
  question: readQuestion,
  booking: readBooking,
  offer: readOffer,
  bid: readBid,
  order: readOrder,
  shipment: readShipment,
  payment: readPayment,
  payout: readPayout,
  invoice: readInvoice,
  claim: readClaim,
  promotion: readPromotion,
  campaign: readCampaign,
  conversation: readConversation,
  notification: readNotification,
  'abuse-report': readAbuseReport,
  case: readCase,
  'source-connection': readSourceConnection,
  quote: readQuote,
  task: readTask,
  document: readDocument,
  company: readCompany,
  budget: readBudget,
  item: readItem,
  segment: readSegment,
  supplier: readSupplier,
  'supplier-price': readSupplierPrice,
  'purchase-order': readPurchaseOrder,
  'storage-place': readStoragePlace,
  'stock-item': readStockItem,
  'stock-movement': readStockMovement,
  vehicle: readVehicle,
  route: readRoute,
  'delivery-area': readDeliveryArea,
  store: readStore,
  till: readTill,
  shift: readShift,
  'time-entry': readTimeEntry,
  absence: readAbsence,
  training: readTraining,
  'ledger-account': readLedgerAccount,
  'ledger-entry': readLedgerEntry,
  'bank-transaction': readBankTransaction,
  requisition: readRequisition,
  recall: readRecall,
  repair: readRepair,
  'auction-sale': readAuctionSale,
  consignment: readConsignment,
  lot: readLot,
  bidder: readBidder,
  article: readArticle,
  'message-template': readMessageTemplate,
  form: readForm,
  'form-answer': readFormAnswer,
  'marketing-campaign': readMarketingCampaign,
  partner: readPartner,
  job: readJob,
  'job-application': readJobApplication,
  app: readApp,
  workflow: readWorkflow,
  'workflow-run': readWorkflowRun,
  'installed-app': readInstalledApp,
  'api-key': readApiKey,
  webhook: readWebhook,
  'webhook-delivery': readWebhookDelivery,
  'api-request': readApiRequest,
  course: readCourse,
  'course-progress': readCourseProgress,
  'live-show': readLiveShow,
  venue: readVenue,
  'venue-event': readVenueEvent,
  season: readSeason,
  ticket: readTicket,
  plan: readPlan,
  asset: readAsset,
  carrier: readCarrier,
  'approval-rule': readApprovalRule,
  'business-rule': readBusinessRule,
  catalog: readCatalog,
  certificate: readCertificate,
  contract: readContract,
  cover: readCover,
  experiment: readExperiment,
  goal: readGoal,
  incident: readIncident,
  policy: readPolicy,
  'price-list': readPriceList,
  project: readProject,
  'rate-card': readRateCard,
  release: readRelease,
  rental: readRental,
  report: readReport,
  reward: readReward,
  role: readRole,
  subscription: readSubscription,
  'sync-run': readSyncRun,
};
