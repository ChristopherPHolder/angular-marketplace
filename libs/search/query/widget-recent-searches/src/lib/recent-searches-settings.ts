import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRecentSearchesOptions } from './recent-searches-options';

/** What the studio asks about “Recent searches”. */
export const recentsearchesSettings = widgetSettings(
  readRecentSearchesOptions,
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
