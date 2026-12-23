import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCertificateProgressOptions } from './certificate-progress-options';

/** What the studio asks about “Certificate progress”. */
export const certificateprogressSettings = widgetSettings(
  readCertificateProgressOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
