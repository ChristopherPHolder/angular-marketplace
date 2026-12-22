import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDistanceOptions } from './distance-options';

/** What the studio asks about “Distance”. */
export const distanceSettings = widgetSettings(readDistanceOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
  { name: 'question', label: 'What it asks', type: 'text' },
  {
    name: 'examples',
    label: 'Examples to try',
    type: 'rows',
    columns: [{ name: 'text', label: 'Text', type: 'text', required: true }],
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
