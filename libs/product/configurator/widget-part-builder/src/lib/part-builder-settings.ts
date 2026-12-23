import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPartBuilderOptions } from './part-builder-options';

/** What the studio asks about “Part builder”. */
export const partbuilderSettings = widgetSettings(readPartBuilderOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'parts',
    label: 'What there is to choose',
    type: 'rows',
    columns: [
      { name: 'group', label: 'Group', type: 'text', required: true },
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'price', label: 'Price', type: 'number', required: true },
    ],
  },
]);
