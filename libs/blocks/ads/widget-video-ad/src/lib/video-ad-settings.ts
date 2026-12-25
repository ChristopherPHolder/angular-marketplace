import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readVideoAdOptions } from './video-ad-options';

/** What the studio asks about “Video ad”. */
export const videoAdSettings = widgetSettings(readVideoAdOptions, [
  {
    name: 'placement',
    label: 'Which campaigns, by the place they were booked for',
    type: 'choice',
    options: toOptions(['home', 'search-results', 'listing-page']),
  },
  { name: 'label', label: 'Text of the button', type: 'text' },
]);
