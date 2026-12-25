import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSalesTodayOptions } from './sales-today-options';

/** What the studio asks about “Sales today”. */
export const salesTodaySettings = widgetSettings(readSalesTodayOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
