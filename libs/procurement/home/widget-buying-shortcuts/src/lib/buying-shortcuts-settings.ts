import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBuyingShortcutsOptions } from './buying-shortcuts-options';

/** What the studio asks about “Buying shortcuts”. */
export const buyingshortcutsSettings = widgetSettings(
  readBuyingShortcutsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'What is on the list',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
