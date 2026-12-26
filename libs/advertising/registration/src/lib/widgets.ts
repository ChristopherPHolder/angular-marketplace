// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'campaigns/campaign-status': () =>
    import('@marketplace/advertising/campaigns/widget-campaign-status').then(
      (m) => m.CampaignStatusWidget,
    ),
  'boosts/sponsored-listings': () =>
    import('@marketplace/advertising/boosts/widget-sponsored-listings').then(
      (m) => m.SponsoredListingsWidget,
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
