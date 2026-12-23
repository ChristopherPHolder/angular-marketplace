import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ConversationDraft } from '@marketplace/entities/conversation/model';

/** What the page knows without asking. */
export interface ConversationStart {
  readonly listingId: string;
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function conversationDraftFrom(
  values: FormValues,
  from: ConversationStart,
): ConversationDraft {
  const answers = new Answers(values);
  return {
    subject: answers.text('subject'),
    kind: answers.choice('kind', 'private'),
    startedById: from.personId,
    withId: from.personId,
    messages: [],
  };
}
