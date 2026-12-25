import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBudgetLeftOptions } from './budget-left-options';

/** What the studio asks about “Budget left”. */
export const budgetLeftSettings = widgetSettings(readBudgetLeftOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'target',
    label: 'What it takes',
    type: 'number',
    min: 1,
    max: 10000,
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
