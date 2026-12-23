import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFollowersGainedOptions } from './followers-gained-options';

/** What the studio asks about “Followers gained”. */
export const followersgainedSettings = widgetSettings(
  readFollowersGainedOptions,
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
