import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSetBuilderOptions } from './set-builder-options';

/** What the studio asks about “Set builder”. */
export const setbuilderSettings = widgetSettings(readSetBuilderOptions, [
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
