// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'onboarding/setup-checklist': () =>
    import('@marketplace/selling/onboarding/widget-setup-checklist').then(
      (m) => m.SetupChecklistWidget,
    ),
  'editor/listing-quality': () =>
    import('@marketplace/selling/editor/widget-listing-quality').then(
      (m) => m.ListingQualityWidget,
    ),
  'editor/photo-tips': () =>
    import('@marketplace/selling/editor/widget-photo-tips').then(
      (m) => m.PhotoTipsWidget,
    ),
  'inventory/stock-alerts': () =>
    import('@marketplace/selling/inventory/widget-stock-alerts').then(
      (m) => m.StockAlertsWidget,
    ),
  'inventory/expiring-listings': () =>
    import('@marketplace/selling/inventory/widget-expiring-listings').then(
      (m) => m.ExpiringListingsWidget,
    ),
  'promotions/promotion-status': () =>
    import('@marketplace/selling/promotions/widget-promotion-status').then(
      (m) => m.PromotionStatusWidget,
    ),
  'shopfront/shopfront-status': () =>
    import('@marketplace/selling/shopfront/widget-shopfront-status').then(
      (m) => m.ShopfrontStatusWidget,
    ),
  'reputation/reputation-score': () =>
    import('@marketplace/selling/reputation/widget-reputation-score').then(
      (m) => m.ReputationScoreWidget,
    ),
};
