import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRisingReasonOptions } from './rising-reason-options';

/** What the studio asks about “Rising reason”. */
export const risingreasonSettings = widgetSettings(readRisingReasonOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
