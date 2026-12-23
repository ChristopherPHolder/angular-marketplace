// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'campaigns/campaign-status': () =>
    import('@marketplace/advertising/campaigns/widget-campaign-status').then(
      (m) => m.CampaignStatusWidget,
    ),
  'boosts/sponsored-listings': () =>
    import('@marketplace/advertising/boosts/widget-sponsored-listings').then(
      (m) => m.SponsoredListingsWidget,
    ),
  'boosts/sponsored-sellers': () =>
    import('@marketplace/advertising/boosts/widget-sponsored-sellers').then(
      (m) => m.SponsoredSellersWidget,
    ),
  'creatives/ad-preview': () =>
    import('@marketplace/advertising/creatives/widget-ad-preview').then(
      (m) => m.AdPreviewWidget,
    ),
  'budgets/budget-left': () =>
    import('@marketplace/advertising/budgets/widget-budget-left').then(
      (m) => m.BudgetLeftWidget,
    ),
  'reports/ad-performance': () =>
    import('@marketplace/advertising/reports/widget-ad-performance').then(
      (m) => m.AdPerformanceWidget,
    ),
};
