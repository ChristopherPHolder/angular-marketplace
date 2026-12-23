import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCrossSellOptions } from './cross-sell-options';

/** What the studio asks about “Cross sell”. */
export const crosssellSettings = widgetSettings(readCrossSellOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'rows',
    label: 'Rows',
    type: 'rows',
    columns: [
      { name: 'bought', label: 'Bought', type: 'text', required: true },
      { name: 'also', label: 'Also', type: 'text', required: true },
      { name: 'share', label: 'Share', type: 'text', required: true },
    ],
  },
]);
