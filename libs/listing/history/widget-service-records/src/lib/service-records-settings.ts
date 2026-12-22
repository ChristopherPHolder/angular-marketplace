import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import { readServiceRecordsOptions } from './service-records-options';

/** What the studio asks about “Service records”. */
export const servicerecordsSettings = widgetSettings(
  readServiceRecordsOptions,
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
