import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLabelsToPrintOptions } from './labels-to-print-options';

/** What the studio asks about “Labels to print”. */
export const labelstoprintSettings = widgetSettings(readLabelsToPrintOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
