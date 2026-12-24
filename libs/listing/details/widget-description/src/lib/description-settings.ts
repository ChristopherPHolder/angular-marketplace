import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDescriptionOptions } from './description-options';

/** What the studio asks about “Description”. */
export const descriptionSettings = widgetSettings(readDescriptionOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'lines',
    label: 'Lines to show before “Read on”, or 0 for all of them',
    type: 'number',
    min: 0,
    max: 20,
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
