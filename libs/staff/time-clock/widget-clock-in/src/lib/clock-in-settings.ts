import { widgetSettings } from '@marketplace/core/widgets/util';
import { readClockInOptions } from './clock-in-options';

/** What the studio asks about “Clock in”. */
export const clockinSettings = widgetSettings(readClockInOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Why one would', type: 'text' },
]);
