import { RecordSource } from '@marketplace/records/parts/util';

/** Every kind of record, by its name. Each is loaded once somebody asks for it. */
const RECORD_SOURCES: Readonly<Record<string, () => Promise<RecordSource>>> = {
  user: () =>
    import('@marketplace/entities/user/data-access').then((m) => ({
      loader: m.UserLoader,
      repository: m.UserRepository,
    })),
  address: () =>
    import('@marketplace/entities/address/data-access').then((m) => ({
      loader: m.AddressLoader,
      repository: m.AddressRepository,
    })),
  seller: () =>
    import('@marketplace/entities/seller/data-access').then((m) => ({
      loader: m.SellerLoader,
      repository: m.SellerRepository,
    })),
  company: () =>
    import('@marketplace/entities/company/data-access').then((m) => ({
      loader: m.CompanyLoader,
      repository: m.CompanyRepository,
    })),
  client: () =>
    import('@marketplace/entities/client/data-access').then((m) => ({
      loader: m.ClientLoader,
      repository: m.ClientRepository,
    })),
  partner: () =>
    import('@marketplace/entities/partner/data-access').then((m) => ({
      loader: m.PartnerLoader,
      repository: m.PartnerRepository,
    })),
  role: () =>
    import('@marketplace/entities/role/data-access').then((m) => ({
      loader: m.RoleLoader,
      repository: m.RoleRepository,
    })),
  category: () =>
    import('@marketplace/entities/category/data-access').then((m) => ({
      loader: m.CategoryLoader,
      repository: m.CategoryRepository,
    })),
  listing: () =>
    import('@marketplace/entities/listing/data-access').then((m) => ({
      loader: m.ListingLoader,
      repository: m.ListingRepository,
    })),
  collection: () =>
    import('@marketplace/entities/collection/data-access').then((m) => ({
      loader: m.CollectionLoader,
      repository: m.CollectionRepository,
    })),
  'media-asset': () =>
    import('@marketplace/entities/media-asset/data-access').then((m) => ({
      loader: m.MediaAssetLoader,
      repository: m.MediaAssetRepository,
    })),
  guide: () =>
    import('@marketplace/entities/guide/data-access').then((m) => ({
      loader: m.GuideLoader,
      repository: m.GuideRepository,
    })),
  article: () =>
    import('@marketplace/entities/article/data-access').then((m) => ({
      loader: m.ArticleLoader,
      repository: m.ArticleRepository,
    })),
  review: () =>
    import('@marketplace/entities/review/data-access').then((m) => ({
      loader: m.ReviewLoader,
      repository: m.ReviewRepository,
    })),
  question: () =>
    import('@marketplace/entities/question/data-access').then((m) => ({
      loader: m.QuestionLoader,
      repository: m.QuestionRepository,
    })),
  catalog: () =>
    import('@marketplace/entities/catalog/data-access').then((m) => ({
      loader: m.CatalogLoader,
      repository: m.CatalogRepository,
    })),
  offer: () =>
    import('@marketplace/entities/offer/data-access').then((m) => ({
      loader: m.OfferLoader,
      repository: m.OfferRepository,
    })),
  order: () =>
    import('@marketplace/entities/order/data-access').then((m) => ({
      loader: m.OrderLoader,
      repository: m.OrderRepository,
    })),
  booking: () =>
    import('@marketplace/entities/booking/data-access').then((m) => ({
      loader: m.BookingLoader,
      repository: m.BookingRepository,
    })),
  quote: () =>
    import('@marketplace/entities/quote/data-access').then((m) => ({
      loader: m.QuoteLoader,
      repository: m.QuoteRepository,
    })),
  invoice: () =>
    import('@marketplace/entities/invoice/data-access').then((m) => ({
      loader: m.InvoiceLoader,
      repository: m.InvoiceRepository,
    })),
  claim: () =>
    import('@marketplace/entities/claim/data-access').then((m) => ({
      loader: m.ClaimLoader,
      repository: m.ClaimRepository,
    })),
  promotion: () =>
    import('@marketplace/entities/promotion/data-access').then((m) => ({
      loader: m.PromotionLoader,
      repository: m.PromotionRepository,
    })),
  subscription: () =>
    import('@marketplace/entities/subscription/data-access').then((m) => ({
      loader: m.SubscriptionLoader,
      repository: m.SubscriptionRepository,
    })),
  contract: () =>
    import('@marketplace/entities/contract/data-access').then((m) => ({
      loader: m.ContractLoader,
      repository: m.ContractRepository,
    })),
  'price-list': () =>
    import('@marketplace/entities/price-list/data-access').then((m) => ({
      loader: m.PriceListLoader,
      repository: m.PriceListRepository,
    })),
  'rate-card': () =>
    import('@marketplace/entities/rate-card/data-access').then((m) => ({
      loader: m.RateCardLoader,
      repository: m.RateCardRepository,
    })),
  payment: () =>
    import('@marketplace/entities/payment/data-access').then((m) => ({
      loader: m.PaymentLoader,
      repository: m.PaymentRepository,
    })),
  payout: () =>
    import('@marketplace/entities/payout/data-access').then((m) => ({
      loader: m.PayoutLoader,
      repository: m.PayoutRepository,
    })),
  'ledger-account': () =>
    import('@marketplace/entities/ledger-account/data-access').then((m) => ({
      loader: m.LedgerAccountLoader,
      repository: m.LedgerAccountRepository,
    })),
  'ledger-entry': () =>
    import('@marketplace/entities/ledger-entry/data-access').then((m) => ({
      loader: m.LedgerEntryLoader,
      repository: m.LedgerEntryRepository,
    })),
  'bank-transaction': () =>
    import('@marketplace/entities/bank-transaction/data-access').then((m) => ({
      loader: m.BankTransactionLoader,
      repository: m.BankTransactionRepository,
    })),
  budget: () =>
    import('@marketplace/entities/budget/data-access').then((m) => ({
      loader: m.BudgetLoader,
      repository: m.BudgetRepository,
    })),
  cover: () =>
    import('@marketplace/entities/cover/data-access').then((m) => ({
      loader: m.CoverLoader,
      repository: m.CoverRepository,
    })),
  report: () =>
    import('@marketplace/entities/report/data-access').then((m) => ({
      loader: m.ReportLoader,
      repository: m.ReportRepository,
    })),
  item: () =>
    import('@marketplace/entities/item/data-access').then((m) => ({
      loader: m.ItemLoader,
      repository: m.ItemRepository,
    })),
  'stock-item': () =>
    import('@marketplace/entities/stock-item/data-access').then((m) => ({
      loader: m.StockItemLoader,
      repository: m.StockItemRepository,
    })),
  'stock-movement': () =>
    import('@marketplace/entities/stock-movement/data-access').then((m) => ({
      loader: m.StockMovementLoader,
      repository: m.StockMovementRepository,
    })),
  'storage-place': () =>
    import('@marketplace/entities/storage-place/data-access').then((m) => ({
      loader: m.StoragePlaceLoader,
      repository: m.StoragePlaceRepository,
    })),
  supplier: () =>
    import('@marketplace/entities/supplier/data-access').then((m) => ({
      loader: m.SupplierLoader,
      repository: m.SupplierRepository,
    })),
  'supplier-price': () =>
    import('@marketplace/entities/supplier-price/data-access').then((m) => ({
      loader: m.SupplierPriceLoader,
      repository: m.SupplierPriceRepository,
    })),
  'purchase-order': () =>
    import('@marketplace/entities/purchase-order/data-access').then((m) => ({
      loader: m.PurchaseOrderLoader,
      repository: m.PurchaseOrderRepository,
    })),
  requisition: () =>
    import('@marketplace/entities/requisition/data-access').then((m) => ({
      loader: m.RequisitionLoader,
      repository: m.RequisitionRepository,
    })),
  recall: () =>
    import('@marketplace/entities/recall/data-access').then((m) => ({
      loader: m.RecallLoader,
      repository: m.RecallRepository,
    })),
  asset: () =>
    import('@marketplace/entities/asset/data-access').then((m) => ({
      loader: m.AssetLoader,
      repository: m.AssetRepository,
    })),
  shipment: () =>
    import('@marketplace/entities/shipment/data-access').then((m) => ({
      loader: m.ShipmentLoader,
      repository: m.ShipmentRepository,
    })),
  vehicle: () =>
    import('@marketplace/entities/vehicle/data-access').then((m) => ({
      loader: m.VehicleLoader,
      repository: m.VehicleRepository,
    })),
  route: () =>
    import('@marketplace/entities/route/data-access').then((m) => ({
      loader: m.RouteLoader,
      repository: m.RouteRepository,
    })),
  'delivery-area': () =>
    import('@marketplace/entities/delivery-area/data-access').then((m) => ({
      loader: m.DeliveryAreaLoader,
      repository: m.DeliveryAreaRepository,
    })),
  carrier: () =>
    import('@marketplace/entities/carrier/data-access').then((m) => ({
      loader: m.CarrierLoader,
      repository: m.CarrierRepository,
    })),
  store: () =>
    import('@marketplace/entities/store/data-access').then((m) => ({
      loader: m.StoreLoader,
      repository: m.StoreRepository,
    })),
  till: () =>
    import('@marketplace/entities/till/data-access').then((m) => ({
      loader: m.TillLoader,
      repository: m.TillRepository,
    })),
  rental: () =>
    import('@marketplace/entities/rental/data-access').then((m) => ({
      loader: m.RentalLoader,
      repository: m.RentalRepository,
    })),
  repair: () =>
    import('@marketplace/entities/repair/data-access').then((m) => ({
      loader: m.RepairLoader,
      repository: m.RepairRepository,
    })),
  'auction-sale': () =>
    import('@marketplace/entities/auction-sale/data-access').then((m) => ({
      loader: m.AuctionSaleLoader,
      repository: m.AuctionSaleRepository,
    })),
  consignment: () =>
    import('@marketplace/entities/consignment/data-access').then((m) => ({
      loader: m.ConsignmentLoader,
      repository: m.ConsignmentRepository,
    })),
  lot: () =>
    import('@marketplace/entities/lot/data-access').then((m) => ({
      loader: m.LotLoader,
      repository: m.LotRepository,
    })),
  bidder: () =>
    import('@marketplace/entities/bidder/data-access').then((m) => ({
      loader: m.BidderLoader,
      repository: m.BidderRepository,
    })),
  bid: () =>
    import('@marketplace/entities/bid/data-access').then((m) => ({
      loader: m.BidLoader,
      repository: m.BidRepository,
    })),
  'live-show': () =>
    import('@marketplace/entities/live-show/data-access').then((m) => ({
      loader: m.LiveShowLoader,
      repository: m.LiveShowRepository,
    })),
  venue: () =>
    import('@marketplace/entities/venue/data-access').then((m) => ({
      loader: m.VenueLoader,
      repository: m.VenueRepository,
    })),
  'venue-event': () =>
    import('@marketplace/entities/venue-event/data-access').then((m) => ({
      loader: m.VenueEventLoader,
      repository: m.VenueEventRepository,
    })),
  season: () =>
    import('@marketplace/entities/season/data-access').then((m) => ({
      loader: m.SeasonLoader,
      repository: m.SeasonRepository,
    })),
  ticket: () =>
    import('@marketplace/entities/ticket/data-access').then((m) => ({
      loader: m.TicketLoader,
      repository: m.TicketRepository,
    })),
  plan: () =>
    import('@marketplace/entities/plan/data-access').then((m) => ({
      loader: m.PlanLoader,
      repository: m.PlanRepository,
    })),
  campaign: () =>
    import('@marketplace/entities/campaign/data-access').then((m) => ({
      loader: m.CampaignLoader,
      repository: m.CampaignRepository,
    })),
  'marketing-campaign': () =>
    import('@marketplace/entities/marketing-campaign/data-access').then(
      (m) => ({
        loader: m.MarketingCampaignLoader,
        repository: m.MarketingCampaignRepository,
      }),
    ),
  'message-template': () =>
    import('@marketplace/entities/message-template/data-access').then((m) => ({
      loader: m.MessageTemplateLoader,
      repository: m.MessageTemplateRepository,
    })),
  notification: () =>
    import('@marketplace/entities/notification/data-access').then((m) => ({
      loader: m.NotificationLoader,
      repository: m.NotificationRepository,
    })),
  conversation: () =>
    import('@marketplace/entities/conversation/data-access').then((m) => ({
      loader: m.ConversationLoader,
      repository: m.ConversationRepository,
    })),
  segment: () =>
    import('@marketplace/entities/segment/data-access').then((m) => ({
      loader: m.SegmentLoader,
      repository: m.SegmentRepository,
    })),
  experiment: () =>
    import('@marketplace/entities/experiment/data-access').then((m) => ({
      loader: m.ExperimentLoader,
      repository: m.ExperimentRepository,
    })),
  reward: () =>
    import('@marketplace/entities/reward/data-access').then((m) => ({
      loader: m.RewardLoader,
      repository: m.RewardRepository,
    })),
  goal: () =>
    import('@marketplace/entities/goal/data-access').then((m) => ({
      loader: m.GoalLoader,
      repository: m.GoalRepository,
    })),
  task: () =>
    import('@marketplace/entities/task/data-access').then((m) => ({
      loader: m.TaskLoader,
      repository: m.TaskRepository,
    })),
  shift: () =>
    import('@marketplace/entities/shift/data-access').then((m) => ({
      loader: m.ShiftLoader,
      repository: m.ShiftRepository,
    })),
  'time-entry': () =>
    import('@marketplace/entities/time-entry/data-access').then((m) => ({
      loader: m.TimeEntryLoader,
      repository: m.TimeEntryRepository,
    })),
  absence: () =>
    import('@marketplace/entities/absence/data-access').then((m) => ({
      loader: m.AbsenceLoader,
      repository: m.AbsenceRepository,
    })),
  training: () =>
    import('@marketplace/entities/training/data-access').then((m) => ({
      loader: m.TrainingLoader,
      repository: m.TrainingRepository,
    })),
  job: () =>
    import('@marketplace/entities/job/data-access').then((m) => ({
      loader: m.JobLoader,
      repository: m.JobRepository,
    })),
  'job-application': () =>
    import('@marketplace/entities/job-application/data-access').then((m) => ({
      loader: m.JobApplicationLoader,
      repository: m.JobApplicationRepository,
    })),
  course: () =>
    import('@marketplace/entities/course/data-access').then((m) => ({
      loader: m.CourseLoader,
      repository: m.CourseRepository,
    })),
  'course-progress': () =>
    import('@marketplace/entities/course-progress/data-access').then((m) => ({
      loader: m.CourseProgressLoader,
      repository: m.CourseProgressRepository,
    })),
  project: () =>
    import('@marketplace/entities/project/data-access').then((m) => ({
      loader: m.ProjectLoader,
      repository: m.ProjectRepository,
    })),
  document: () =>
    import('@marketplace/entities/document/data-access').then((m) => ({
      loader: m.DocumentLoader,
      repository: m.DocumentRepository,
    })),
  'abuse-report': () =>
    import('@marketplace/entities/abuse-report/data-access').then((m) => ({
      loader: m.AbuseReportLoader,
      repository: m.AbuseReportRepository,
    })),
  case: () =>
    import('@marketplace/entities/case/data-access').then((m) => ({
      loader: m.CaseLoader,
      repository: m.CaseRepository,
    })),
  'approval-rule': () =>
    import('@marketplace/entities/approval-rule/data-access').then((m) => ({
      loader: m.ApprovalRuleLoader,
      repository: m.ApprovalRuleRepository,
    })),
  'business-rule': () =>
    import('@marketplace/entities/business-rule/data-access').then((m) => ({
      loader: m.BusinessRuleLoader,
      repository: m.BusinessRuleRepository,
    })),
  policy: () =>
    import('@marketplace/entities/policy/data-access').then((m) => ({
      loader: m.PolicyLoader,
      repository: m.PolicyRepository,
    })),
  certificate: () =>
    import('@marketplace/entities/certificate/data-access').then((m) => ({
      loader: m.CertificateLoader,
      repository: m.CertificateRepository,
    })),
  incident: () =>
    import('@marketplace/entities/incident/data-access').then((m) => ({
      loader: m.IncidentLoader,
      repository: m.IncidentRepository,
    })),
  form: () =>
    import('@marketplace/entities/form/data-access').then((m) => ({
      loader: m.FormLoader,
      repository: m.FormRepository,
    })),
  'form-answer': () =>
    import('@marketplace/entities/form-answer/data-access').then((m) => ({
      loader: m.FormAnswerLoader,
      repository: m.FormAnswerRepository,
    })),
  market: () =>
    import('@marketplace/entities/market/data-access').then((m) => ({
      loader: m.MarketLoader,
      repository: m.MarketRepository,
    })),
  metric: () =>
    import('@marketplace/entities/metric/data-access').then((m) => ({
      loader: m.MetricLoader,
      repository: m.MetricRepository,
    })),
  'source-connection': () =>
    import('@marketplace/entities/source-connection/data-access').then((m) => ({
      loader: m.SourceConnectionLoader,
      repository: m.SourceConnectionRepository,
    })),
  app: () =>
    import('@marketplace/entities/app/data-access').then((m) => ({
      loader: m.AppLoader,
      repository: m.AppRepository,
    })),
  'installed-app': () =>
    import('@marketplace/entities/installed-app/data-access').then((m) => ({
      loader: m.InstalledAppLoader,
      repository: m.InstalledAppRepository,
    })),
  'api-key': () =>
    import('@marketplace/entities/api-key/data-access').then((m) => ({
      loader: m.ApiKeyLoader,
      repository: m.ApiKeyRepository,
    })),
  webhook: () =>
    import('@marketplace/entities/webhook/data-access').then((m) => ({
      loader: m.WebhookLoader,
      repository: m.WebhookRepository,
    })),
  'webhook-delivery': () =>
    import('@marketplace/entities/webhook-delivery/data-access').then((m) => ({
      loader: m.WebhookDeliveryLoader,
      repository: m.WebhookDeliveryRepository,
    })),
  'api-request': () =>
    import('@marketplace/entities/api-request/data-access').then((m) => ({
      loader: m.ApiRequestLoader,
      repository: m.ApiRequestRepository,
    })),
  workflow: () =>
    import('@marketplace/entities/workflow/data-access').then((m) => ({
      loader: m.WorkflowLoader,
      repository: m.WorkflowRepository,
    })),
  'workflow-run': () =>
    import('@marketplace/entities/workflow-run/data-access').then((m) => ({
      loader: m.WorkflowRunLoader,
      repository: m.WorkflowRunRepository,
    })),
  'sync-run': () =>
    import('@marketplace/entities/sync-run/data-access').then((m) => ({
      loader: m.SyncRunLoader,
      repository: m.SyncRunRepository,
    })),
  release: () =>
    import('@marketplace/entities/release/data-access').then((m) => ({
      loader: m.ReleaseLoader,
      repository: m.ReleaseRepository,
    })),
};

