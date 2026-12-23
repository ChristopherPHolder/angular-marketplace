import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWhoApprovesThisOptions } from './who-approves-this-options';

/** What the studio asks about “Who approves this”. */
export const whoapprovesthisSettings = widgetSettings(
  readWhoApprovesThisOptions,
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
