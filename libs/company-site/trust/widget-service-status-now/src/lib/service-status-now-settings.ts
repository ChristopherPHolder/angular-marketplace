import { widgetSettings } from '@marketplace/core/widgets/util';
import { readServiceStatusNowOptions } from './service-status-now-options';

/** What the studio asks about “Service status now”. */
export const servicestatusnowSettings = widgetSettings(
  readServiceStatusNowOptions,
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
