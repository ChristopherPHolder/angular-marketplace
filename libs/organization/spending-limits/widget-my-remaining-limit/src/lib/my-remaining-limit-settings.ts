import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readMyRemainingLimitOptions } from './my-remaining-limit-options';

/** What the studio asks about “My remaining limit”. */
export const myremaininglimitSettings = widgetSettings(
  readMyRemainingLimitOptions,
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
