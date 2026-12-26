// Written by `npm run libraries` from the plan. Changes are overwritten.
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { createDemoUserSource } from '@marketplace/sources/demo/user';
import { createDemoAddressSource } from '@marketplace/sources/demo/address';
import { createDemoMetricSource } from '@marketplace/sources/demo/metric';
import { createDemoMediaAssetSource } from '@marketplace/sources/demo/media-asset';
import { createDemoClientSource } from '@marketplace/sources/demo/client';
import { createDemoMarketSource } from '@marketplace/sources/demo/market';
import { createDemoCategorySource } from '@marketplace/sources/demo/category';
import { createDemoSellerSource } from '@marketplace/sources/demo/seller';
import { createDemoListingSource } from '@marketplace/sources/demo/listing';
import { createDemoCollectionSource } from '@marketplace/sources/demo/collection';
import { createDemoGuideSource } from '@marketplace/sources/demo/guide';
import { createDemoReviewSource } from '@marketplace/sources/demo/review';
import { createDemoCommentSource } from '@marketplace/sources/demo/comment';
import { createDemoSavedSearchSource } from '@marketplace/sources/demo/saved-search';
import { createDemoQuestionSource } from '@marketplace/sources/demo/question';
import { createDemoBookingSource } from '@marketplace/sources/demo/booking';
import { createDemoOfferSource } from '@marketplace/sources/demo/offer';
import { createDemoBidSource } from '@marketplace/sources/demo/bid';
import { createDemoOrderSource } from '@marketplace/sources/demo/order';
import { createDemoShipmentSource } from '@marketplace/sources/demo/shipment';
import { createDemoPaymentSource } from '@marketplace/sources/demo/payment';
import { createDemoPayoutSource } from '@marketplace/sources/demo/payout';
import { createDemoInvoiceSource } from '@marketplace/sources/demo/invoice';
import { createDemoClaimSource } from '@marketplace/sources/demo/claim';
import { createDemoPromotionSource } from '@marketplace/sources/demo/promotion';
import { createDemoCampaignSource } from '@marketplace/sources/demo/campaign';
import { createDemoConversationSource } from '@marketplace/sources/demo/conversation';
import { createDemoNotificationSource } from '@marketplace/sources/demo/notification';
import { createDemoAbuseReportSource } from '@marketplace/sources/demo/abuse-report';
import { createDemoCaseSource } from '@marketplace/sources/demo/case';
import { createDemoSourceConnectionSource } from '@marketplace/sources/demo/source-connection';
import { createDemoQuoteSource } from '@marketplace/sources/demo/quote';
import { createDemoLocalizationSource } from '@marketplace/sources/demo/localization';
import { createDemoSearchSource } from '@marketplace/sources/demo/search';
import { createDemoMediaSource } from '@marketplace/sources/demo/media';
import { createDemoMapsSource } from '@marketplace/sources/demo/maps';
import { createDemoNotificationsSource } from '@marketplace/sources/demo/notifications';
import { createDemoAuthenticationSource } from '@marketplace/sources/demo/authentication';
import { createDemoTaskSource } from '@marketplace/sources/demo/task';
import { createDemoDocumentSource } from '@marketplace/sources/demo/document';
import { createDemoCompanySource } from '@marketplace/sources/demo/company';
import { createDemoBudgetSource } from '@marketplace/sources/demo/budget';
import { createDemoItemSource } from '@marketplace/sources/demo/item';
import { createDemoSegmentSource } from '@marketplace/sources/demo/segment';
import { createDemoSupplierSource } from '@marketplace/sources/demo/supplier';
import { createDemoSupplierPriceSource } from '@marketplace/sources/demo/supplier-price';
import { createDemoPurchaseOrderSource } from '@marketplace/sources/demo/purchase-order';
import { createDemoStoragePlaceSource } from '@marketplace/sources/demo/storage-place';
import { createDemoStockItemSource } from '@marketplace/sources/demo/stock-item';
import { createDemoStockMovementSource } from '@marketplace/sources/demo/stock-movement';
import { createDemoVehicleSource } from '@marketplace/sources/demo/vehicle';
import { createDemoRouteSource } from '@marketplace/sources/demo/route';
import { createDemoDeliveryAreaSource } from '@marketplace/sources/demo/delivery-area';
import { createDemoStoreSource } from '@marketplace/sources/demo/store';
import { createDemoTillSource } from '@marketplace/sources/demo/till';
import { createDemoShiftSource } from '@marketplace/sources/demo/shift';
import { createDemoTimeEntrySource } from '@marketplace/sources/demo/time-entry';
import { createDemoAbsenceSource } from '@marketplace/sources/demo/absence';
import { createDemoTrainingSource } from '@marketplace/sources/demo/training';
import { createDemoLedgerAccountSource } from '@marketplace/sources/demo/ledger-account';
import { createDemoLedgerEntrySource } from '@marketplace/sources/demo/ledger-entry';
import { createDemoBankTransactionSource } from '@marketplace/sources/demo/bank-transaction';
import { createDemoRequisitionSource } from '@marketplace/sources/demo/requisition';
import { createDemoRecallSource } from '@marketplace/sources/demo/recall';
import { createDemoRepairSource } from '@marketplace/sources/demo/repair';
import { createDemoAuctionSaleSource } from '@marketplace/sources/demo/auction-sale';
import { createDemoConsignmentSource } from '@marketplace/sources/demo/consignment';
import { createDemoLotSource } from '@marketplace/sources/demo/lot';
import { createDemoBidderSource } from '@marketplace/sources/demo/bidder';
import { createDemoArticleSource } from '@marketplace/sources/demo/article';
import { createDemoMessageTemplateSource } from '@marketplace/sources/demo/message-template';
import { createDemoFormSource } from '@marketplace/sources/demo/form';
import { createDemoFormAnswerSource } from '@marketplace/sources/demo/form-answer';
import { createDemoMarketingCampaignSource } from '@marketplace/sources/demo/marketing-campaign';
import { createDemoPartnerSource } from '@marketplace/sources/demo/partner';
import { createDemoJobSource } from '@marketplace/sources/demo/job';
import { createDemoJobApplicationSource } from '@marketplace/sources/demo/job-application';
import { createDemoAppSource } from '@marketplace/sources/demo/app';
import { createDemoWorkflowSource } from '@marketplace/sources/demo/workflow';
import { createDemoWorkflowRunSource } from '@marketplace/sources/demo/workflow-run';
import { createDemoInstalledAppSource } from '@marketplace/sources/demo/installed-app';
import { createDemoApiKeySource } from '@marketplace/sources/demo/api-key';
import { createDemoWebhookSource } from '@marketplace/sources/demo/webhook';
import { createDemoWebhookDeliverySource } from '@marketplace/sources/demo/webhook-delivery';
import { createDemoApiRequestSource } from '@marketplace/sources/demo/api-request';
import { createDemoCourseSource } from '@marketplace/sources/demo/course';
import { createDemoCourseProgressSource } from '@marketplace/sources/demo/course-progress';
import { createDemoLiveShowSource } from '@marketplace/sources/demo/live-show';
import { createDemoVenueSource } from '@marketplace/sources/demo/venue';
import { createDemoVenueEventSource } from '@marketplace/sources/demo/venue-event';
import { createDemoSeasonSource } from '@marketplace/sources/demo/season';
import { createDemoTicketSource } from '@marketplace/sources/demo/ticket';
import { createDemoPlanSource } from '@marketplace/sources/demo/plan';
import { createDemoAssetSource } from '@marketplace/sources/demo/asset';
import { createDemoCarrierSource } from '@marketplace/sources/demo/carrier';
import { createDemoApprovalRuleSource } from '@marketplace/sources/demo/approval-rule';
import { createDemoBusinessRuleSource } from '@marketplace/sources/demo/business-rule';
import { createDemoCatalogSource } from '@marketplace/sources/demo/catalog';
import { createDemoCertificateSource } from '@marketplace/sources/demo/certificate';
import { createDemoContractSource } from '@marketplace/sources/demo/contract';
import { createDemoCoverSource } from '@marketplace/sources/demo/cover';
import { createDemoExperimentSource } from '@marketplace/sources/demo/experiment';
import { createDemoGoalSource } from '@marketplace/sources/demo/goal';
import { createDemoIncidentSource } from '@marketplace/sources/demo/incident';
import { createDemoPolicySource } from '@marketplace/sources/demo/policy';
import { createDemoPriceListSource } from '@marketplace/sources/demo/price-list';
import { createDemoProjectSource } from '@marketplace/sources/demo/project';
import { createDemoRateCardSource } from '@marketplace/sources/demo/rate-card';
import { createDemoReleaseSource } from '@marketplace/sources/demo/release';
import { createDemoRentalSource } from '@marketplace/sources/demo/rental';
import { createDemoReportSource } from '@marketplace/sources/demo/report';
import { createDemoRewardSource } from '@marketplace/sources/demo/reward';
import { createDemoRoleSource } from '@marketplace/sources/demo/role';
import { createDemoSubscriptionSource } from '@marketplace/sources/demo/subscription';
import { createDemoSyncRunSource } from '@marketplace/sources/demo/sync-run';
import { createCommercePlatformListingSource } from '@marketplace/sources/commerce-platform/listing';
import { createCommercePlatformCategorySource } from '@marketplace/sources/commerce-platform/category';
import { createCommercePlatformCollectionSource } from '@marketplace/sources/commerce-platform/collection';
import { createCommercePlatformMediaAssetSource } from '@marketplace/sources/commerce-platform/media-asset';
import { createCommercePlatformOrderSource } from '@marketplace/sources/commerce-platform/order';
import { createCommercePlatformPromotionSource } from '@marketplace/sources/commerce-platform/promotion';
import { createCommercePlatformUserSource } from '@marketplace/sources/commerce-platform/user';
import { createDealerFeedListingSource } from '@marketplace/sources/dealer-feed/listing';
import { createDealerFeedSellerSource } from '@marketplace/sources/dealer-feed/seller';
import { createDealerFeedMediaAssetSource } from '@marketplace/sources/dealer-feed/media-asset';
import { createPartnerMarketplaceListingSource } from '@marketplace/sources/partner-marketplace/listing';
import { createPartnerMarketplaceSellerSource } from '@marketplace/sources/partner-marketplace/seller';
import { createPartnerMarketplaceCategorySource } from '@marketplace/sources/partner-marketplace/category';
import { createPartnerMarketplaceOfferSource } from '@marketplace/sources/partner-marketplace/offer';
import { createPartnerMarketplaceConversationSource } from '@marketplace/sources/partner-marketplace/conversation';
import { createPaymentProviderPaymentSource } from '@marketplace/sources/payment-provider/payment';
import { createPaymentProviderPayoutSource } from '@marketplace/sources/payment-provider/payout';
import { createPaymentProviderInvoiceSource } from '@marketplace/sources/payment-provider/invoice';
import { createPaymentProviderClaimSource } from '@marketplace/sources/payment-provider/claim';
import { createShippingProviderShipmentSource } from '@marketplace/sources/shipping-provider/shipment';
import { createShippingProviderQuoteSource } from '@marketplace/sources/shipping-provider/quote';
import { createFinanceProviderQuoteSource } from '@marketplace/sources/finance-provider/quote';
import { createFinanceProviderPayoutSource } from '@marketplace/sources/finance-provider/payout';
import { createSearchEngineSearchSource } from '@marketplace/sources/search-engine/search';
import { createIdentityProviderUserSource } from '@marketplace/sources/identity-provider/user';
import { createIdentityProviderAuthenticationSource } from '@marketplace/sources/identity-provider/authentication';
import { createMapProviderAddressSource } from '@marketplace/sources/map-provider/address';
import { createMapProviderMapsSource } from '@marketplace/sources/map-provider/maps';
import { createMediaHostMediaAssetSource } from '@marketplace/sources/media-host/media-asset';
import { createMediaHostMediaSource } from '@marketplace/sources/media-host/media';
import { createMessageProviderNotificationsSource } from '@marketplace/sources/message-provider/notifications';
import { createContentSystemGuideSource } from '@marketplace/sources/content-system/guide';
import { createContentSystemCollectionSource } from '@marketplace/sources/content-system/collection';
import { createContentSystemLocalizationSource } from '@marketplace/sources/content-system/localization';
import { createReviewProviderReviewSource } from '@marketplace/sources/review-provider/review';
import { createReviewProviderQuestionSource } from '@marketplace/sources/review-provider/question';
import { createSupportToolCaseSource } from '@marketplace/sources/support-tool/case';
import { createSupportToolConversationSource } from '@marketplace/sources/support-tool/conversation';
import { createDataWarehouseMetricSource } from '@marketplace/sources/data-warehouse/metric';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { createCommercePlatformConnection } from '@marketplace/sources/commerce-platform/connection';
import { createDealerFeedConnection } from '@marketplace/sources/dealer-feed/connection';
import { createPartnerMarketplaceConnection } from '@marketplace/sources/partner-marketplace/connection';
import { createPaymentProviderConnection } from '@marketplace/sources/payment-provider/connection';
import { createShippingProviderConnection } from '@marketplace/sources/shipping-provider/connection';
import { createFinanceProviderConnection } from '@marketplace/sources/finance-provider/connection';
import { createSearchEngineConnection } from '@marketplace/sources/search-engine/connection';
import { createIdentityProviderConnection } from '@marketplace/sources/identity-provider/connection';
import { createMapProviderConnection } from '@marketplace/sources/map-provider/connection';
import { createMediaHostConnection } from '@marketplace/sources/media-host/connection';
import { createMessageProviderConnection } from '@marketplace/sources/message-provider/connection';
import { createContentSystemConnection } from '@marketplace/sources/content-system/connection';
import { createReviewProviderConnection } from '@marketplace/sources/review-provider/connection';
import { createSupportToolConnection } from '@marketplace/sources/support-tool/connection';
import { createDataWarehouseConnection } from '@marketplace/sources/data-warehouse/connection';

