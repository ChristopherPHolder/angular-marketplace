import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCategoryGapsOptions } from './category-gaps-options';

/** What the studio asks about “Category gaps”. */
export const categorygapsSettings = widgetSettings(readCategoryGapsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Points',
    type: 'rows',
    columns: [
      { name: 'label', label: 'Label', type: 'text', required: true },
      { name: 'value', label: 'Value', type: 'number', required: true },
    ],
  },
]);
