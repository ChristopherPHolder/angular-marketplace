import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMoreFromThisSellerOptions } from './more-from-this-seller-options';

/** What the studio asks about “More from this seller”. */
export const moreFromThisSellerSettings = widgetSettings(
  readMoreFromThisSellerOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 24,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
    {
      name: 'counted',
      label: 'How many there are, in the heading',
      type: 'yes-no',
    },
    {
      name: 'card',
      label: 'What a card says',
      type: 'choice',
      options: toOptions(['small', 'with-chips', 'photo-first']),
    },
  ],
);
