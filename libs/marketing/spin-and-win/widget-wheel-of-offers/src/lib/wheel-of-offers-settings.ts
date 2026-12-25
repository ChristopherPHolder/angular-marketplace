import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWheelOfOffersOptions } from './wheel-of-offers-options';

/** What the studio asks about “Wheel of offers”. */
export const wheelOfOffersSettings = widgetSettings(readWheelOfOffersOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'What to choose from',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
