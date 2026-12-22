import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNumberFieldOptions } from './number-field-options';

/** What the studio asks about “Number field”. */
export const numberfieldSettings = widgetSettings(readNumberFieldOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'question', label: 'What it asks', type: 'text' },
  {
    name: 'examples',
    label: 'Examples to try',
    type: 'rows',
    columns: [{ name: 'text', label: 'Text', type: 'text', required: true }],
  },
]);
