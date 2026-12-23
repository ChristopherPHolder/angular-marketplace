import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readChangedOutcomesOptions } from './changed-outcomes-options';

/** What the studio asks about “Changed outcomes”. */
export const changedoutcomesSettings = widgetSettings(
  readChangedOutcomesOptions,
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
