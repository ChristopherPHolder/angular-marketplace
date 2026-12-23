import { Answers, FormValues } from '@marketplace/core/forms/util';
import { FormDraft } from '@marketplace/entities/form/model';

/** What the page knows without asking. */
export interface FormStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function formDraftFrom(values: FormValues, from: FormStart): FormDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    kind: answers.choice('kind', 'form'),
    intro: answers.has('intro') ? answers.text('intro') : undefined,
    button: answers.text('button'),
    thanks: answers.text('thanks'),
    language: answers.text('language'),
    needsAccount: answers.isYes('needsAccount'),
    once: answers.isYes('once'),
    most: answers.has('most') ? answers.number('most') : undefined,
    opensAt: answers.has('opensAt') ? answers.text('opensAt') : undefined,
    closesAt: answers.has('closesAt') ? answers.text('closesAt') : undefined,
    questions: [],
  };
}
