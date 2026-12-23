import {
  Article,
  ArticleDraft,
  articleProblem,
} from '@marketplace/entities/article/model';
import { copyArticle, startArticle } from './start-article';

const BY = { kind: 'guide', language: 'de', authorId: 'demo:7' } as const;

/** As it comes back once it is saved. */
const saved = (draft: ArticleDraft): Article => ({
  status: 'draft',
  ...draft,
  id: 'demo:1',
  authorName: 'Ada',
  updatedAt: '2026-03-01T09:00:00Z',
  views: 0,
});

describe(startArticle, () => {
  it('begins with what such an article usually has', () => {
    const story = startArticle(' Größer als gedacht ', {
      ...BY,
      kind: 'story',
    });

    expect(story).toMatchObject({
      title: 'Größer als gedacht',
      slug: 'groesser-als-gedacht',
      status: 'draft',
      stage: 'writing',
    });
    expect(story.body.map(({ kind }) => kind)).toContain('quote');
    expect(new Set(story.body.map(({ id }) => id)).size).toBe(
      story.body.length,
    );
  });

  it('has an address whatever its title is made of', () => {
    const draft = startArticle('!?', { ...BY, kind: 'news' });

    expect(articleProblem(saved(draft))).toBeUndefined();
  });
});

describe(copyArticle, () => {
  it('copies what its editors see, and nothing about where it stands', () => {
    const { body } = startArticle('Old', BY);
    const copy = copyArticle(
      saved({
        ...startArticle('Old', BY),
        status: 'published',
        stage: 'approved',
        changes: { title: 'New', summary: 'Newer', body },
        summary: 'Old',
      }),
      'Copy of it',
      'demo:7',
    );

    expect(copy).toMatchObject({
      title: 'Copy of it',
      summary: 'Newer',
      status: 'draft',
      stage: 'writing',
      authorId: 'demo:7',
      translations: [],
    });
    expect(copy).not.toHaveProperty('changes');
  });
});
