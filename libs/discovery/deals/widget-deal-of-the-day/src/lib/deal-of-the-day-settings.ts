import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDealOfTheDayOptions } from './deal-of-the-day-options';

/** What the studio asks about “Deal of the day”. */
export const dealofthedaySettings = widgetSettings(readDealOfTheDayOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
