import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOverturnedShareOptions } from './overturned-share-options';

/** What the studio asks about “Overturned share”. */
export const overturnedshareSettings = widgetSettings(
  readOverturnedShareOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
