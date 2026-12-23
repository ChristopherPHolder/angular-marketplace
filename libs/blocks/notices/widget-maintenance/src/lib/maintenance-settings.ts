import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMaintenanceOptions } from './maintenance-options';

/** What the studio asks about “Maintenance”. */
export const maintenanceSettings = widgetSettings(readMaintenanceOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'text', label: 'Text below it', type: 'text' },
  { name: 'label', label: 'Text of the button', type: 'text' },
  { name: 'link', label: 'Where the button leads', type: 'text' },
  {
    name: 'until',
    label: 'When it opens again, such as 2027-03-01T09:00:00Z',
    type: 'text',
  },
]);
