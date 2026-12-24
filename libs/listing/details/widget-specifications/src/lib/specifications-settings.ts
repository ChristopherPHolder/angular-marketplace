import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readSpecificationsOptions } from './specifications-options';

/** What the studio asks about “Specifications”. */
export const specificationsSettings = widgetSettings(
  readSpecificationsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'attributes',
      label: 'Only these answers',
      help: 'Names from the catalog, one per line. All of them without it.',
      type: 'long-text',
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
