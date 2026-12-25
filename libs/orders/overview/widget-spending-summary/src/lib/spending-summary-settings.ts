import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSpendingSummaryOptions } from './spending-summary-options';

/** What the studio asks about “Spending summary”. */
export const spendingSummarySettings = widgetSettings(
  readSpendingSummaryOptions,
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
