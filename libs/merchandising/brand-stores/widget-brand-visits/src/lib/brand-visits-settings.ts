import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBrandVisitsOptions } from './brand-visits-options';

/** What the studio asks about “Brand visits”. */
export const brandvisitsSettings = widgetSettings(readBrandVisitsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
