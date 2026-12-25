import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLabelsToPrintOptions } from './labels-to-print-options';

/** What the studio asks about “Labels to print”. */
export const labelsToPrintSettings = widgetSettings(readLabelsToPrintOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'most', label: 'How many at most', type: 'number', min: 1, max: 12 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
