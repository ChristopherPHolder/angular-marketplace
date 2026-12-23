import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDeclinedShareOptions } from './declined-share-options';

/** What the studio asks about “Declined share”. */
export const declinedshareSettings = widgetSettings(readDeclinedShareOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
