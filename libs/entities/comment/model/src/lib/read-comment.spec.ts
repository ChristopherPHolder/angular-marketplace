import { readComment } from './read-comment';
import { commentWords, selectComments } from './select-comments';
import type { Comment } from './comment';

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

describe(readComment, () => {
  it('reads what we send, and nothing else', () => {
    expect(readComment({ ...comment, surprise: true })).toEqual(comment);
  });

  it('refuses it without text', () => {
    expect(readComment({ ...comment, text: undefined })).toBeUndefined();
    expect(readComment({ ...comment, status: 'made-up' })).toBeUndefined();
    expect(readComment('a text')).toBeUndefined();
  });
});

describe(selectComments, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...comment, id: `demo:${id}` }));
    const all = [comment, ...others];

    expect(commentWords(comment)).toContain(
      'This saved me an afternoon. Thank you!',
    );
    expect(
      selectComments(all, { text: 'this', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectComments(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectComments(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
