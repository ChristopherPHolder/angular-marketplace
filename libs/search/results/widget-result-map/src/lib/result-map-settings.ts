import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResultMapOptions } from './result-map-options';

/** What the studio asks about “Result map”. */
export const resultMapSettings = widgetSettings(readResultMapOptions, [
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
