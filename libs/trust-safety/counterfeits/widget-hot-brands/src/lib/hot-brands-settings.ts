import { widgetSettings } from '@marketplace/core/widgets/util';
import { readHotBrandsOptions } from './hot-brands-options';

/** What the studio asks about “Hot brands”. */
export const hotbrandsSettings = widgetSettings(readHotBrandsOptions, [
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
