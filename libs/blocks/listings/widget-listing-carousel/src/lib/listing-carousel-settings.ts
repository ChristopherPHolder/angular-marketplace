import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readListingCarouselOptions } from './listing-carousel-options';

/** What the studio asks about “Listing carousel”. */
export const listingCarouselSettings = widgetSettings(
  readListingCarouselOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'show',
      label: 'What to show',
      type: 'choice',
      options: toOptions(['newest', 'most-wanted', 'cheapest', 'ending-soon']),
    },
    {
      name: 'category',
      label: 'Id of a category, or empty for all of them',
      type: 'text',
    },
    { name: 'count', label: 'How many', type: 'number', min: 4, max: 24 },
    { name: 'link', label: 'Where all of them are', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