/** What to choose from where somebody says which kind. */
export const KIND_LABELS = {
  user: 'People',
  address: 'Addresses',
  seller: 'Sellers',
  company: 'Companies',
  client: 'Clients',
  partner: 'Partners',
  role: 'Roles',
  category: 'Categories',
  listing: 'Listings',
  collection: 'Collections',
  'media-asset': 'Files',
  guide: 'Guides',
  article: 'Articles',
  review: 'Reviews',
  question: 'Questions',
  catalog: 'Catalogs',
  offer: 'Offers',
  order: 'Orders',
  booking: 'Bookings',
  quote: 'Quotes',
  invoice: 'Invoices',
  claim: 'Claims',
  promotion: 'Promotions',
  subscription: 'Subscriptions',
  contract: 'Contracts',
  'price-list': 'Price lists',
  'rate-card': 'Rate cards',
  payment: 'Payments',
  payout: 'Payouts',
  'ledger-account': 'Accounts in the books',
  'ledger-entry': 'Entries',
  'bank-transaction': 'Bank movements',
  budget: 'Budgets',
  cover: 'Covers',
  report: 'Reports',
  item: 'Items',
  'stock-item': 'Stock',
  'stock-movement': 'Stock movements',
  'storage-place': 'Storage places',
  supplier: 'Suppliers',
  'supplier-price': 'Supplier prices',
  'purchase-order': 'Purchase orders',
  requisition: 'Requisitions',
  recall: 'Recalls',
  asset: 'Things to lend',
  shipment: 'Deliveries',
  vehicle: 'Vehicles',
  route: 'Rounds',
  'delivery-area': 'Delivery areas',
  carrier: 'Carriers',
  store: 'Stores',
  till: 'Tills',
  rental: 'Rentals',
  repair: 'Repairs',
  'auction-sale': 'Auctions',
  consignment: 'Consignments',
  lot: 'Lots',
  bidder: 'Bidders',
  bid: 'Bids',
  'live-show': 'Live shows',
  venue: 'Halls',
  'venue-event': 'Events',
  season: 'Season tickets',
  ticket: 'Tickets',
  plan: 'Plans',
  campaign: 'Campaigns',
  'marketing-campaign': 'Marketing campaigns',
  'message-template': 'Messages',
  notification: 'Notifications',
  conversation: 'Conversations',
  segment: 'Segments',
  experiment: 'Experiments',
  reward: 'Rewards',
  goal: 'Goals',
  task: 'Tasks',
  shift: 'Shifts',
  'time-entry': 'Time entries',
  absence: 'Absences',
  training: 'Trainings',
  job: 'Jobs',
  'job-application': 'Applicants',
  course: 'Courses',
  'course-progress': 'Progress in courses',
  project: 'Projects',
  document: 'Documents',
  'abuse-report': 'Reports',
  case: 'Cases',
  'approval-rule': 'Approval rules',
  'business-rule': 'Rules',
  policy: 'Policies',
  certificate: 'Certificates',
  incident: 'Incidents',
  form: 'Forms',
  'form-answer': 'Answers',
  market: 'Markets',
  metric: 'Numbers',
  'source-connection': 'Connected sources',
  app: 'Apps',
  'installed-app': 'Installed apps',
  'api-key': 'API keys',
  webhook: 'Webhooks',
  'webhook-delivery': 'Messages',
  'api-request': 'Requests',
  workflow: 'Workflows',
  'workflow-run': 'Runs',
  'sync-run': 'Sync runs',
  release: 'Releases',
};

/** How to load one kind of thing, and what changes it. */
export async function loadRecordSource(kind: string): Promise<RecordSource> {
  const load = RECORD_SOURCES[kind];
  if (!load) throw new Error(`There is no kind of record "${kind}"`);
  return load();
}
