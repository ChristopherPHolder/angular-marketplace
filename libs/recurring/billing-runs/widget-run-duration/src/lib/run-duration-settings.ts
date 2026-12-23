import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRunDurationOptions } from './run-duration-options';

/** What the studio asks about “Run duration”. */
export const rundurationSettings = widgetSettings(readRunDurationOptions, [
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
