import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readLaneCostOptions } from './lane-cost-options';

/** What the studio asks about “Lane cost”. */
export const lanecostSettings = widgetSettings(readLaneCostOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'count',
    label: 'How many groups at most',
    type: 'number',
    min: 1,
    max: 20,
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
