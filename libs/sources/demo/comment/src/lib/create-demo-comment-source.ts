import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  COMMENT_KIND,
  Comment,
  CommentDraft,
  commentProblem,
} from '@marketplace/entities/comment/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CommentRecord, makeComments } from './make-comments';

/** Comments that live in memory. What people change stays until the server stops. */
export function createDemoCommentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Comment, CommentDraft> {
  const demo = connection.market(market);

  const settle = (item: CommentRecord): Comment => ({
    ...item,
    authorName: demo.nameOf('user', item.authorId),
    guideName: demo.nameOf('guide', item.guideId),
  });
  const table = demo.tableOf(COMMENT_KIND, makeComments, settle);

  return demoSource<Comment, CommentDraft, CommentRecord>({
    kind: COMMENT_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'published',
      writtenAt: now,
      ...draft,
      id,
    }),
    settle,
    problem: commentProblem,
  });
}
