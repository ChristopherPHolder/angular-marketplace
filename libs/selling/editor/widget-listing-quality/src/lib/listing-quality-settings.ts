import { widgetSettings } from '@marketplace/core/widgets/util';
import { readListingQualityOptions } from './listing-quality-options';

/** What the studio asks about “Listing quality”. */
export const listingqualitySettings = widgetSettings(
  readListingQualityOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'most',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 10,
    },
  ],
);
