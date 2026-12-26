// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'balance/balance-card': () =>
    import('@marketplace/earnings/balance/widget-balance-card').then(
      (m) => m.BalanceCardWidget,
    ),
  'payouts/next-payout': () =>
    import('@marketplace/earnings/payouts/widget-next-payout').then(
      (m) => m.NextPayoutWidget,
    ),
  'fees/fee-estimate': () =>
    import('@marketplace/earnings/fees/widget-fee-estimate').then(
      (m) => m.FeeEstimateWidget,
    ),
};
