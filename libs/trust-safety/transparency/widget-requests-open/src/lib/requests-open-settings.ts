import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRequestsOpenOptions } from './requests-open-options';

/** What the studio asks about “Requests open”. */
export const requestsopenSettings = widgetSettings(readRequestsOpenOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'authority', label: 'Authority', type: 'text', required: true },
      { name: 'about', label: 'About', type: 'text', required: true },
      { name: 'due', label: 'Due', type: 'text', required: true },
    ],
  },
]);
