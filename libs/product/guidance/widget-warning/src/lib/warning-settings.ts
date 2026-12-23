import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWarningOptions } from './warning-options';

/** What the studio asks about “Warning”. */
export const warningSettings = widgetSettings(readWarningOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
