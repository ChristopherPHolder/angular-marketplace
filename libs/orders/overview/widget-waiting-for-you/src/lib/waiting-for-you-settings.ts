import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWaitingForYouOptions } from './waiting-for-you-options';

/** What the studio asks about “Waiting for you”. */
export const waitingforyouSettings = widgetSettings(readWaitingForYouOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'most', label: 'How many at most', type: 'number', min: 1, max: 20 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
