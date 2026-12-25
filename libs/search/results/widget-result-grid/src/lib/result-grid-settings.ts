import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResultGridOptions } from './result-grid-options';

/** What the studio asks about “Result grid”. */
export const resultGridSettings = widgetSettings(readResultGridOptions, [
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
