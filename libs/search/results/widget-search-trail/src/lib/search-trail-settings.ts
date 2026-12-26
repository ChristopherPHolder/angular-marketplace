import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSearchTrailOptions } from './search-trail-options';

/** What the studio asks about “Search trail”. */
export const searchtrailSettings = widgetSettings(readSearchTrailOptions, [
  { name: 'results', label: 'What the results are called', type: 'text' },
]);
