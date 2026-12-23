import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEffectiveRateOptions } from './effective-rate-options';

/** What the studio asks about “Effective rate”. */
export const effectiverateSettings = widgetSettings(readEffectiveRateOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'facts',
    label: 'Facts',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'value', label: 'Value', type: 'text', required: true },
      { name: 'note', label: 'Note', type: 'text', required: true },
    ],
  },
]);
