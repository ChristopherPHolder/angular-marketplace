import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readVideoReelOptions } from './video-reel-options';

/** What the studio asks about “Video reel”. */
export const videoReelSettings = widgetSettings(readVideoReelOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many', type: 'number', min: 2, max: 16 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
