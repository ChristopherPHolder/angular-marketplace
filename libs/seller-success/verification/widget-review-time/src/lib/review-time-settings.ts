import { widgetSettings } from '@marketplace/core/widgets/util';
import { readReviewTimeOptions } from './review-time-options';

/** What the studio asks about “Review time”. */
export const reviewtimeSettings = widgetSettings(readReviewTimeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'steps',
    label: 'Steps',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
