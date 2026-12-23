import {
  MessageTemplateLoader,
  MessageTemplateRepository,
} from '@marketplace/entities/message-template/data-access';
import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MESSAGE_TEMPLATE_STATUSES,
  MessageTemplate,
  messageTemplateTitle,
} from '@marketplace/entities/message-template/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load messages, and what is worth knowing about each. */
export const messageTemplateData = recordData<MessageTemplate>({
  loader: MessageTemplateLoader,
  repository: MessageTemplateRepository,
  label: 'Message',
  failed: 'We couldn’t load the messages',
  titleOf: messageTemplateTitle,
  sort: 'name',
  statuses: MESSAGE_TEMPLATE_STATUSES,
  choices: {
    status: MESSAGE_TEMPLATE_STATUSES,
    purpose: MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
    channel: MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'purpose', label: 'What it is for', kind: 'choice' },
    { name: 'updatedAt', label: 'Changed', kind: 'date' },
  ],
});
