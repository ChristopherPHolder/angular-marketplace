import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBuyBoxOptions } from './buy-box-options';

/** What the studio asks about “Buy box”. */
export const buyboxSettings = widgetSettings(readBuyBoxOptions, [
  { name: 'button', label: 'Text of the button', type: 'text' },
  { name: 'note', label: 'What it says below', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
