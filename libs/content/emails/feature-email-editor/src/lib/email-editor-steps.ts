import { FormStep } from '@marketplace/core/forms/util';
import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
} from '@marketplace/entities/message-template/model';

/** What “Email editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Email editor',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'topic', label: 'Sent when', type: 'text', required: true },
        { name: 'subject', label: 'Subject', type: 'text', required: true },
        { name: 'preview', label: 'Preview line', type: 'text' },
        { name: 'senderName', label: 'Sender', type: 'text', required: true },
        { name: 'replyTo', label: 'Answers go to', type: 'text' },
        { name: 'language', label: 'Language', type: 'text', required: true },
        {
          name: 'purpose',
          label: 'What it is for',
          type: 'choice',
          required: true,
          options: [...MESSAGE_TEMPLATE_PURPOSE_OPTIONS],
        },
        {
          name: 'channel',
          label: 'Sent by',
          type: 'choice',
          required: true,
          options: [...MESSAGE_TEMPLATE_CHANNEL_OPTIONS],
        },
      ],
    },
  },
];
