import type {
  Article,
  ArticleFigure,
  ArticlePost,
  ArticleText,
  ArticleTranslation,
} from './article';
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
import { cleanBlocks } from '@marketplace/core/editor/util';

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
    translations: listOf(readArticleTranslation),
    figures: listOf(readArticleFigure),
    unlisted: flag,
    updatedAt: moment,
    views: number,
  },
  {
    picture: picture,
    editorId: text,
    editorName: text,
    reviewerId: text,
    reviewerName: text,
    stage: oneOf(ARTICLE_STAGE_OPTIONS),
    changes: readArticleText,
    customerName: text,
    posts: listOf(readArticlePost),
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
