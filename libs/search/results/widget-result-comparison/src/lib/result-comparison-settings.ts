import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResultComparisonOptions } from './result-comparison-options';

/** What the studio asks about “Result comparison”. */
export const resultcomparisonSettings = widgetSettings(
  readResultComparisonOptions,
  [
    {
      name: 'count',
      label: 'How many to compare',
      type: 'number',
      min: 2,
      max: 5,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
