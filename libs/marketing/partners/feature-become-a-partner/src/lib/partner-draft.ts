import { Answers, FormValues } from '@marketplace/core/forms/util';
import { PartnerDraft } from '@marketplace/entities/partner/model';

/** What the page knows without asking. */
export interface PartnerStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function partnerDraftFrom(
  values: FormValues,
  from: PartnerStart,
): PartnerDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    kind: answers.choice('kind', 'affiliate'),
    level: answers.choice('level', 'registered'),
    email: answers.text('email'),
    website: answers.has('website') ? answers.text('website') : undefined,
    city: answers.text('city'),
    country: answers.text('country'),
    about: answers.text('about'),
    commission: answers.number('commission'),
    userId: from.personId,
  };
}
