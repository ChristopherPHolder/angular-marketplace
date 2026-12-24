import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSortMenuOptions } from './sort-menu-options';

/** What the studio asks about “Sort menu”. */
export const sortmenuSettings = widgetSettings(readSortMenuOptions, [
  { name: 'label', label: 'Name of it', type: 'text' },
  { name: 'oldest', label: 'Offer “Oldest first”', type: 'yes-no' },
  {
    name: 'looks',
    label: 'Let people choose a grid or a list',
    type: 'yes-no',
  },
  {
    name: 'count',
    label: 'Say how many there are',
    type: 'choice',
    options: toOptions(['none', 'text', 'heading']),
  },
]);
