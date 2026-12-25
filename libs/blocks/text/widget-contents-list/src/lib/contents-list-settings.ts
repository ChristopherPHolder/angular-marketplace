import { widgetSettings } from '@marketplace/core/widgets/util';
import { readContentsListOptions } from './contents-list-options';

/** What the studio asks about “Contents list”. */
export const contentsListSettings = widgetSettings(readContentsListOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'headings',
    label: 'Headings of the blocks it leads to',
    type: 'long-text',
    help: 'One per line',
  },
]);
