import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readPriceSuggestionOptions } from './price-suggestion-options';

/** What the studio asks about “Price suggestion”. */
export const pricesuggestionSettings = widgetSettings(
  readPriceSuggestionOptions,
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
