import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUpgradesOptions } from './upgrades-options';

/** What the studio asks about “Upgrades”. */
export const upgradesSettings = widgetSettings(readUpgradesOptions, [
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
