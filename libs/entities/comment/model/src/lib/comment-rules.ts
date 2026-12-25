import type { Comment } from './comment';
import type { CommentStatus } from './comment-options';

/** What to call one, in a list or a page title. */
export function commentTitle(comment: Comment): string {
  return comment.authorName;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CommentStatus, readonly CommentStatus[]>> = {
  published: ['hidden'],
  hidden: ['published'],
};

const OPEN: readonly CommentStatus[] = [];

export function nextCommentStatuses({
  status,
}: Pick<Comment, 'status'>): readonly CommentStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCommentBecome(
  { status }: Pick<Comment, 'status'>,
  next: CommentStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCommentOpen({ status }: Pick<Comment, 'status'>): boolean {
  return OPEN.includes(status);
}

/** A longer one is an article of its own. */
export const COMMENT_LENGTH = 2000;

/** Why it can't be kept like this, in words for whoever wrote it. */
export function commentProblem({
  text,
}: Pick<Comment, 'text'>): string | undefined {
  if (!text.trim()) return 'It says nothing yet';
  return text.length > COMMENT_LENGTH
    ? 'It is too long for a comment'
    : undefined;
}
