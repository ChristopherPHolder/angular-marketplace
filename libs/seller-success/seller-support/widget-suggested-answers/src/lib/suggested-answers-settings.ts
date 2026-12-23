import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSuggestedAnswersOptions } from './suggested-answers-options';

/** What the studio asks about “Suggested answers”. */
export const suggestedanswersSettings = widgetSettings(
  readSuggestedAnswersOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'topics',
      label: 'Topics',
      type: 'rows',
      columns: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
