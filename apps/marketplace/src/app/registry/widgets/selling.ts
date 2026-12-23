// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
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
  'reputation/reputation-score': () =>
    import('@marketplace/selling/reputation/widget-reputation-score').then(
      (m) => m.ReputationScoreWidget,
    ),
};
