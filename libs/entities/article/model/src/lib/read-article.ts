import type {
  Article,
  ArticleFigure,
  ArticlePost,
  ArticleText,
  ArticleTranslation,
} from './article';
import { cleanBlocks } from '@marketplace/core/editor/util';
import {
  ARTICLE_KIND_OPTIONS,
  ARTICLE_STAGE_OPTIONS,
  ARTICLE_STATUSES,
} from './article-options';
import {
  flag,
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const readArticleText = object<ArticleText>(
  {
    title: text,
    summary: text,
    body: (value) => (Array.isArray(value) ? cleanBlocks(value) : undefined),
  },
  {
    picture: picture,
  },
);

const readArticleTranslation = object<ArticleTranslation>(
  {
    language: text,
    title: text,
    summary: text,
    body: (value) => (Array.isArray(value) ? cleanBlocks(value) : undefined),
    basedOn: text,
    checked: flag,
  },
  {},
);

const readArticleFigure = object<ArticleFigure>(
  {
    value: text,
    label: text,
  },
  {},
);

const readArticlePost = object<ArticlePost>(
  {
    channel: text,
    text: text,
  },
  {},
);

const read = object<Article>(
  {
    id: text,
    status: oneOf(ARTICLE_STATUSES),
    kind: oneOf(ARTICLE_KIND_OPTIONS),
    title: text,
    slug: text,
    summary: text,
    body: (value) => (Array.isArray(value) ? cleanBlocks(value) : undefined),
    topic: text,
    tags: listOf(text),
    language: text,
    authorId: text,
    authorName: text,
    stage: oneOf(ARTICLE_STAGE_OPTIONS),
    translations: listOf(readArticleTranslation),
    figures: listOf(readArticleFigure),
    posts: listOf(readArticlePost),
    unlisted: flag,
    updatedAt: moment,
    views: number,
  },
  {
    picture: picture,
    reviewerId: text,
    reviewerName: text,
    changes: readArticleText,
    customerName: text,
    searchTitle: text,
    searchDescription: text,
    keyword: text,
    publishAt: moment,
    publishedAt: moment,
    guideId: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readArticle(value: unknown): Article | undefined {
  return read(value);
}
