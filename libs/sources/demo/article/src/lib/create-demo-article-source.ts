import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Article,
  ARTICLE_KIND,
  ArticleDraft,
  articleProblem,
  articleStamp,
} from '@marketplace/entities/article/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ArticleRecord, makeArticles } from './make-articles';

/** Articles that live in memory. What people change stays until the server stops. */
export function createDemoArticleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Article, ArticleDraft> {
  const demo = connection.market(market);

  const settle = (item: ArticleRecord, now: string): Article => ({
    ...item,
    authorName: demo.nameOf('user', item.authorId),
    editorName: item.editorId ? demo.nameOf('user', item.editorId) : undefined,
    reviewerName: item.reviewerId
      ? demo.nameOf('user', item.reviewerId)
      : undefined,
    publishedAt:
      item.publishedAt ?? (item.status === 'published' ? now : undefined),
    changes:
      item.changes && articleStamp(item.changes) !== articleStamp(item)
        ? item.changes
        : undefined,
  });
  const table = demo.tableOf(ARTICLE_KIND, makeArticles, settle);
  /** Two pages can't have the same address. */
  const taken = ({ id, slug, kind }: Article) =>
    table
      .all()
      .some((one) => one.id !== id && one.slug === slug && one.kind === kind)
      ? 'Another one has this address already'
      : undefined;

  return demoSource<Article, ArticleDraft, ArticleRecord>({
    kind: ARTICLE_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'draft',
      updatedAt: now,
      views: 0,
      ...draft,
      id,
    }),
    settle,
    touch: (item, now) => ({ ...item, updatedAt: now }),

    problem: (after) => articleProblem(after) ?? taken(after),
  });
}
