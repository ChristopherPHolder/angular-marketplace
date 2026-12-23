import { Answers, FormValues } from '@marketplace/core/forms/util';
import { WebhookDraft } from '@marketplace/entities/webhook/model';

/** What the page knows without asking. */
export interface WebhookStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function webhookDraftFrom(
  values: FormValues,
  from: WebhookStart,
): WebhookDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    address: answers.text('address'),
    topics: answers.list('topics'),
    ownerId: from.personId,
  };
}
