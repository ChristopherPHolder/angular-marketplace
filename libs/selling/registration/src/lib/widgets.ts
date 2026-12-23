// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'overview/sales-today': () =>
    import('@marketplace/selling/overview/widget-sales-today').then(
      (m) => m.SalesTodayWidget,
    ),
  'overview/to-do-list': () =>
    import('@marketplace/selling/overview/widget-to-do-list').then(
      (m) => m.ToDoListWidget,
    ),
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
  'sales/open-sales': () =>
    import('@marketplace/selling/sales/widget-open-sales').then(
      (m) => m.OpenSalesWidget,
    ),
  'sales/sales-chart': () =>
    import('@marketplace/selling/sales/widget-sales-chart').then(
      (m) => m.SalesChartWidget,
    ),
  'repricing/price-suggestion': () =>
    import('@marketplace/selling/repricing/widget-price-suggestion').then(
      (m) => m.PriceSuggestionWidget,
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
  'shipping/labels-to-print': () =>
    import('@marketplace/selling/shipping/widget-labels-to-print').then(
      (m) => m.LabelsToPrintWidget,
    ),
  'returns-received/open-returns': () =>
    import('@marketplace/selling/returns-received/widget-open-returns').then(
      (m) => m.OpenReturnsWidget,
    ),
  'offers-received/new-offers': () =>
    import('@marketplace/selling/offers-received/widget-new-offers').then(
      (m) => m.NewOffersWidget,
    ),
  'plans/plan-usage': () =>
    import('@marketplace/selling/plans/widget-plan-usage').then(
      (m) => m.PlanUsageWidget,
    ),
};
