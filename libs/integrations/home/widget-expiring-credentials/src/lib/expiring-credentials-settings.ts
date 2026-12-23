import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExpiringCredentialsOptions } from './expiring-credentials-options';

/** What the studio asks about “Expiring credentials”. */
export const expiringcredentialsSettings = widgetSettings(
  readExpiringCredentialsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Rows',
      type: 'rows',
      columns: [
        { name: 'system', label: 'System', type: 'text', required: true },
        { name: 'what', label: 'What', type: 'text', required: true },
        { name: 'expires', label: 'Expires', type: 'text', required: true },
      ],
    },
  ],
);
