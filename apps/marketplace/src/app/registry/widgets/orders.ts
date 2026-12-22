// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'history/latest-order': () =>
    import('@marketplace/orders/history/widget-latest-order').then(
      (m) => m.LatestOrderWidget,
    ),
};
