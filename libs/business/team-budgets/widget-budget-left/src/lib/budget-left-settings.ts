import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBudgetLeftOptions } from './budget-left-options';

/** What the studio asks about “Budget left”. */
export const budgetleftSettings = widgetSettings(readBudgetLeftOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
