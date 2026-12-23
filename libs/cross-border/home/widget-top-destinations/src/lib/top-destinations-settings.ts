import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readTopDestinationsOptions } from './top-destinations-options';

/** What the studio asks about “Top destinations”. */
export const topdestinationsSettings = widgetSettings(
  readTopDestinationsOptions,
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
