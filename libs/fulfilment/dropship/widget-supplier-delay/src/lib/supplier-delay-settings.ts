import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSupplierDelayOptions } from './supplier-delay-options';

/** What the studio asks about “Supplier delay”. */
export const supplierdelaySettings = widgetSettings(readSupplierDelayOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
