import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CommentSource } from '@marketplace/entities/comment/contract';
import {
  Comment,
  CommentDraft,
  canCommentBecome,
  commentTitle,
  selectComments,
  commentProblem,
} from '@marketplace/entities/comment/model';

import { CommentRecord, makeComments } from './make-comments';

/** Comments that live in memory. What people change stays until the server stops. */
export function createDemoCommentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CommentSource {
  const demo = connection.market(market);

  const settle = (item: CommentRecord): Comment => ({
    ...item,
    authorName: demo.nameOf('user', item.authorId),
    guideName: demo.nameOf('guide', item.guideId),
  });
  const table = demo.table<Comment>('comment', commentTitle, (start, chance) =>
    makeComments(start, chance).map(settle),
  );

  return demoSource<Comment, CommentDraft, CommentRecord>({
    label: 'comment',
    table,
    select: selectComments,
    begin: (draft, id) => ({
      status: 'published',
      writtenAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canCommentBecome,
    problem: (after) => commentProblem(after),
  });
}
