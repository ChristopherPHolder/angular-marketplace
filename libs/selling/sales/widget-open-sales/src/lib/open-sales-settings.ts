import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOpenSalesOptions } from './open-sales-options';

/** What the studio asks about “Open sales”. */
export const openSalesSettings = widgetSettings(readOpenSalesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'most', label: 'How many at most', type: 'number', min: 1, max: 12 },
]);
