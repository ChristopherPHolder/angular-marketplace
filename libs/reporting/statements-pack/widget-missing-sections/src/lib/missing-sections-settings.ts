import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMissingSectionsOptions } from './missing-sections-options';

/** What the studio asks about “Missing sections”. */
export const missingsectionsSettings = widgetSettings(
  readMissingSectionsOptions,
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
