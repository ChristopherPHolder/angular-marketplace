import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWhoDecidesWhatOptions } from './who-decides-what-options';

/** What the studio asks about “Who decides what”. */
export const whoDecidesWhatSettings = widgetSettings(
  readWhoDecidesWhatOptions,
  [
    { name: 'heading', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'long-text' },
    {
      name: 'units',
      label: 'Groups',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'lead', label: 'Led by', type: 'text' },
        { name: 'decides', label: 'Decides', type: 'text', required: true },
        { name: 'under', label: 'Answers to', type: 'text' },
      ],
    },
  ],
);
