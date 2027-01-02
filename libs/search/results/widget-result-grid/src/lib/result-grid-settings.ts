import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readResultGridOptions } from './result-grid-options';

/** What the studio asks about “Result grid”. */
export const resultGridSettings = widgetSettings(readResultGridOptions, [
  {
    name: 'card',
    label: 'What a card says',
    type: 'choice',
    options: toOptions(['small', 'with-facts', 'with-chips', 'photo-first']),
  },
  {
    name: 'count',
    label: 'Where it says how many there are',
    type: 'choice',
    options: toOptions(['above', 'below']),
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
