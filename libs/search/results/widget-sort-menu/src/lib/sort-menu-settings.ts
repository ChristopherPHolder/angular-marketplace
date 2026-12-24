import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSortMenuOptions } from './sort-menu-options';

/** What the studio asks about “Sort menu”. */
export const sortmenuSettings = widgetSettings(readSortMenuOptions, [
  { name: 'label', label: 'Name of it', type: 'text' },
  { name: 'oldest', label: 'Offer “Oldest first”', type: 'yes-no' },
]);
