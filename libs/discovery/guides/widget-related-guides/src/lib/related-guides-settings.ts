import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRelatedGuidesOptions } from './related-guides-options';

/** What the studio asks about “Related guides”. */
export const relatedguidesSettings = widgetSettings(readRelatedGuidesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many at most', type: 'number', min: 1, max: 24 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
  {
    name: 'order',
    label: 'Order',
    type: 'choice',
    options: toOptions(['most read first', 'newest first']),
  },
  {
    name: 'found',
    label: 'What somebody looks for with the finder',
    type: 'yes-no',
  },
  { name: 'all', label: 'With a link to all guides', type: 'yes-no' },
]);
