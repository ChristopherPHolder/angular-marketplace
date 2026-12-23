import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDisplayAdOptions } from './display-ad-options';

/** What the studio asks about “Display ad”. */
export const displayadSettings = widgetSettings(readDisplayAdOptions, [
  {
    name: 'placement',
    label: 'Which campaigns, by the place they were booked for',
    type: 'choice',
    options: toOptions(['home', 'search-results', 'listing-page']),
  },
  {
    name: 'position',
    label: 'Which of them, so that two ads on a page differ',
    type: 'number',
    min: 1,
    max: 12,
  },
  {
    name: 'size',
    label: 'Its size',
    type: 'choice',
    options: toOptions(['wide', 'box', 'tall']),
  },
  { name: 'label', label: 'Text of the button', type: 'text' },
]);
