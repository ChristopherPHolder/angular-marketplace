import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readHelpfulSynonymsOptions } from './helpful-synonyms-options';

/** What the studio asks about “Helpful synonyms”. */
export const helpfulsynonymsSettings = widgetSettings(
  readHelpfulSynonymsOptions,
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
