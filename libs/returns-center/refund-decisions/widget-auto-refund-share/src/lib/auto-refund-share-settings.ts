import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAutoRefundShareOptions } from './auto-refund-share-options';

/** What the studio asks about “Auto refund share”. */
export const autorefundshareSettings = widgetSettings(
  readAutoRefundShareOptions,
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
