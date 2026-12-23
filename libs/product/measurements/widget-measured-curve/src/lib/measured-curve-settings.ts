import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMeasuredCurveOptions } from './measured-curve-options';

/** What the studio asks about “Measured curve”. */
export const measuredcurveSettings = widgetSettings(readMeasuredCurveOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
