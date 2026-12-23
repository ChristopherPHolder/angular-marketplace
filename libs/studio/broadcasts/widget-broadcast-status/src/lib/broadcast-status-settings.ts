import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBroadcastStatusOptions } from './broadcast-status-options';

/** What the studio asks about “Broadcast status”. */
export const broadcaststatusSettings = widgetSettings(
  readBroadcastStatusOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 24,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
