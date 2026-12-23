import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRejectedShareOptions } from './rejected-share-options';

/** What the studio asks about “Rejected share”. */
export const rejectedshareSettings = widgetSettings(readRejectedShareOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
