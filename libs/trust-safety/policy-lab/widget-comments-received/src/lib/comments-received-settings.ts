import { widgetSettings } from '@marketplace/core/widgets/util';
import { readCommentsReceivedOptions } from './comments-received-options';

/** What the studio asks about “Comments received”. */
export const commentsreceivedSettings = widgetSettings(
  readCommentsReceivedOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Points',
      type: 'rows',
      columns: [
        { name: 'label', label: 'Label', type: 'text', required: true },
        { name: 'value', label: 'Value', type: 'number', required: true },
      ],
    },
  ],
);
