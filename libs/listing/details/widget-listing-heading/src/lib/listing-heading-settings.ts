import { widgetSettings } from '@marketplace/core/widgets/util';
import { readListingHeadingOptions } from './listing-heading-options';

/** What the studio asks about “Listing heading”. */
export const listingheadingSettings = widgetSettings(
  readListingHeadingOptions,
  [
    {
      name: 'account',
      label: 'Say whether a business sells it',
      type: 'yes-no',
    },
    { name: 'views', label: 'Say how often it was seen', type: 'yes-no' },
  ],
);
