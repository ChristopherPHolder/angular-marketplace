import type { ContentBlock } from '@marketplace/core/editor/util';
import type {
  MessageTemplateChannel,
  MessageTemplatePurpose,
  MessageTemplateStatus,
} from './message-template-options';

export interface MessageLook {
  /** In pixels. */
  readonly width: number;
  readonly background: string;
  readonly paper: string;
  readonly accent: string;
  readonly rounded: boolean;
}

/** One message, whichever source it comes from. */
export interface MessageTemplate {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: MessageTemplateStatus;
  readonly name: string;
  readonly purpose: MessageTemplatePurpose;
  readonly channel: MessageTemplateChannel;
  readonly topic: string;
  readonly subject: string;
  readonly preview?: string;
  readonly blocks: readonly ContentBlock[];
  readonly look: MessageLook;
  readonly senderName: string;
  readonly replyTo?: string;
  readonly language: string;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly sent: number;
  /** From 0 to 100. */
  readonly opened: number;
  /** From 0 to 100. */
  readonly clicked: number;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type MessageTemplateDraft = Omit<
  MessageTemplate,
  'id' | 'ownerName' | 'sent' | 'opened' | 'clicked' | 'updatedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: MessageTemplateStatus;
};
