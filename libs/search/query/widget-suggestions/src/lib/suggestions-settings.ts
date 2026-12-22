import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSuggestionsOptions } from './suggestions-options';

/** What the studio asks about “Suggestions”. */
export const suggestionsSettings = widgetSettings(readSuggestionsOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  { name: 'count', label: 'How many of each', type: 'number', min: 1, max: 20 },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
