import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMyAttainmentOptions } from './my-attainment-options';

/** What the studio asks about “My attainment”. */
export const myattainmentSettings = widgetSettings(readMyAttainmentOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
