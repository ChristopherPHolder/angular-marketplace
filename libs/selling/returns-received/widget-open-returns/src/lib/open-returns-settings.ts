import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOpenReturnsOptions } from './open-returns-options';

/** What the studio asks about “Open returns”. */
export const openreturnsSettings = widgetSettings(readOpenReturnsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'most', label: 'How many at most', type: 'number', min: 1, max: 12 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
