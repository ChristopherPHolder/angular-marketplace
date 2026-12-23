import { Answers, FormValues } from '@marketplace/core/forms/util';
import { MessageTemplateDraft } from '@marketplace/entities/message-template/model';

/** What the page knows without asking. */
export interface MessageTemplateStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function messageTemplateDraftFrom(
  values: FormValues,
  from: MessageTemplateStart,
): MessageTemplateDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    purpose: answers.choice('purpose', 'order'),
    channel: answers.choice('channel', 'email'),
    topic: answers.text('topic'),
    subject: answers.text('subject'),
    preview: answers.has('preview') ? answers.text('preview') : undefined,
    senderName: answers.text('senderName'),
    replyTo: answers.has('replyTo') ? answers.text('replyTo') : undefined,
    language: answers.text('language'),
    blocks: [],
    look: { width: 0, background: '', paper: '', accent: '', rounded: false },
    ownerId: from.personId,
  };
}
