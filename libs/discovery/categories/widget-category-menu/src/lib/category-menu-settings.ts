import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCategoryMenuOptions } from './category-menu-options';

/** What the studio asks about “Category menu”. */
export const categorymenuSettings = widgetSettings(readCategoryMenuOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
