import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAppealRateOptions } from './appeal-rate-options';

/** What the studio asks about “Appeal rate”. */
export const appealrateSettings = widgetSettings(readAppealRateOptions, [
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
