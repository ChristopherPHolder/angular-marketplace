import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readBoughtTogetherOptions } from './bought-together-options';

/** What the studio asks about “Bought together”. */
export const boughtTogetherSettings = widgetSettings(
  readBoughtTogetherOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many besides this one',
      type: 'number',
      min: 1,
      max: 5,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
