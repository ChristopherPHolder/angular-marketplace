import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExpiringConsentOptions } from './expiring-consent-options';

/** What the studio asks about “Expiring consent”. */
export const expiringconsentSettings = widgetSettings(
  readExpiringConsentOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'topics',
      label: 'Topics',
      type: 'rows',
      columns: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
