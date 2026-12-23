import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ClaimDraft } from '@marketplace/entities/claim/model';

/** What the page knows without asking. */
export interface ClaimStart {
  readonly orderId: string;
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function claimDraftFrom(
  values: FormValues,
  from: ClaimStart,
): ClaimDraft {
  const answers = new Answers(values);
  return {
    subject: answers.text('subject'),
    description: answers.text('description'),
    reason: answers.choice('reason', 'not-arrived'),
    wish: answers.choice('wish', 'refund'),
    amount: answers.money('amount', from.currency),
    orderId: from.orderId,
    openedById: from.personId,
    evidence: [],
    answerBy: inDays(7),
  };
}

const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString();
