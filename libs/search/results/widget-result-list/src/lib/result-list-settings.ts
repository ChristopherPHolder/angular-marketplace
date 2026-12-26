import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResultListOptions } from './result-list-options';

/** What the studio asks about “Result list”. */
export const resultListSettings = widgetSettings(readResultListOptions, [
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
