import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBiggestGapOptions } from './biggest-gap-options';

/** What the studio asks about “Biggest gap”. */
export const biggestgapSettings = widgetSettings(readBiggestGapOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many at most', type: 'number', min: 1, max: 24 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
