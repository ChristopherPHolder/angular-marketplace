import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSupplierScoreOptions } from './supplier-score-options';

/** What the studio asks about “Supplier score”. */
export const supplierscoreSettings = widgetSettings(readSupplierScoreOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
