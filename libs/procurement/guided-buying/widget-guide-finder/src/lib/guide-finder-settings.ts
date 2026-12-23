import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGuideFinderOptions } from './guide-finder-options';

/** What the studio asks about “Guide finder”. */
export const guidefinderSettings = widgetSettings(readGuideFinderOptions, [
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
