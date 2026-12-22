// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'finance/monthly-cost': () =>
    import('@marketplace/services/finance/widget-monthly-cost').then(
      (m) => m.MonthlyCostWidget,
    ),
  'finance/affordable-price': () =>
    import('@marketplace/services/finance/widget-affordable-price').then(
      (m) => m.AffordablePriceWidget,
    ),
};
