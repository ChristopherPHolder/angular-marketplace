import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnderperformersOptions } from './underperformers-options';

/** What the studio asks about “Underperformers”. */
export const underperformersSettings = widgetSettings(
  readUnderperformersOptions,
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
