import { articleProblem } from '@marketplace/entities/article/model';
import { articleMother } from '@marketplace/entities/article/testing';
import { copyArticle, startArticle } from './start-article';

describe(startArticle, () => {
  const by = { language: 'de', authorId: 'demo:7' };

  it('begins with what such an article usually has', () => {
    const story = startArticle(' Größer als gedacht ', {
      kind: 'story',
      ...by,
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
    const draft = startArticle('!?', { kind: 'news', ...by });

    expect(articleProblem(articleMother.build(draft))).toBeUndefined();
  });
});

describe(copyArticle, () => {
  it('copies what its editors see, and nothing about where it stands', () => {
    const { summary, body } = articleMother.build({});
    const copy = copyArticle(
      articleMother.build({
        status: 'published',
        stage: 'approved',
        changes: { title: 'New', summary: 'Newer', body },
        summary,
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
