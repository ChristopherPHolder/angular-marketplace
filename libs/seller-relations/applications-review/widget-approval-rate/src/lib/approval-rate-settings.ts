import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readApprovalRateOptions } from './approval-rate-options';

/** What the studio asks about “Approval rate”. */
export const approvalrateSettings = widgetSettings(readApprovalRateOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
