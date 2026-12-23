import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDamagedGoodsOptions } from './damaged-goods-options';

/** What the studio asks about “Damaged goods”. */
export const damagedgoodsSettings = widgetSettings(readDamagedGoodsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'steps',
    label: 'Steps',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
