import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readShelfSpaceOptions } from './shelf-space-options';

/** What the studio asks about “Shelf space”. */
export const shelfspaceSettings = widgetSettings(readShelfSpaceOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
