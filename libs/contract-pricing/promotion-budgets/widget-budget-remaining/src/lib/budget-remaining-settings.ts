import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBudgetRemainingOptions } from './budget-remaining-options';

/** What the studio asks about “Budget remaining”. */
export const budgetremainingSettings = widgetSettings(
  readBudgetRemainingOptions,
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
