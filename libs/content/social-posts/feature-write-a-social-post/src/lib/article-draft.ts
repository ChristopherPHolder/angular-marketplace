import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ArticleDraft } from '@marketplace/entities/article/model';

/** What the page knows without asking. */
export interface ArticleStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function articleDraftFrom(
  values: FormValues,
  from: ArticleStart,
): ArticleDraft {
  const answers = new Answers(values);
  return {
    kind: answers.choice('kind', 'guide'),
    title: answers.text('title'),
    slug: answers.text('slug'),
    summary: answers.text('summary'),
    topic: answers.text('topic'),
    tags: answers.list('tags'),
    language: answers.text('language'),
    stage: answers.has('stage')
      ? answers.choice('stage', 'writing')
      : undefined,
    customerName: answers.has('customerName')
      ? answers.text('customerName')
      : undefined,
    searchTitle: answers.has('searchTitle')
      ? answers.text('searchTitle')
      : undefined,
    searchDescription: answers.has('searchDescription')
      ? answers.text('searchDescription')
      : undefined,
    keyword: answers.has('keyword') ? answers.text('keyword') : undefined,
    unlisted: answers.isYes('unlisted'),
    publishAt: answers.has('publishAt') ? answers.text('publishAt') : undefined,
    body: [],
    authorId: from.personId,
    translations: [],
    figures: [],
  };
}
