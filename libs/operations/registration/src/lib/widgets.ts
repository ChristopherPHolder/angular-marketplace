// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'moderation/queue-size': () =>
    import('@marketplace/operations/moderation/widget-queue-size').then(
      (m) => m.QueueSizeWidget,
    ),
  'disputes/open-disputes': () =>
    import('@marketplace/operations/disputes/widget-open-disputes').then(
      (m) => m.OpenDisputesWidget,
    ),
  'fraud/risk-score': () =>
    import('@marketplace/operations/fraud/widget-risk-score').then(
      (m) => m.RiskScoreWidget,
    ),
};
