import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSellerBadgesOptions } from './seller-badges-options';

/** What the studio asks about “Seller badges”. */
export const sellerBadgesSettings = widgetSettings(readSellerBadgesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
