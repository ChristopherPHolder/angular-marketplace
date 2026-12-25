import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMarginAtRiskOptions } from './margin-at-risk-options';

/** What the studio asks about “Margin at risk”. */
export const marginAtRiskSettings = widgetSettings(readMarginAtRiskOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'price',
    label: 'Selling price at first',
    type: 'number',
    min: 1,
    max: 100000,
  },
  { name: 'cost', label: 'Cost at first', type: 'number', min: 0, max: 100000 },
]);
