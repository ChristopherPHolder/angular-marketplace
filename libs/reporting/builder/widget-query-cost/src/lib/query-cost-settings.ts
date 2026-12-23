import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQueryCostOptions } from './query-cost-options';

/** What the studio asks about “Query cost”. */
export const querycostSettings = widgetSettings(readQueryCostOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'parts',
    label: 'What counts',
    type: 'rows',
    columns: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'share', label: 'Share', type: 'number', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
