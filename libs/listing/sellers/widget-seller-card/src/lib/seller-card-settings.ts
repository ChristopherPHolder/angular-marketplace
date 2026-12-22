import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSellerCardOptions } from './seller-card-options';

/** What the studio asks about “Seller card”. */
export const sellercardSettings = widgetSettings(readSellerCardOptions, [
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
