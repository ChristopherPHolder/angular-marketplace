import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSeatsInUseOptions } from './seats-in-use-options';

/** What the studio asks about “Seats in use”. */
export const seatsinuseSettings = widgetSettings(readSeatsInUseOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'target', label: 'What it takes', type: 'number', min: 1, max: 1000 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
