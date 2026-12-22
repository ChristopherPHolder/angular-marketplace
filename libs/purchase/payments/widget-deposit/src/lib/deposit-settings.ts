import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDepositOptions } from './deposit-options';

/** What the studio asks about “Deposit”. */
export const depositSettings = widgetSettings(readDepositOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Why one would', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
