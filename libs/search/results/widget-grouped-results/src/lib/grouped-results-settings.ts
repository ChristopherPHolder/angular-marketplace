import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGroupedResultsOptions } from './grouped-results-options';

/** What the studio asks about “Grouped results”. */
export const groupedresultsSettings = widgetSettings(
  readGroupedResultsOptions,
  [
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
