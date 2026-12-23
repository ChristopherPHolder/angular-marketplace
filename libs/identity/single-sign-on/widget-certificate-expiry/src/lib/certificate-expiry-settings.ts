import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCertificateExpiryOptions } from './certificate-expiry-options';

/** What the studio asks about “Certificate expiry”. */
export const certificateexpirySettings = widgetSettings(
  readCertificateExpiryOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Rows',
      type: 'rows',
      columns: [
        { name: 'company', label: 'Company', type: 'text', required: true },
        { name: 'protocol', label: 'Protocol', type: 'text', required: true },
        { name: 'expires', label: 'Expires', type: 'text', required: true },
      ],
    },
  ],
);
