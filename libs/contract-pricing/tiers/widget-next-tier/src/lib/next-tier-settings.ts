import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNextTierOptions } from './next-tier-options';

/** What the studio asks about “Next tier”. */
export const nexttierSettings = widgetSettings(readNextTierOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'from', label: 'From', type: 'number', required: true },
      { name: 'off', label: 'Off', type: 'number', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
    ],
  },
]);
