import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPromiseHitRateOptions } from './promise-hit-rate-options';

/** What the studio asks about “Promise hit rate”. */
export const promisehitrateSettings = widgetSettings(
  readPromiseHitRateOptions,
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
