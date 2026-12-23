import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readDeferredBalanceOptions } from './deferred-balance-options';

/** What the studio asks about “Deferred balance”. */
export const deferredbalanceSettings = widgetSettings(
  readDeferredBalanceOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many groups at most',
      type: 'number',
      min: 1,
      max: 20,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
