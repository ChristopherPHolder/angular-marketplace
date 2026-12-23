import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMarkedDrawingOptions } from './marked-drawing-options';

/** What the studio asks about “Marked drawing”. */
export const markeddrawingSettings = widgetSettings(readMarkedDrawingOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
