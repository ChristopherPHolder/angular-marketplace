import { FieldChange, RecordEntry } from '@marketplace/core/activity/util';
import { Article } from '@marketplace/entities/article/model';
import { versionsOf } from './article-versions';
import { startArticle } from './start-article';

describe(versionsOf, () => {
  it('walks back through what people changed', () => {
    const versions = versionsOf(article({ title: 'Third' }), [
      entry('b', '2026-03-03T09:00:00Z', [
        { field: 'title', from: 'Second', to: 'Third' },
      ]),
      entry('a', '2026-03-01T09:00:00Z', [
        { field: 'title', from: 'First', to: 'Second' },
      ]),
    ]);

    expect(titles(versions)).toEqual(['Third', 'Second', 'First']);
    expect(versions[1]).toMatchObject({ personName: 'Ada', label: 'Before' });
  });

  it('takes what somebody saves in one sitting together', () => {
    const versions = versionsOf(article({ title: 'Harbours' }), [
      entry('c', '2026-03-03T09:06:00Z', [{ field: 'title', from: 'Harbou' }]),
      entry('b', '2026-03-03T09:03:00Z', [{ field: 'title', from: 'Harb' }]),
      entry('a', '2026-03-03T09:00:00Z', [{ field: 'title', from: 'Boats' }]),
    ]);

    expect(titles(versions)).toEqual(['Harbours', 'Boats']);
  });

  it('knows what is online while somebody writes the next one', () => {
    const { title, summary, body } = article({ title: 'Online' });
    const versions = versionsOf(
      article({
        title,
        status: 'published',
        changes: { title: 'Next', summary, body },
      }),
      [],
    );

    expect(versions.map(({ label, words }) => [label, words.title])).toEqual([
      ['Now', 'Next'],
      ['Online', 'Online'],
    ]);
  });

  it('passes over what has nothing to do with the words', () => {
    const versions = versionsOf(article({}), [
      entry('b', '2026-03-03T09:00:00Z', [{ field: 'stage', from: 'writing' }]),
      { id: 'a', at: '2026-03-01T09:00:00Z', kind: 'created', isMine: false },
    ]);

    expect(versions).toHaveLength(1);
  });

  it('shows nothing that could run', () => {
    const [, before] = versionsOf(article({}), [
      entry('a', '2026-03-03T09:00:00Z', [
        { field: 'body', from: [{ kind: 'script', text: 'alert(1)' }] },
      ]),
    ]);

    expect(before.words.body).toEqual([]);
  });

  const article = (changes: Partial<Article>): Article => ({
    ...startArticle('First', {
      kind: 'guide',
      language: 'en',
      authorId: 'demo:7',
    }),
    id: 'demo:1',
    status: 'draft',
    authorName: 'Ada',
    updatedAt: '2026-03-01T09:00:00Z',
    views: 0,
    ...changes,
  });
  const titles = (versions: ReturnType<typeof versionsOf>) =>
    versions.map(({ words }) => words.title);
  const entry = (
    id: string,
    at: string,
    changes: readonly FieldChange[],
  ): RecordEntry => ({
    id,
    at,
    kind: 'changed',
    personName: 'Ada',
    changes,
    isMine: false,
  });
});
