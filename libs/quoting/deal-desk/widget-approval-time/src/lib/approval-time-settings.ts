import { widgetSettings } from '@marketplace/core/widgets/util';
import { readApprovalTimeOptions } from './approval-time-options';

/** What the studio asks about “Approval time”. */
export const approvaltimeSettings = widgetSettings(readApprovalTimeOptions, [
  { name: 'title', label: 'Heading', type: 'text' },
  {
    name: 'steps',
    label: 'Steps',
    type: 'rows',
    columns: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Text', type: 'text', required: true },
    ],
  },
]);
