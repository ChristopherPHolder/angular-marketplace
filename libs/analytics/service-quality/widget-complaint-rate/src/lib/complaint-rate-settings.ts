import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readComplaintRateOptions } from './complaint-rate-options';

/** What the studio asks about “Complaint rate”. */
export const complaintRateSettings = widgetSettings(readComplaintRateOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
