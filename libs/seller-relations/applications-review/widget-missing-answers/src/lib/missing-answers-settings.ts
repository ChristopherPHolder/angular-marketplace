import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMissingAnswersOptions } from './missing-answers-options';

/** What the studio asks about “Missing answers”. */
export const missinganswersSettings = widgetSettings(
  readMissingAnswersOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'What is on the list',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'there', label: 'There', type: 'yes-no', required: true },
      ],
    },
  ],
);
