import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMyAcknowledgementsOptions } from './my-acknowledgements-options';

/** What the studio asks about “My acknowledgements”. */
export const myacknowledgementsSettings = widgetSettings(
  readMyAcknowledgementsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'What is on the list',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
