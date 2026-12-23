import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readStockAlertsOptions } from './stock-alerts-options';

/** What the studio asks about “Stock alerts”. */
export const stockalertsSettings = widgetSettings(readStockAlertsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'atMost',
    label: 'Warn from so many pieces',
    type: 'number',
    min: 0,
    max: 100,
  },
  {
    name: 'count',
    label: 'How many listings',
    type: 'number',
    min: 1,
    max: 20,
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
