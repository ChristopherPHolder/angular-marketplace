import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCycleStatusOptions } from './cycle-status-options';

/** What the studio asks about “Cycle status”. */
export const cyclestatusSettings = widgetSettings(readCycleStatusOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
