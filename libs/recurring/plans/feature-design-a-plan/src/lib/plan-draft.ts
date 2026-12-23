import { Answers, FormValues } from '@marketplace/core/forms/util';
import { PlanDraft } from '@marketplace/entities/plan/model';

/** What the page knows without asking. */
export interface PlanStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function planDraftFrom(values: FormValues, from: PlanStart): PlanDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    summary: answers.has('summary') ? answers.text('summary') : undefined,
    price: answers.money('price', from.currency),
    period: answers.choice('period', 'month'),
    features: answers.list('features'),
    trialDays: answers.number('trialDays'),
  };
}
