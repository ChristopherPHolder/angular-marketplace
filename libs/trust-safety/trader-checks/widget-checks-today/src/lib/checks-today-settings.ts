import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readChecksTodayOptions } from './checks-today-options';

/** What the studio asks about “Checks today”. */
export const checkstodaySettings = widgetSettings(readChecksTodayOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
