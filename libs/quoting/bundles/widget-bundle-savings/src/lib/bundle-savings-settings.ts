import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBundleSavingsOptions } from './bundle-savings-options';

/** What the studio asks about “Bundle savings”. */
export const bundleSavingsSettings = widgetSettings(readBundleSavingsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'single',
    label: 'Price if bought one by one at first',
    type: 'number',
    min: 1,
    max: 100000,
  },
  {
    name: 'bundle',
    label: 'Bundle price at first',
    type: 'number',
    min: 1,
    max: 100000,
  },
]);
