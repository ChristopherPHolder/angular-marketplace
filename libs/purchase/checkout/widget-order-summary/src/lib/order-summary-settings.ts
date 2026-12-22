import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOrderSummaryOptions } from './order-summary-options';

/** What the studio asks about “Order summary”. */
export const ordersummarySettings = widgetSettings(readOrderSummaryOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
