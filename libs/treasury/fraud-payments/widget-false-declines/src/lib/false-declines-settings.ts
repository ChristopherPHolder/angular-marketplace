import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFalseDeclinesOptions } from './false-declines-options';

/** What the studio asks about “False declines”. */
export const falsedeclinesSettings = widgetSettings(readFalseDeclinesOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many at most', type: 'number', min: 1, max: 24 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
