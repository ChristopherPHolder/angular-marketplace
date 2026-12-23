import { Answers, FormValues } from '@marketplace/core/forms/util';
import {
  MessageTemplate,
  MessageTemplateDraft,
} from '@marketplace/entities/message-template/model';

/** What a form about message starts with. */
export function messageTemplateAnswers(
  messageTemplate: MessageTemplate,
): FormValues {
  return {
    name: messageTemplate.name,
    purpose: messageTemplate.purpose,
    channel: messageTemplate.channel,
    topic: messageTemplate.topic,
    subject: messageTemplate.subject,
    preview: messageTemplate.preview,
    senderName: messageTemplate.senderName,
    replyTo: messageTemplate.replyTo,
    language: messageTemplate.language,
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function messageTemplateChangesFrom(
  values: FormValues,
): Partial<MessageTemplateDraft> {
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
  };
}
