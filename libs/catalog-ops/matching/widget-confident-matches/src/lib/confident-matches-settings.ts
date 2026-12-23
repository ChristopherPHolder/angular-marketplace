import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readConfidentMatchesOptions } from './confident-matches-options';

/** What the studio asks about “Confident matches”. */
export const confidentmatchesSettings = widgetSettings(
  readConfidentMatchesOptions,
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
