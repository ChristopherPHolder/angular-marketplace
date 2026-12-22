import type { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import type { Article } from './article';
import { wordsOfBlocks } from '@marketplace/core/editor/util';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_ARTICLE_SORT = '-updatedAt';

/** The words one is found by. */
export function articleWords(article: Article): string {
  return [
    article.title,
    article.summary,
    article.topic,
    ...article.tags,
    wordsOfBlocks(article.body),
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectArticles(
  articles: readonly Article[],
  {
    text = '',
    sort = STANDARD_ARTICLE_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Article> {
  const { items, total } = searchWithin(
    articles,
    {
      text,
      sort,
      page,
      filters: askedFilters(filters),
    },
    { text: articleWords, values: (article) => ({ ...article }), pageSize },
  );
  return { items, total, page, pageSize };
}
