// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'campaigns/campaign-status': () =>
    import('@marketplace/advertising/campaigns/widget-campaign-status').then(
      (m) => m.CampaignStatusWidget,
    ),
  'boosts/sponsored-listings': () =>
    import('@marketplace/advertising/boosts/widget-sponsored-listings').then(
      (m) => m.SponsoredListingsWidget,
    ),
  'boosts/sponsored-sellers': preset('records/explorer/record-list', {
    kind: 'seller',
    title: 'Sponsored sellers',
    empty: 'There are no sponsored sellers right now',
    as: 'grid',
    count: 3,
    sort: '-rating',
    filters: [{ name: 'status', value: 'active' }],
    link: 'listing/sellers',
    whenEmpty: 'say',
  }),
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
