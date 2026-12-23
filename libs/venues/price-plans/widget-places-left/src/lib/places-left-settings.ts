import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPlacesLeftOptions } from './places-left-options';

/** What the studio asks about “Places left”. */
export const placesLeftSettings = widgetSettings(readPlacesLeftOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many', type: 'number', min: 1, max: 10 },
]);
