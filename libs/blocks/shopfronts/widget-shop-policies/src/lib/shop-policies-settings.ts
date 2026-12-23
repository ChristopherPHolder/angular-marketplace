import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShopPoliciesOptions } from './shop-policies-options';

/** What the studio asks about “Shop policies”. */
export const shoppoliciesSettings = widgetSettings(readShopPoliciesOptions, [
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
