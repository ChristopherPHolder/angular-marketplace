import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDisplayAdOptions } from './display-ad-options';

/** What the studio asks about “Display ad”. */
export const displayAdSettings = widgetSettings(readDisplayAdOptions, [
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
  {
    name: 'booked',
    label: 'Ads for somebody who sells nothing here',
    type: 'rows',
    columns: [
      { name: 'advertiser', label: 'Advertiser', type: 'text', required: true },
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text' },
      { name: 'picture', label: 'Picture', type: 'text' },
      { name: 'address', label: 'Address', type: 'text', required: true },
    ],
  },
  {
    name: 'offerTitle',
    label: 'While nobody advertises: the heading',
    type: 'text',
  },
  { name: 'offerText', label: 'The text below it', type: 'text' },
  { name: 'offerLabel', label: 'The button', type: 'text' },
  { name: 'offerLink', label: 'Where the button leads', type: 'text' },
  { name: 'offerPicture', label: 'The picture', type: 'text' },
]);
