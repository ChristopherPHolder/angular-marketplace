import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPointsBalanceOptions } from './points-balance-options';

/** What the studio asks about “Points balance”. */
export const pointsBalanceSettings = widgetSettings(readPointsBalanceOptions, [
  {
    name: 'look',
    label: 'Look',
    type: 'choice',
    options: toOptions(['line', 'card']),
  },
]);
