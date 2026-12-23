import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCutOffClockOptions } from './cut-off-clock-options';

/** What the studio asks about “Cut off clock”. */
export const cutoffclockSettings = widgetSettings(readCutOffClockOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'link', label: 'Text of the link', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
