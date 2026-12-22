import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBagSummaryOptions } from './bag-summary-options';

/** What the studio asks about “Bag summary”. */
export const bagsummarySettings = widgetSettings(readBagSummaryOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'button', label: 'Text of the button', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
