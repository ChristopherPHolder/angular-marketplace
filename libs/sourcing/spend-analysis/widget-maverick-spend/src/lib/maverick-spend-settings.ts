import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMaverickSpendOptions } from './maverick-spend-options';

/** What the studio asks about “Maverick spend”. */
export const maverickspendSettings = widgetSettings(readMaverickSpendOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'target',
    label: 'What it takes',
    type: 'number',
    min: 1,
    max: 1000000,
  },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
