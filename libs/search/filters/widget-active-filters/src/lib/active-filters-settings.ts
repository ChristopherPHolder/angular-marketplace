import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readActiveFiltersOptions } from './active-filters-options';

/** What the studio asks about “Active filters”. */
export const activefiltersSettings = widgetSettings(readActiveFiltersOptions, [
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
