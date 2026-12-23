import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGateInstructionsOptions } from './gate-instructions-options';

/** What the studio asks about “Gate instructions”. */
export const gateinstructionsSettings = widgetSettings(
  readGateInstructionsOptions,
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
