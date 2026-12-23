import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readOldestBackorderOptions } from './oldest-backorder-options';

/** What the studio asks about “Oldest backorder”. */
export const oldestbackorderSettings = widgetSettings(
  readOldestBackorderOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'link', label: 'Text of the link', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
);
