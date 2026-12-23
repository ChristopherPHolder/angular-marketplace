import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWarehouseLoadOptions } from './warehouse-load-options';

/** What the studio asks about “Warehouse load”. */
export const warehouseloadSettings = widgetSettings(readWarehouseLoadOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
