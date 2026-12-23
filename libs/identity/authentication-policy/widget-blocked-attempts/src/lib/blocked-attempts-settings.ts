import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBlockedAttemptsOptions } from './blocked-attempts-options';

/** What the studio asks about “Blocked attempts”. */
export const blockedattemptsSettings = widgetSettings(
  readBlockedAttemptsOptions,
  [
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
  ],
);
