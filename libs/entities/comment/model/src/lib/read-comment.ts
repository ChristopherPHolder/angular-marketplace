import type { Comment } from './comment';
import { COMMENT_STATUSES } from './comment-options';
import { moment, object, oneOf, text } from './readers';

const read = object<Comment>(
  {
    id: text,
    status: oneOf(COMMENT_STATUSES),
    text: text,
    authorId: text,
    authorName: text,
    guideId: text,
    guideName: text,
    writtenAt: moment,
  },
  {},
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readComment(value: unknown): Comment | undefined {
  return read(value);
}
