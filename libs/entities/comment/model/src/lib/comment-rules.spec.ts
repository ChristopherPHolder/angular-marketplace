import type { Comment } from './comment';
import {
  COMMENT_LENGTH,
  canCommentBecome,
  commentProblem,
  isCommentOpen,
  nextCommentStatuses,
} from './comment-rules';

const comment: Comment = {
  id: 'demo:1',
  status: 'published',
  text: 'This saved me an afternoon. Thank you!',
  authorId: 'demo:1',
  authorName: 'Somebody',
  guideId: 'demo:1',
  guideName: 'Somebody',
  writtenAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Comment> = {}): Comment => ({
  ...comment,
  ...changes,
});

describe('the rules of a comment', () => {
  it('goes from published only where it may', () => {
    const one = create({ status: 'published' });

    expect(nextCommentStatuses(one)).toEqual(['hidden']);
    expect(canCommentBecome(one, 'hidden')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isCommentOpen(create({ status: 'published' }))).toBe(false);
    expect(isCommentOpen(create({ status: 'published' }))).toBe(false);
  });

  it('says something, and not a whole book', () => {
    expect(commentProblem({ text: 'Thank you!' })).toBeUndefined();
    expect(commentProblem({ text: '  ' })).toBe('It says nothing yet');
    expect(commentProblem({ text: 'a'.repeat(COMMENT_LENGTH + 1) })).toBe(
      'It is too long for a comment',
    );
  });
});
