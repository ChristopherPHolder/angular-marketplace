import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCostPerReturnOptions } from './cost-per-return-options';

/** What the studio asks about “Cost per return”. */
export const costperreturnSettings = widgetSettings(readCostPerReturnOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
