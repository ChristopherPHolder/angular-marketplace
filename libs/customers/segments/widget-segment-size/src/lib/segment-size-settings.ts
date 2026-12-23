import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSegmentSizeOptions } from './segment-size-options';

/** What the studio asks about “Segment size”. */
export const segmentsizeSettings = widgetSettings(readSegmentSizeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
