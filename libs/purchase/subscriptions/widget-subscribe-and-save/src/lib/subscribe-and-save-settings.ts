import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSubscribeAndSaveOptions } from './subscribe-and-save-options';

/** What the studio asks about “Subscribe and save”. */
export const subscribeAndSaveSettings = widgetSettings(
  readSubscribeAndSaveOptions,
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
