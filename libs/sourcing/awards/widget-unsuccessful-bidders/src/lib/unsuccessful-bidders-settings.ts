import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnsuccessfulBiddersOptions } from './unsuccessful-bidders-options';

/** What the studio asks about “Unsuccessful bidders”. */
export const unsuccessfulbiddersSettings = widgetSettings(
  readUnsuccessfulBiddersOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 24,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
