import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readWrongSizeReturnsOptions } from './wrong-size-returns-options';

/** What the studio asks about “Wrong size returns”. */
export const wrongsizereturnsSettings = widgetSettings(
  readWrongSizeReturnsOptions,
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
