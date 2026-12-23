import { widgetSettings } from '@marketplace/core/widgets/util';
import { readHealthLightOptions } from './health-light-options';

/** What the studio asks about “Health light”. */
export const healthlightSettings = widgetSettings(readHealthLightOptions, [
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
]);
