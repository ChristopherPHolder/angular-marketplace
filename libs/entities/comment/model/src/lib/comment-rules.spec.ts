import { COMMENT_LENGTH, commentProblem } from './comment-rules';

describe('the rules of a comment', () => {
  it('says something, and not a whole book', () => {
    expect(commentProblem({ text: 'Thank you!' })).toBeUndefined();
    expect(commentProblem({ text: '  ' })).toBe('It says nothing yet');
    expect(commentProblem({ text: 'a'.repeat(COMMENT_LENGTH + 1) })).toBe(
      'It is too long for a comment',
    );
  });
});
