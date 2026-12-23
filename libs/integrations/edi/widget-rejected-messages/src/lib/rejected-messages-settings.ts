import { widgetSettings } from '@marketplace/core/widgets/util';
import { readRejectedMessagesOptions } from './rejected-messages-options';

/** What the studio asks about “Rejected messages”. */
export const rejectedmessagesSettings = widgetSettings(
  readRejectedMessagesOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Rows',
      type: 'rows',
      columns: [
        { name: 'message', label: 'Message', type: 'text', required: true },
        { name: 'partner', label: 'Partner', type: 'text', required: true },
        { name: 'reason', label: 'Reason', type: 'text', required: true },
      ],
    },
  ],
);
