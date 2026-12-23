import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readAffectedListingsOptions } from './affected-listings-options';

/** What the studio asks about “Affected listings”. */
export const affectedlistingsSettings = widgetSettings(
  readAffectedListingsOptions,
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
