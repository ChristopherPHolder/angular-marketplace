import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGuideCommentsOptions } from './guide-comments-options';

/** What the studio asks about “Guide comments”. */
export const guidecommentsSettings = widgetSettings(readGuideCommentsOptions, [
  { name: 'title', label: 'Heading of the form', type: 'text' },
  {
    name: 'count',
    label: 'How many at first',
    type: 'number',
    min: 1,
    max: 100,
  },
  {
    name: 'order',
    label: 'Order',
    type: 'choice',
    options: toOptions(['oldest first', 'newest first']),
  },
  { name: 'open', label: 'People can write one', type: 'yes-no' },
]);
