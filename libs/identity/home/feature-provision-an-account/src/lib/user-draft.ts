import { Answers, FormValues } from '@marketplace/core/forms/util';
import { UserDraft } from '@marketplace/entities/user/model';

/** What the page knows without asking. */
export interface UserStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function userDraftFrom(values: FormValues, from: UserStart): UserDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    email: answers.has('email') ? answers.text('email') : undefined,
    phone: answers.has('phone') ? answers.text('phone') : undefined,
    city: answers.has('city') ? answers.text('city') : undefined,
    role: 'member',
    language: '',
  };
}
