import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFeePreviewOptions } from './fee-preview-options';

/** What the studio asks about “Fee preview”. */
export const feePreviewSettings = widgetSettings(readFeePreviewOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'price',
    label: 'Sale price at first',
    type: 'number',
    min: 1,
    max: 100000,
  },
  { name: 'rate', label: 'Fee in % at first', type: 'number', min: 0, max: 30 },
]);
