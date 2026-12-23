import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Article, ArticleDraft } from '@marketplace/entities/article/model';

/** What a form about article starts with. */
export function articleAnswers(article: Article): FormValues {
  return {
    kind: article.kind,
    title: article.title,
    slug: article.slug,
    summary: article.summary,
    topic: article.topic,
    tags: article.tags.join(', '),
    language: article.language,
    stage: article.stage,
    customerName: article.customerName,
    searchTitle: article.searchTitle,
    searchDescription: article.searchDescription,
    keyword: article.keyword,
    unlisted: article.unlisted,
    publishAt: article.publishAt?.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function articleChangesFrom(values: FormValues): Partial<ArticleDraft> {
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
  };
}
