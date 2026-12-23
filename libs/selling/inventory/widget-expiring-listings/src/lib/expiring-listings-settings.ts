import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readExpiringListingsOptions } from './expiring-listings-options';

/** What the studio asks about “Expiring listings”. */
export const expiringlistingsSettings = widgetSettings(
  readExpiringListingsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'days',
      label: 'How many days ahead',
      type: 'number',
      min: 1,
      max: 60,
    },
    {
      name: 'extendBy',
      label: 'How many more days a click gives',
      type: 'number',
      min: 1,
      max: 90,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
