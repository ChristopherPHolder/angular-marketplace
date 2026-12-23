import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAboutTheShopOptions } from './about-the-shop-options';

/** What the studio asks about “About the shop”. */
export const abouttheshopSettings = widgetSettings(readAboutTheShopOptions, [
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
