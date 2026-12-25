import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSortMenuOptions } from './sort-menu-options';

/** What the studio asks about “Sort menu”. */
export const sortMenuSettings = widgetSettings(readSortMenuOptions, [
  { name: 'label', label: 'Name of it', type: 'text' },
]);
