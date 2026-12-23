import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDropOffStepOptions } from './drop-off-step-options';

/** What the studio asks about “Drop off step”. */
export const dropoffstepSettings = widgetSettings(readDropOffStepOptions, [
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
