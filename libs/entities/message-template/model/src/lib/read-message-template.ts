import type { MessageLook, MessageTemplate } from './message-template';
import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MESSAGE_TEMPLATE_STATUSES,
} from './message-template-options';
import { flag, moment, number, object, oneOf, text } from './readers';
import { cleanBlocks } from '@marketplace/core/editor/util';

const readMessageLook = object<MessageLook>(
  {
    width: number,
    background: text,
    paper: text,
    accent: text,
    rounded: flag,
  },
  {},
);

const read = object<MessageTemplate>(
  {
    id: text,
    status: oneOf(MESSAGE_TEMPLATE_STATUSES),
    name: text,
    purpose: oneOf(MESSAGE_TEMPLATE_PURPOSE_OPTIONS),
    channel: oneOf(MESSAGE_TEMPLATE_CHANNEL_OPTIONS),
    topic: text,
    subject: text,
    blocks: (value) => (Array.isArray(value) ? cleanBlocks(value) : undefined),
    look: readMessageLook,
    senderName: text,
    language: text,
    ownerId: text,
    ownerName: text,
    sent: number,
    opened: number,
    clicked: number,
    updatedAt: moment,
  },
  {
    preview: text,
    replyTo: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readMessageTemplate(
  value: unknown,
): MessageTemplate | undefined {
  return read(value);
}
