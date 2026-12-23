import {
  ArticleLoader,
  ArticleRepository,
} from '@marketplace/entities/article/data-access';
import {
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
  ARTICLE_STATUSES,
  Article,
  articleTitle,
} from '@marketplace/entities/article/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load articles, and what is worth knowing about each. */
export const articleData = recordData<Article>({
  loader: ArticleLoader,
  repository: ArticleRepository,
  label: 'Article',
  failed: 'We couldn’t load the articles',
  titleOf: articleTitle,
  sort: '-updatedAt',
  statuses: ARTICLE_STATUSES,
  choices: {
    status: ARTICLE_STATUSES,
    kind: ARTICLE_KIND_OPTIONS,
    stage: ARTICLE_STAGE_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'updatedAt', label: 'Changed', kind: 'date' },
  ],
});
