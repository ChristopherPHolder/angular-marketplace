import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMergeSuggestionsOptions } from './merge-suggestions-options';

/** What the studio asks about “Merge suggestions”. */
export const mergesuggestionsSettings = widgetSettings(
  readMergeSuggestionsOptions,
  [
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
  ],
);
