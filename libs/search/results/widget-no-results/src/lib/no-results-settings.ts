import { widgetSettings } from '@marketplace/core/widgets/util';
import { readNoResultsOptions } from './no-results-options';

/** What the studio asks about “No results”. */
export const noResultsSettings = widgetSettings(readNoResultsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'What it says', type: 'text' },
]);
