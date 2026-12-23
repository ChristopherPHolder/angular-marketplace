import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRebateProgressOptions } from './rebate-progress-options';

/** What the studio asks about “Rebate progress”. */
export const rebateprogressSettings = widgetSettings(
  readRebateProgressOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'target',
      label: 'What it takes',
      type: 'number',
      min: 1,
      max: 2500000,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
