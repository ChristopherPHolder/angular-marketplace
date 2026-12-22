import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSaveThisSearchOptions } from './save-this-search-options';

/** What the studio asks about “Save this search”. */
export const savethissearchSettings = widgetSettings(
  readSaveThisSearchOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Why one would', type: 'text' },
  ],
);
