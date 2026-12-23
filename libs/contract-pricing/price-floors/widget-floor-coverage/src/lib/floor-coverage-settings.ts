import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFloorCoverageOptions } from './floor-coverage-options';

/** What the studio asks about “Floor coverage”. */
export const floorcoverageSettings = widgetSettings(readFloorCoverageOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
