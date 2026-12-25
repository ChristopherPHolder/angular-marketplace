import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShopfrontStatusOptions } from './shopfront-status-options';

/** What the studio asks about “Shopfront status”. */
export const shopfrontStatusSettings = widgetSettings(
  readShopfrontStatusOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'tips',
      label: 'How many tips at once',
      type: 'number',
      min: 1,
      max: 5,
    },
    {
      name: 'whenComplete',
      label: 'When nothing is missing',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
