import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readReviewPhotosOptions } from './review-photos-options';

/** What the studio asks about “Review photos”. */
export const reviewPhotosSettings = widgetSettings(readReviewPhotosOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
