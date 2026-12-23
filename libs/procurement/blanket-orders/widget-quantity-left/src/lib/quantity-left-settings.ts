import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQuantityLeftOptions } from './quantity-left-options';

/** What the studio asks about “Quantity left”. */
export const quantityleftSettings = widgetSettings(readQuantityLeftOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
