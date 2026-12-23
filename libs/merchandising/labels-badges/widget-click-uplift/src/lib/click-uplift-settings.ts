import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readClickUpliftOptions } from './click-uplift-options';

/** What the studio asks about “Click uplift”. */
export const clickupliftSettings = widgetSettings(readClickUpliftOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
