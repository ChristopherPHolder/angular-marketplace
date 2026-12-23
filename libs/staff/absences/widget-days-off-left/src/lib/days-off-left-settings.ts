import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDaysOffLeftOptions } from './days-off-left-options';

/** What the studio asks about “Days off left”. */
export const daysoffleftSettings = widgetSettings(readDaysOffLeftOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'target', label: 'What it takes', type: 'number', min: 1, max: 300 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
