import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLeftToSpendOptions } from './left-to-spend-options';

/** What the studio asks about “Left to spend”. */
export const lefttospendSettings = widgetSettings(readLeftToSpendOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
