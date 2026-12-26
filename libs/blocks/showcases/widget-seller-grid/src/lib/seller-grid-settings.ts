import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSellerGridOptions } from './seller-grid-options';

/** What the studio asks about “Seller grid”. */
export const sellerGridSettings = widgetSettings(readSellerGridOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many', type: 'number', min: 2, max: 12 },
  { name: 'link', label: 'Where all of them are', type: 'text' },
  {
    name: 'specialties',
    label: 'Only who does one of these, one per line',
    type: 'long-text',
  },
  {
    name: 'columns',
    label: 'Columns of tiles with a logo',
    type: 'number',
    min: 2,
    max: 6,
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
