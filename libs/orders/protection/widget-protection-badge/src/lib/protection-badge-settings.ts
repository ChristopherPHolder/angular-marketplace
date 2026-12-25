import { widgetSettings } from '@marketplace/core/widgets/util';
import { readProtectionBadgeOptions } from './protection-badge-options';

/** What the studio asks about “Protection badge”. */
export const protectionBadgeSettings = widgetSettings(
  readProtectionBadgeOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'checks',
      label: 'What was checked',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
