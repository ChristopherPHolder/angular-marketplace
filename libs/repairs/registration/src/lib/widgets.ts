// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'jobs/repair-status': () =>
    import('@marketplace/repairs/jobs/widget-repair-status').then(
      (m) => m.RepairStatusWidget,
    ),
  'resale/resale-value': () =>
    import('@marketplace/repairs/resale/widget-resale-value').then(
      (m) => m.ResaleValueWidget,
    ),
  'trade-in/trade-in-value': () =>
    import('@marketplace/repairs/trade-in/widget-trade-in-value').then(
      (m) => m.TradeInValueWidget,
    ),
};
