import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSearchBarOptions } from './search-bar-options';

/** What the studio asks about “Search bar”. */
export const searchBarSettings = widgetSettings(readSearchBarOptions, [
  { name: 'placeholder', label: 'Text in the field', type: 'text' },
  {
    name: 'keepsFilters',
    label: 'New words keep the filters',
    type: 'yes-no',
  },
]);
