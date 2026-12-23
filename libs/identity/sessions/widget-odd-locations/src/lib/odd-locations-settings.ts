import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOddLocationsOptions } from './odd-locations-options';

/** What the studio asks about “Odd locations”. */
export const oddlocationsSettings = widgetSettings(readOddLocationsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'who', label: 'Who', type: 'text', required: true },
      { name: 'place', label: 'Place', type: 'text', required: true },
      { name: 'when', label: 'When', type: 'text', required: true },
    ],
  },
]);
