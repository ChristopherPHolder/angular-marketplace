import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTrustedFlaggersOptions } from './trusted-flaggers-options';

/** What the studio asks about “Trusted flaggers”. */
export const trustedflaggersSettings = widgetSettings(
  readTrustedFlaggersOptions,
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
