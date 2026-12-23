import { Answers, FormValues } from '@marketplace/core/forms/util';
import { CollectionDraft } from '@marketplace/entities/collection/model';

/** What the page knows without asking. */
export interface CollectionStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function collectionDraftFrom(
  values: FormValues,
  from: CollectionStart,
): CollectionDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    description: answers.has('description')
      ? answers.text('description')
      : undefined,
    curator: answers.text('curator'),
    kind: answers.choice('kind', 'editorial'),
    featured: answers.isYes('featured'),
    listingIds: [],
  };
}
