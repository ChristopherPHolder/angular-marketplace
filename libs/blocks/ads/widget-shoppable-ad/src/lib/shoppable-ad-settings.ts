import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShoppableAdOptions } from './shoppable-ad-options';

/** What the studio asks about “Shoppable ad”. */
export const shoppableAdSettings = widgetSettings(readShoppableAdOptions, [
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
]);
