import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExposureOptions } from './exposure-options';

/** What the studio asks about “Exposure”. */
export const exposureSettings = widgetSettings(readExposureOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Points',
    type: 'rows',
    columns: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'value', label: 'Value', type: 'number', required: true },
    ],
  },
]);
