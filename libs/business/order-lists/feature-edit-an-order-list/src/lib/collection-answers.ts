import { Answers, FormValues } from '@marketplace/core/forms/util';
import {
  Collection,
  CollectionDraft,
} from '@marketplace/entities/collection/model';

/** What a form about collection starts with. */
export function collectionAnswers(collection: Collection): FormValues {
  return {
    name: collection.name,
    description: collection.description,
    curator: collection.curator,
    kind: collection.kind,
    featured: collection.featured,
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function collectionChangesFrom(
  values: FormValues,
): Partial<CollectionDraft> {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    description: answers.has('description')
      ? answers.text('description')
      : undefined,
    curator: answers.text('curator'),
    kind: answers.choice('kind', 'editorial'),
    featured: answers.isYes('featured'),
  };
}
