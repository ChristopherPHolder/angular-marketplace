import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSupplyGaugeOptions } from './supply-gauge-options';

/** What the studio asks about “Supply gauge”. */
export const supplygaugeSettings = widgetSettings(readSupplyGaugeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
