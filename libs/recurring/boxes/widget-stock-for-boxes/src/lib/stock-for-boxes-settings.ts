import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readStockForBoxesOptions } from './stock-for-boxes-options';

/** What the studio asks about “Stock for boxes”. */
export const stockforboxesSettings = widgetSettings(readStockForBoxesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
