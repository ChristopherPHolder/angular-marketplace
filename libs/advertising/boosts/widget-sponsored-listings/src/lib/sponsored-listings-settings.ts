import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSponsoredListingsOptions } from './sponsored-listings-options';

/** What the studio asks about “Sponsored listings”. */
export const sponsoredListingsSettings = widgetSettings(
  readSponsoredListingsOptions,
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
      name: 'order',
      label: 'In which order',
      type: 'choice',
      options: toOptions(['newest', 'by-chance']),
    },
    {
      name: 'card',
      label: 'What a card says',
      type: 'choice',
      options: toOptions(['small', 'with-chips', 'photo-first']),
    },
  ],
);
