import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBudgetOfHoursOptions } from './budget-of-hours-options';

/** What the studio asks about “Budget of hours”. */
export const budgetofhoursSettings = widgetSettings(readBudgetOfHoursOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
