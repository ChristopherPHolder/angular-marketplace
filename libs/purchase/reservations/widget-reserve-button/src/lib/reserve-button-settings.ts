import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readReserveButtonOptions } from './reserve-button-options';

/** What the studio asks about “Reserve button”. */
export const reservebuttonSettings = widgetSettings(readReserveButtonOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Why one would', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
