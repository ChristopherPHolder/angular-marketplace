import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWhatYouGetOptions } from './what-you-get-options';

/** What the studio asks about “What you get”. */
export const whatYouGetSettings = widgetSettings(readWhatYouGetOptions, [
  { name: 'heading', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'long-text' },
  {
    name: 'benefits',
    label: 'What people get',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'text', label: 'In a sentence', type: 'text' },
      { name: 'worth', label: 'Worth in a year', type: 'number' },
    ],
  },
]);
