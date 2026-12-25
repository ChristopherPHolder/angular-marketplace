import { describeKind } from '@marketplace/core/kinds/util';
import { cleanBlocks, wordsOfBlocks } from '@marketplace/core/editor/util';
import type { MessageTemplate } from './message-template';
import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MESSAGE_TEMPLATE_STATUSES,
} from './message-template-options';

/** Everything the shared views, pages, stores and sources know about messages. */
export const MESSAGE_TEMPLATE_KIND = describeKind<MessageTemplate>({
  name: 'message-template',
  plural: 'message-templates',
  label: 'Message',
  labelMany: 'Messages',
  icon: 'mail',
  title: 'name',
  sort: 'name',
  search: ['name', 'subject', 'topic', 'blocks'],
  statuses: MESSAGE_TEMPLATE_STATUSES,
  look: {
    subtitle: 'subject',
    facts: ['purpose', 'channel', 'sent'],
    text: 'preview',
    moment: 'updatedAt',
    highlighted: ['sent', 'opened', 'clicked'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'purpose',
      label: 'What it is for',
      kind: 'choice',
      options: MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
    },
    {
      name: 'channel',
      label: 'Sent by',
      kind: 'choice',
      options: MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
    },
    { name: 'topic', label: 'Sent when', kind: 'text' },
    { name: 'subject', label: 'Subject', kind: 'text' },
    { name: 'preview', label: 'Preview line', kind: 'text', optional: true },
    {
      name: 'blocks',
      label: 'Content',
      kind: 'format',
      read: (value: unknown) =>
        Array.isArray(value) ? cleanBlocks(value) : undefined,
      words: wordsOfBlocks,
    },
    {
      name: 'look',
      label: 'Look',
      kind: 'object',
      start: {
        width: 0,
        background: '',
        paper: '',
        accent: '',
        rounded: false,
      },
      fields: [
        { name: 'width', label: 'Width', kind: 'number', unit: 'pixel' },
        { name: 'background', label: 'Background', kind: 'text' },
        { name: 'paper', label: 'Paper', kind: 'text' },
        { name: 'accent', label: 'Buttons and links', kind: 'text' },
        { name: 'rounded', label: 'Round corners', kind: 'flag' },
      ],
    },
    { name: 'senderName', label: 'Sender', kind: 'text' },
    { name: 'replyTo', label: 'Answers go to', kind: 'text', optional: true },
    { name: 'language', label: 'Language', kind: 'text' },
    {
      name: 'ownerId',
      label: 'Looked after by',
      kind: 'reference',
      to: 'user',
      nameField: 'ownerName',
      isOwner: true,
    },
    { name: 'sent', label: 'Sent', kind: 'number', system: true },
    { name: 'opened', label: 'Opened', kind: 'percentage', system: true },
    { name: 'clicked', label: 'Clicked', kind: 'percentage', system: true },
    { name: 'updatedAt', label: 'Changed', kind: 'date', system: true },
  ],
});
