import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ApprovalRuleDraft } from '@marketplace/entities/approval-rule/model';

/** What the page knows without asking. */
export interface ApprovalRuleStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function approvalRuleDraftFrom(
  values: FormValues,
  from: ApprovalRuleStart,
): ApprovalRuleDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    subject: answers.choice('subject', 'order'),
    threshold: answers.money('threshold', from.currency),
    steps: answers.number('steps'),
    approverId: from.personId,
  };
}
