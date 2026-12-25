import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readViewFromTheSeatOptions } from './view-from-the-seat-options';

/** What the studio asks about “View from the seat”. */
export const viewFromTheSeatSettings = widgetSettings(
  readViewFromTheSeatOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
