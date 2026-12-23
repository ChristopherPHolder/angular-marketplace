import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShortlistSizeOptions } from './shortlist-size-options';

/** What the studio asks about “Shortlist size”. */
export const shortlistsizeSettings = widgetSettings(readShortlistSizeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'target', label: 'What it takes', type: 'number', min: 1, max: 100 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
