import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPlanUsageOptions } from './plan-usage-options';

/** What the studio asks about “Plan usage”. */
export const planUsageSettings = widgetSettings(readPlanUsageOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
]);
