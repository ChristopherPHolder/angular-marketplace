import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readYieldTodayOptions } from './yield-today-options';

/** What the studio asks about “Yield today”. */
export const yieldtodaySettings = widgetSettings(readYieldTodayOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'target', label: 'What it takes', type: 'number', min: 1, max: 1000 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
