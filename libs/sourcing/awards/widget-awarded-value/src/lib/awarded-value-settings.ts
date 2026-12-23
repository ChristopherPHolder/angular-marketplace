import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAwardedValueOptions } from './awarded-value-options';

/** What the studio asks about “Awarded value”. */
export const awardedvalueSettings = widgetSettings(readAwardedValueOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
