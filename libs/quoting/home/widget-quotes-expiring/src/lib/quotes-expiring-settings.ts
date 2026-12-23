import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuotesExpiringOptions } from './quotes-expiring-options';

/** What the studio asks about “Quotes expiring”. */
export const quotesexpiringSettings = widgetSettings(
  readQuotesExpiringOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
