import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuickFiltersOptions } from './quick-filters-options';

/** What the studio asks about “Quick filters”. */
export const quickFiltersSettings = widgetSettings(readQuickFiltersOptions, [
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
