import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBalanceCardOptions } from './balance-card-options';

/** What the studio asks about “Balance card”. */
export const balanceCardSettings = widgetSettings(readBalanceCardOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
