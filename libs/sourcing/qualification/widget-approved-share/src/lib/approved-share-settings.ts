import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readApprovedShareOptions } from './approved-share-options';

/** What the studio asks about “Approved share”. */
export const approvedshareSettings = widgetSettings(readApprovedShareOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'whenEmpty',
    label: 'When there is nothing to show',
    type: 'choice',
    options: toOptions(['hide', 'say']),
  },
]);
