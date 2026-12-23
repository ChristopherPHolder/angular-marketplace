import { Answers, FormValues } from '@marketplace/core/forms/util';
import { NotificationDraft } from '@marketplace/entities/notification/model';

/** What the page knows without asking. */
export interface NotificationStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function notificationDraftFrom(
  values: FormValues,
  from: NotificationStart,
): NotificationDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    text: answers.text('text'),
    tone: answers.choice('tone', 'neutral'),
    channel: answers.choice('channel', 'inbox'),
    topic: 'other',
    recipientId: from.personId,
  };
}
