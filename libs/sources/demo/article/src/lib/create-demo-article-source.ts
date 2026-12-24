import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ArticleSource } from '@marketplace/entities/article/contract';
import {
  Article,
  ArticleDraft,
  canArticleBecome,
  articleTitle,
  selectArticles,
  articleProblem,
  articleStamp,
} from '@marketplace/entities/article/model';

import { ArticleRecord, makeArticles } from './make-articles';

/** Articles that live in memory. What people change stays until the server stops. */
export function createDemoArticleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ArticleSource {
  const demo = connection.market(market);

  const settle = (item: ArticleRecord): Article => ({
    ...item,
    authorName: demo.nameOf('user', item.authorId),
    editorName: item.editorId ? demo.nameOf('user', item.editorId) : undefined,
    reviewerName: item.reviewerId
      ? demo.nameOf('user', item.reviewerId)
      : undefined,
    publishedAt:
      item.publishedAt ??
      (item.status === 'published' ? demo.at(0) : undefined),
    changes:
      item.changes && articleStamp(item.changes) !== articleStamp(item)
        ? item.changes
        : undefined,
  });
  const table = demo.table<Article>('article', articleTitle, (start, chance) =>
    (start.own ? (start.own.pages ?? []) : makeArticles(start, chance)).map(
      settle,
    ),
  );
  /** Two pages can't have the same address. */
  const taken = ({ id, slug, kind }: Article) =>
    table
      .all()
      .some((one) => one.id !== id && one.slug === slug && one.kind === kind)
      ? 'Another one has this address already'
      : undefined;

  return demoSource<Article, ArticleDraft, ArticleRecord>({
    label: 'article',
    table,
    select: selectArticles,
    begin: (draft, id) => ({
      status: 'draft',
      updatedAt: demo.at(0),
      views: 0,
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canArticleBecome,
    problem: (after) => articleProblem(after) ?? taken(after),
  });
}
