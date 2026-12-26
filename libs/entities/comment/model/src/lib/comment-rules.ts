import type { Comment } from './comment';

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
