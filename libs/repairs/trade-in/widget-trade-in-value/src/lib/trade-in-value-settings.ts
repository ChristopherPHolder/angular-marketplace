import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTradeInValueOptions } from './trade-in-value-options';

/** What the studio asks about “Trade in value”. */
export const tradeInValueSettings = widgetSettings(readTradeInValueOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'price',
    label: 'What it cost new at first',
    type: 'number',
    min: 20,
    max: 5000,
  },
  {
    name: 'years',
    label: 'Years you have had it at first',
    type: 'number',
    min: 0,
    max: 15,
  },
  {
    name: 'condition',
    label: 'How good it looks at first',
    type: 'number',
    min: 20,
    max: 100,
  },
]);
