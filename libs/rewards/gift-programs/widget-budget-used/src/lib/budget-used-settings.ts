import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBudgetUsedOptions } from './budget-used-options';

/** What the studio asks about “Budget used”. */
export const budgetusedSettings = widgetSettings(readBudgetUsedOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'target', label: 'What it takes', type: 'number', min: 1, max: 1000 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
