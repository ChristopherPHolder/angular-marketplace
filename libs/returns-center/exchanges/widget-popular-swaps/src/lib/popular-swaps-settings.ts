import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPopularSwapsOptions } from './popular-swaps-options';

/** What the studio asks about “Popular swaps”. */
export const popularswapsSettings = widgetSettings(readPopularSwapsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
