import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readFavouritesTrendOptions } from './favourites-trend-options';

/** What the studio asks about “Favourites trend”. */
export const favouritestrendSettings = widgetSettings(
  readFavouritesTrendOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'metric',
      label: 'Which number',
      type: 'choice',
      options: toOptions(['favorites', 'questions', 'shares']),
    },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
);
