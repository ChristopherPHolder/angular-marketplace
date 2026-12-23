import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSavingsThisYearOptions } from './savings-this-year-options';

/** What the studio asks about “Savings this year”. */
export const savingsthisyearSettings = widgetSettings(
  readSavingsThisYearOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'target',
      label: 'What it takes',
      type: 'number',
      min: 1,
      max: 5000000,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
