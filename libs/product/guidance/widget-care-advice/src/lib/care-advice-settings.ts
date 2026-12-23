import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCareAdviceOptions } from './care-advice-options';

/** What the studio asks about “Care advice”. */
export const careadviceSettings = widgetSettings(readCareAdviceOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
