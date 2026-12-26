import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGuideTagsOptions } from './guide-tags-options';

/** What the studio asks about “Guide tags”. */
export const guidetagsSettings = widgetSettings(readGuideTagsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'count',
    label: 'How many at most',
    type: 'number',
    min: 1,
    max: 100,
  },
]);
