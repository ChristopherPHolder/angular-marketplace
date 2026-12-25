import { widgetSettings } from '@marketplace/core/widgets/util';
import { readImportDutiesOptions } from './import-duties-options';

/** What the studio asks about “Import duties”. */
export const importDutiesSettings = widgetSettings(readImportDutiesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'value',
    label: 'What it costs at first',
    type: 'number',
    min: 10,
    max: 5000,
  },
  {
    name: 'delivery',
    label: 'Delivery at first',
    type: 'number',
    min: 0,
    max: 500,
  },
  { name: 'duty', label: 'Duty at first', type: 'number', min: 0, max: 20 },
  {
    name: 'rate',
    label: 'Tax where you live at first',
    type: 'number',
    min: 0,
    max: 27,
  },
]);
