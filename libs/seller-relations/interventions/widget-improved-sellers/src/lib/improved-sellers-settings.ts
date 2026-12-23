import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readImprovedSellersOptions } from './improved-sellers-options';

/** What the studio asks about “Improved sellers”. */
export const improvedsellersSettings = widgetSettings(
  readImprovedSellersOptions,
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
