import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDashboardCardOptions } from './dashboard-card-options';

/** What the studio asks about “Dashboard card”. */
export const dashboardCardSettings = widgetSettings(readDashboardCardOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'period',
    label: 'Which days',
    type: 'choice',
    options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
  },
]);
