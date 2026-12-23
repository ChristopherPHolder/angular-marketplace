import { Answers, FormValues } from '@marketplace/core/forms/util';
import { CompanyDraft } from '@marketplace/entities/company/model';

/** What the page knows without asking. */
export interface CompanyStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function companyDraftFrom(
  values: FormValues,
  from: CompanyStart,
): CompanyDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    taxNumber: answers.has('taxNumber') ? answers.text('taxNumber') : undefined,
    industry: answers.choice('industry', 'health'),
    city: answers.text('city'),
    note: answers.has('note') ? answers.text('note') : undefined,
    contactId: from.personId,
    memberIds: [],
  };
}
