import { widgetSettings } from '@marketplace/core/widgets/util';
import { readEscalationContactOptions } from './escalation-contact-options';

/** What the studio asks about “Escalation contact”. */
export const escalationcontactSettings = widgetSettings(
  readEscalationContactOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'topics',
      label: 'Topics',
      type: 'rows',
      columns: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'text', label: 'Text', type: 'text', required: true },
      ],
    },
  ],
);
