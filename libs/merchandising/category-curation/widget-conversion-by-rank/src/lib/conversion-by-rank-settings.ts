import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readConversionByRankOptions } from './conversion-by-rank-options';

/** What the studio asks about “Conversion by rank”. */
export const conversionbyrankSettings = widgetSettings(
  readConversionByRankOptions,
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
