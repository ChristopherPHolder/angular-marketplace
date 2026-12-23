import { widgetSettings } from '@marketplace/core/widgets/util';
import { readReviewersOptions } from './reviewers-options';

/** What the studio asks about “Reviewers”. */
export const reviewersSettings = widgetSettings(readReviewersOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'part', label: 'Part', type: 'text', required: true },
      { name: 'who', label: 'Who', type: 'text', required: true },
      { name: 'state', label: 'State', type: 'text', required: true },
    ],
  },
]);
