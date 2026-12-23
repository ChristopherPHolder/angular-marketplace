import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readIncentivisedShareOptions } from './incentivised-share-options';

/** What the studio asks about “Incentivised share”. */
export const incentivisedshareSettings = widgetSettings(
  readIncentivisedShareOptions,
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