export interface PlannedSource {
  readonly source: string;
  readonly kind: string;
  /** Each source has a connection of its own type, made by the function below. */
  readonly create: (market: MarketConfiguration, connection: never) => unknown;
}

/** Every source there is an adapter for. A market chooses among them. */
export const sources: readonly PlannedSource[] = [
  { source: 'demo', kind: 'user', create: createDemoUserSource },
  { source: 'demo', kind: 'address', create: createDemoAddressSource },
  { source: 'demo', kind: 'metric', create: createDemoMetricSource },
  { source: 'demo', kind: 'media-asset', create: createDemoMediaAssetSource },
  { source: 'demo', kind: 'client', create: createDemoClientSource },
  { source: 'demo', kind: 'market', create: createDemoMarketSource },
  { source: 'demo', kind: 'category', create: createDemoCategorySource },
  { source: 'demo', kind: 'seller', create: createDemoSellerSource },
  { source: 'demo', kind: 'listing', create: createDemoListingSource },
  { source: 'demo', kind: 'collection', create: createDemoCollectionSource },
  { source: 'demo', kind: 'guide', create: createDemoGuideSource },
  { source: 'demo', kind: 'review', create: createDemoReviewSource },
  { source: 'demo', kind: 'comment', create: createDemoCommentSource },
  { source: 'demo', kind: 'saved-search', create: createDemoSavedSearchSource },
  { source: 'demo', kind: 'question', create: createDemoQuestionSource },
  { source: 'demo', kind: 'booking', create: createDemoBookingSource },
  { source: 'demo', kind: 'offer', create: createDemoOfferSource },
  { source: 'demo', kind: 'bid', create: createDemoBidSource },
  { source: 'demo', kind: 'order', create: createDemoOrderSource },
  { source: 'demo', kind: 'shipment', create: createDemoShipmentSource },
  { source: 'demo', kind: 'payment', create: createDemoPaymentSource },
  { source: 'demo', kind: 'payout', create: createDemoPayoutSource },
  { source: 'demo', kind: 'invoice', create: createDemoInvoiceSource },
  { source: 'demo', kind: 'claim', create: createDemoClaimSource },
  { source: 'demo', kind: 'promotion', create: createDemoPromotionSource },
  { source: 'demo', kind: 'campaign', create: createDemoCampaignSource },
  {
    source: 'demo',
    kind: 'conversation',
    create: createDemoConversationSource,
  },
  {
    source: 'demo',
    kind: 'notification',
    create: createDemoNotificationSource,
  },
  { source: 'demo', kind: 'abuse-report', create: createDemoAbuseReportSource },
  { source: 'demo', kind: 'case', create: createDemoCaseSource },
  {
    source: 'demo',
    kind: 'source-connection',
    create: createDemoSourceConnectionSource,
  },
  { source: 'demo', kind: 'quote', create: createDemoQuoteSource },
  {
    source: 'demo',
    kind: 'localization',
    create: createDemoLocalizationSource,
  },
  { source: 'demo', kind: 'search', create: createDemoSearchSource },
  { source: 'demo', kind: 'media', create: createDemoMediaSource },
  { source: 'demo', kind: 'maps', create: createDemoMapsSource },
  {
    source: 'demo',
    kind: 'notifications',
    create: createDemoNotificationsSource,
  },
  {
    source: 'demo',
    kind: 'authentication',
    create: createDemoAuthenticationSource,
  },
  { source: 'demo', kind: 'task', create: createDemoTaskSource },
  { source: 'demo', kind: 'document', create: createDemoDocumentSource },
  { source: 'demo', kind: 'company', create: createDemoCompanySource },
  { source: 'demo', kind: 'budget', create: createDemoBudgetSource },
  { source: 'demo', kind: 'item', create: createDemoItemSource },
  { source: 'demo', kind: 'segment', create: createDemoSegmentSource },
  { source: 'demo', kind: 'supplier', create: createDemoSupplierSource },
  {
    source: 'demo',
    kind: 'supplier-price',
    create: createDemoSupplierPriceSource,
  },
  {
    source: 'demo',
    kind: 'purchase-order',
    create: createDemoPurchaseOrderSource,
  },
  {
    source: 'demo',
    kind: 'storage-place',
    create: createDemoStoragePlaceSource,
  },
  { source: 'demo', kind: 'stock-item', create: createDemoStockItemSource },
  {
    source: 'demo',
    kind: 'stock-movement',
    create: createDemoStockMovementSource,
  },
  { source: 'demo', kind: 'vehicle', create: createDemoVehicleSource },
  { source: 'demo', kind: 'route', create: createDemoRouteSource },
  {
    source: 'demo',
    kind: 'delivery-area',
    create: createDemoDeliveryAreaSource,
  },
  { source: 'demo', kind: 'store', create: createDemoStoreSource },
  { source: 'demo', kind: 'till', create: createDemoTillSource },
  { source: 'demo', kind: 'shift', create: createDemoShiftSource },
  { source: 'demo', kind: 'time-entry', create: createDemoTimeEntrySource },
  { source: 'demo', kind: 'absence', create: createDemoAbsenceSource },
  { source: 'demo', kind: 'training', create: createDemoTrainingSource },
  {
    source: 'demo',
    kind: 'ledger-account',
    create: createDemoLedgerAccountSource,
  },
  { source: 'demo', kind: 'ledger-entry', create: createDemoLedgerEntrySource },
  {
    source: 'demo',
    kind: 'bank-transaction',
    create: createDemoBankTransactionSource,
  },
  { source: 'demo', kind: 'requisition', create: createDemoRequisitionSource },
  { source: 'demo', kind: 'recall', create: createDemoRecallSource },
  { source: 'demo', kind: 'repair', create: createDemoRepairSource },
  { source: 'demo', kind: 'auction-sale', create: createDemoAuctionSaleSource },
  { source: 'demo', kind: 'consignment', create: createDemoConsignmentSource },
  { source: 'demo', kind: 'lot', create: createDemoLotSource },
  { source: 'demo', kind: 'bidder', create: createDemoBidderSource },
  { source: 'demo', kind: 'article', create: createDemoArticleSource },
  {
    source: 'demo',
    kind: 'message-template',
    create: createDemoMessageTemplateSource,
  },
  { source: 'demo', kind: 'form', create: createDemoFormSource },
  { source: 'demo', kind: 'form-answer', create: createDemoFormAnswerSource },
  {
    source: 'demo',
    kind: 'marketing-campaign',
    create: createDemoMarketingCampaignSource,
  },
  { source: 'demo', kind: 'partner', create: createDemoPartnerSource },
  { source: 'demo', kind: 'job', create: createDemoJobSource },
  {
    source: 'demo',
    kind: 'job-application',
    create: createDemoJobApplicationSource,
  },
  { source: 'demo', kind: 'app', create: createDemoAppSource },
  { source: 'demo', kind: 'workflow', create: createDemoWorkflowSource },
  { source: 'demo', kind: 'workflow-run', create: createDemoWorkflowRunSource },
  {
    source: 'demo',
    kind: 'installed-app',
    create: createDemoInstalledAppSource,
  },
  { source: 'demo', kind: 'api-key', create: createDemoApiKeySource },
  { source: 'demo', kind: 'webhook', create: createDemoWebhookSource },
  {
    source: 'demo',
    kind: 'webhook-delivery',
    create: createDemoWebhookDeliverySource,
  },
  { source: 'demo', kind: 'api-request', create: createDemoApiRequestSource },
  { source: 'demo', kind: 'course', create: createDemoCourseSource },
  {
    source: 'demo',
    kind: 'course-progress',
    create: createDemoCourseProgressSource,
  },
  { source: 'demo', kind: 'live-show', create: createDemoLiveShowSource },
  { source: 'demo', kind: 'venue', create: createDemoVenueSource },
  { source: 'demo', kind: 'venue-event', create: createDemoVenueEventSource },
  { source: 'demo', kind: 'season', create: createDemoSeasonSource },
  { source: 'demo', kind: 'ticket', create: createDemoTicketSource },
  { source: 'demo', kind: 'plan', create: createDemoPlanSource },
  { source: 'demo', kind: 'asset', create: createDemoAssetSource },
  { source: 'demo', kind: 'carrier', create: createDemoCarrierSource },
  {
    source: 'demo',
    kind: 'approval-rule',
    create: createDemoApprovalRuleSource,
  },
  {
    source: 'demo',
    kind: 'business-rule',
    create: createDemoBusinessRuleSource,
  },
  { source: 'demo', kind: 'catalog', create: createDemoCatalogSource },
  { source: 'demo', kind: 'certificate', create: createDemoCertificateSource },
  { source: 'demo', kind: 'contract', create: createDemoContractSource },
  { source: 'demo', kind: 'cover', create: createDemoCoverSource },
  { source: 'demo', kind: 'experiment', create: createDemoExperimentSource },
  { source: 'demo', kind: 'goal', create: createDemoGoalSource },
  { source: 'demo', kind: 'incident', create: createDemoIncidentSource },
  { source: 'demo', kind: 'policy', create: createDemoPolicySource },
  { source: 'demo', kind: 'price-list', create: createDemoPriceListSource },
  { source: 'demo', kind: 'project', create: createDemoProjectSource },
  { source: 'demo', kind: 'rate-card', create: createDemoRateCardSource },
  { source: 'demo', kind: 'release', create: createDemoReleaseSource },
  { source: 'demo', kind: 'rental', create: createDemoRentalSource },
  { source: 'demo', kind: 'report', create: createDemoReportSource },
  { source: 'demo', kind: 'reward', create: createDemoRewardSource },
  { source: 'demo', kind: 'role', create: createDemoRoleSource },
  {
    source: 'demo',
    kind: 'subscription',
    create: createDemoSubscriptionSource,
  },
  { source: 'demo', kind: 'sync-run', create: createDemoSyncRunSource },
  {
    source: 'commerce-platform',
    kind: 'listing',
    create: createCommercePlatformListingSource,
  },
  {
    source: 'commerce-platform',
    kind: 'category',
    create: createCommercePlatformCategorySource,
  },
  {
    source: 'commerce-platform',
    kind: 'collection',
    create: createCommercePlatformCollectionSource,
  },
  {
    source: 'commerce-platform',
    kind: 'media-asset',
    create: createCommercePlatformMediaAssetSource,
  },
  {
    source: 'commerce-platform',
    kind: 'order',
    create: createCommercePlatformOrderSource,
  },
  {
    source: 'commerce-platform',
    kind: 'promotion',
    create: createCommercePlatformPromotionSource,
  },
  {
    source: 'commerce-platform',
    kind: 'user',
    create: createCommercePlatformUserSource,
  },
  {
    source: 'dealer-feed',
    kind: 'listing',
    create: createDealerFeedListingSource,
  },
  {
    source: 'dealer-feed',
    kind: 'seller',
    create: createDealerFeedSellerSource,
  },
  {
    source: 'dealer-feed',
    kind: 'media-asset',
    create: createDealerFeedMediaAssetSource,
  },
  {
    source: 'partner-marketplace',
    kind: 'listing',
    create: createPartnerMarketplaceListingSource,
  },
  {
    source: 'partner-marketplace',
    kind: 'seller',
    create: createPartnerMarketplaceSellerSource,
  },
  {
    source: 'partner-marketplace',
    kind: 'category',
    create: createPartnerMarketplaceCategorySource,
  },
  {
    source: 'partner-marketplace',
    kind: 'offer',
    create: createPartnerMarketplaceOfferSource,
  },
  {
    source: 'partner-marketplace',
    kind: 'conversation',
    create: createPartnerMarketplaceConversationSource,
  },
  {
    source: 'payment-provider',
    kind: 'payment',
    create: createPaymentProviderPaymentSource,
  },
  {
    source: 'payment-provider',
    kind: 'payout',
    create: createPaymentProviderPayoutSource,
  },
  {
    source: 'payment-provider',
    kind: 'invoice',
    create: createPaymentProviderInvoiceSource,
  },
  {
    source: 'payment-provider',
    kind: 'claim',
    create: createPaymentProviderClaimSource,
  },
  {
    source: 'shipping-provider',
    kind: 'shipment',
    create: createShippingProviderShipmentSource,
  },
  {
    source: 'shipping-provider',
    kind: 'quote',
    create: createShippingProviderQuoteSource,
  },
  {
    source: 'finance-provider',
    kind: 'quote',
    create: createFinanceProviderQuoteSource,
  },
  {
    source: 'finance-provider',
    kind: 'payout',
    create: createFinanceProviderPayoutSource,
  },
  {
    source: 'search-engine',
    kind: 'search',
    create: createSearchEngineSearchSource,
  },
  {
    source: 'identity-provider',
    kind: 'user',
    create: createIdentityProviderUserSource,
  },
  {
    source: 'identity-provider',
    kind: 'authentication',
    create: createIdentityProviderAuthenticationSource,
  },
  {
    source: 'map-provider',
    kind: 'address',
    create: createMapProviderAddressSource,
  },
  { source: 'map-provider', kind: 'maps', create: createMapProviderMapsSource },
  {
    source: 'media-host',
    kind: 'media-asset',
    create: createMediaHostMediaAssetSource,
  },
  { source: 'media-host', kind: 'media', create: createMediaHostMediaSource },
  {
    source: 'message-provider',
    kind: 'notifications',
    create: createMessageProviderNotificationsSource,
  },
  {
    source: 'content-system',
    kind: 'guide',
    create: createContentSystemGuideSource,
  },
  {
    source: 'content-system',
    kind: 'collection',
    create: createContentSystemCollectionSource,
  },
  {
    source: 'content-system',
    kind: 'localization',
    create: createContentSystemLocalizationSource,
  },
  {
    source: 'review-provider',
    kind: 'review',
    create: createReviewProviderReviewSource,
  },
  {
    source: 'review-provider',
    kind: 'question',
    create: createReviewProviderQuestionSource,
  },
  { source: 'support-tool', kind: 'case', create: createSupportToolCaseSource },
  {
    source: 'support-tool',
    kind: 'conversation',
    create: createSupportToolConversationSource,
  },
  {
    source: 'data-warehouse',
    kind: 'metric',
    create: createDataWarehouseMetricSource,
  },
];

/** How to reach each of them. Once per server is enough. */
export const connections: Readonly<Record<string, () => unknown>> = {
  demo: createDemoConnection,
  'commerce-platform': createCommercePlatformConnection,
  'dealer-feed': createDealerFeedConnection,
  'partner-marketplace': createPartnerMarketplaceConnection,
  'payment-provider': createPaymentProviderConnection,
  'shipping-provider': createShippingProviderConnection,
  'finance-provider': createFinanceProviderConnection,
  'search-engine': createSearchEngineConnection,
  'identity-provider': createIdentityProviderConnection,
  'map-provider': createMapProviderConnection,
  'media-host': createMediaHostConnection,
  'message-provider': createMessageProviderConnection,
  'content-system': createContentSystemConnection,
  'review-provider': createReviewProviderConnection,
  'support-tool': createSupportToolConnection,
  'data-warehouse': createDataWarehouseConnection,
};
