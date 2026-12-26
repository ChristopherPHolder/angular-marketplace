// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'service-levels/response-time': () =>
    import(
      '@marketplace/seller-success/service-levels/widget-response-time'
    ).then((m) => m.ResponseTimeWidget),
  'growth-advisor/price-advice': () =>
    import(
      '@marketplace/seller-success/growth-advisor/widget-price-advice'
    ).then((m) => m.PriceAdviceWidget),
  'fee-estimator/fee-preview': () =>
    import('@marketplace/seller-success/fee-estimator/widget-fee-preview').then(
      (m) => m.FeePreviewWidget,
    ),
};
