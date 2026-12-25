import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRatingBarOptions } from './rating-bar-options';

/** What the studio asks about “Rating bar”. */
export const ratingBarSettings = widgetSettings(readRatingBarOptions, [
  { name: 'link', label: 'Where all reviews are', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
