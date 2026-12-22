import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBrandWallOptions } from './brand-wall-options';

/** What the studio asks about “Brand wall”. */
export const brandwallSettings = widgetSettings(readBrandWallOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'brands',
    label: 'Brands',
    type: 'rows',
    columns: [
      { name: 'brand', label: 'Brand', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text' },
      { name: 'picture', label: 'Picture', type: 'text' },
      { name: 'link', label: 'Link', type: 'text' },
    ],
  },
]);
