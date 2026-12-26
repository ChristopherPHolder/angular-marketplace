// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'tiers/next-tier': () =>
    import('@marketplace/contract-pricing/tiers/widget-next-tier').then(
      (m) => m.NextTierWidget,
    ),
  'currencies/rate-movement': () =>
    import(
      '@marketplace/contract-pricing/currencies/widget-rate-movement'
    ).then((m) => m.RateMovementWidget),
  'cost-inputs/margin-at-risk': () =>
    import(
      '@marketplace/contract-pricing/cost-inputs/widget-margin-at-risk'
    ).then((m) => m.MarginAtRiskWidget),
};
