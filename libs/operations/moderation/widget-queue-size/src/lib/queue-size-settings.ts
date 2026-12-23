import { widgetSettings } from '@marketplace/core/widgets/util';
import { readQueueSizeOptions } from './queue-size-options';

/** What the studio asks about “Queue size”. */
export const queueSizeSettings = widgetSettings(readQueueSizeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'tooLong',
    label: 'Waited too long after',
    type: 'number',
    unit: 'hours',
    min: 1,
    max: 720,
  },
]);
