import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPromoTileOptions } from './promo-tile-options';

/** What the studio asks about “Promo tile”. */
export const promotileSettings = widgetSettings(readPromoTileOptions, [
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'link', label: 'Where the button leads', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
