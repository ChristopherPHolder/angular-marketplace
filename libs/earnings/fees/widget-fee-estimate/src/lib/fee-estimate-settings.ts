import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFeeEstimateOptions } from './fee-estimate-options';

/** What the studio asks about “Fee estimate”. */
export const feeestimateSettings = widgetSettings(readFeeEstimateOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'question', label: 'What it asks', type: 'text' },
  {
    name: 'examples',
    label: 'Examples to try',
    type: 'rows',
    columns: [{ name: 'text', label: 'Text', type: 'text', required: true }],
  },
]);
