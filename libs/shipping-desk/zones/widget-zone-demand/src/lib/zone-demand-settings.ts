import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readZoneDemandOptions } from './zone-demand-options';

/** What the studio asks about “Zone demand”. */
export const zonedemandSettings = widgetSettings(readZoneDemandOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
