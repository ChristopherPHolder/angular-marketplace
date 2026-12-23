import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCertificateCardOptions } from './certificate-card-options';

/** What the studio asks about “Certificate card”. */
export const certificatecardSettings = widgetSettings(
  readCertificateCardOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
