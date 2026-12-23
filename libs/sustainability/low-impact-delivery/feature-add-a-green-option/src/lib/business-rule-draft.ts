import { Answers, FormValues } from '@marketplace/core/forms/util';
import { BusinessRuleDraft } from '@marketplace/entities/business-rule/model';

/** What the page knows without asking. */
export interface BusinessRuleStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function businessRuleDraftFrom(
  values: FormValues,
  from: BusinessRuleStart,
): BusinessRuleDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    area: answers.choice('area', 'pricing'),
    condition: answers.text('condition'),
    outcome: answers.text('outcome'),
    priority: answers.number('priority'),
    validFrom: answers.has('validFrom') ? answers.text('validFrom') : undefined,
    ownerId: from.personId,
  };
}
