import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShopHeaderOptions } from './shop-header-options';

/** What the studio asks about “Shop header”. */
export const shopHeaderSettings = widgetSettings(readShopHeaderOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'topics',
    label: 'Topics',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
