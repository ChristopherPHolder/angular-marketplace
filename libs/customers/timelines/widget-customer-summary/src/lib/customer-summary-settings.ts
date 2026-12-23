import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCustomerSummaryOptions } from './customer-summary-options';

/** What the studio asks about “Customer summary”. */
export const customersummarySettings = widgetSettings(
  readCustomerSummaryOptions,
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
