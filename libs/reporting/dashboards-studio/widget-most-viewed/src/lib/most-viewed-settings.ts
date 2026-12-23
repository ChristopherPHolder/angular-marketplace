import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMostViewedOptions } from './most-viewed-options';

/** What the studio asks about “Most viewed”. */
export const mostviewedSettings = widgetSettings(readMostViewedOptions, [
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
