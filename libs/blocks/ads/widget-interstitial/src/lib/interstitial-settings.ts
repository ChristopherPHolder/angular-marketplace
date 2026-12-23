import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readInterstitialOptions } from './interstitial-options';

/** What the studio asks about “Interstitial”. */
export const interstitialSettings = widgetSettings(readInterstitialOptions, [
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
    name: 'seconds',
    label: 'Seconds until it comes',
    type: 'number',
    min: 3,
    max: 120,
  },
  {
    name: 'days',
    label: 'Days until the same one may come again',
    type: 'number',
    min: 1,
    max: 60,
  },
  { name: 'label', label: 'Text of the button', type: 'text' },
]);
