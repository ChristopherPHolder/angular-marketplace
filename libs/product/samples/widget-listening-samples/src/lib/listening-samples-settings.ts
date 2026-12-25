import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readListeningSamplesOptions } from './listening-samples-options';

/** What the studio asks about “Listening samples”. */
export const listeningSamplesSettings = widgetSettings(
  readListeningSamplesOptions,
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
