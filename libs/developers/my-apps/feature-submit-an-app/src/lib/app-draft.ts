import { Answers, FormValues } from '@marketplace/core/forms/util';
import { AppDraft } from '@marketplace/entities/app/model';

/** What the page knows without asking. */
export interface AppStart {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function appDraftFrom(values: FormValues, from: AppStart): AppDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    summary: answers.text('summary'),
    description: answers.text('description'),
    category: answers.choice('category', 'shipping'),
    permissions: answers.list('permissions'),
    pricing: answers.choice('pricing', 'free'),
    price: answers.has('price')
      ? answers.money('price', from.currency)
      : undefined,
    website: answers.has('website') ? answers.text('website') : undefined,
    privacyAddress: answers.has('privacyAddress')
      ? answers.text('privacyAddress')
      : undefined,
    supportEmail: answers.text('supportEmail'),
    places: answers.list('places'),
    pictures: [],
    developerId: from.personId,
  };
}
