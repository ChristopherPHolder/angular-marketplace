import { widgetSettings } from '@marketplace/core/widgets/util';
import { readGuideFinderOptions } from './guide-finder-options';

/** What the studio asks about “Guide finder”. */
export const guidefinderSettings = widgetSettings(readGuideFinderOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'search', label: 'With a search field', type: 'yes-no' },
]);
