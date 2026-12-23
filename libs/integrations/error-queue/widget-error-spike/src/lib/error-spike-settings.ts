import { widgetSettings } from '@marketplace/core/widgets/util';
import { readErrorSpikeOptions } from './error-spike-options';

/** What the studio asks about “Error spike”. */
export const errorspikeSettings = widgetSettings(readErrorSpikeOptions, [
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
