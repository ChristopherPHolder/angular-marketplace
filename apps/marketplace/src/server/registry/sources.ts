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
import { createCommercePlatformListingSource } from '@marketplace/sources/commerce-platform/listing';
import { createCommercePlatformCategorySource } from '@marketplace/sources/commerce-platform/category';
import { createCommercePlatformCollectionSource } from '@marketplace/sources/commerce-platform/collection';
import { createCommercePlatformMediaAssetSource } from '@marketplace/sources/commerce-platform/media-asset';
import { createCommercePlatformOrderSource } from '@marketplace/sources/commerce-platform/order';
import { createCommercePlatformPromotionSource } from '@marketplace/sources/commerce-platform/promotion';
import { createCommercePlatformUserSource } from '@marketplace/sources/commerce-platform/user';
import { createPaymentProviderPaymentSource } from '@marketplace/sources/payment-provider/payment';
import { createPaymentProviderPayoutSource } from '@marketplace/sources/payment-provider/payout';
import { createPaymentProviderInvoiceSource } from '@marketplace/sources/payment-provider/invoice';
import { createPaymentProviderClaimSource } from '@marketplace/sources/payment-provider/claim';
import { createShippingProviderShipmentSource } from '@marketplace/sources/shipping-provider/shipment';
import { createShippingProviderQuoteSource } from '@marketplace/sources/shipping-provider/quote';
import { createReviewProviderReviewSource } from '@marketplace/sources/review-provider/review';
import { createReviewProviderQuestionSource } from '@marketplace/sources/review-provider/question';
import { createSupportToolCaseSource } from '@marketplace/sources/support-tool/case';
import { createSupportToolConversationSource } from '@marketplace/sources/support-tool/conversation';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { createCommercePlatformConnection } from '@marketplace/sources/commerce-platform/connection';
import { createPaymentProviderConnection } from '@marketplace/sources/payment-provider/connection';
import { createShippingProviderConnection } from '@marketplace/sources/shipping-provider/connection';
import { createReviewProviderConnection } from '@marketplace/sources/review-provider/connection';
import { createSupportToolConnection } from '@marketplace/sources/support-tool/connection';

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
];

/** How to reach each of them. Once per server is enough. */
export const connections: Readonly<Record<string, () => unknown>> = {
  demo: createDemoConnection,
  'commerce-platform': createCommercePlatformConnection,
  'payment-provider': createPaymentProviderConnection,
  'shipping-provider': createShippingProviderConnection,
  'review-provider': createReviewProviderConnection,
  'support-tool': createSupportToolConnection,
};
