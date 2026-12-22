import { readArticle } from './read-article';
import { articleWords, selectArticles } from './select-articles';
import type { Article } from './article';

const article: Article = {
  id: 'demo:1',
  status: 'draft',
  kind: 'guide',
  title: 'What to check before winter',
  slug: 'before-winter',
  summary: 'Ten minutes that save you a lot of trouble.',
  body: [
    { id: 'b1', kind: 'heading', title: 'Before you start', level: 2 },
    {
      id: 'b2',
      kind: 'notice',
      tone: 'info',
      title: '',
      text: 'Take your time.',
    },
  ],
  topic: 'Buying',
  tags: ['winter'],
  language: 'en',
  authorId: 'demo:1',
  authorName: 'Somebody',
  stage: 'writing',
  translations: [
    {
      language: 'de',
      title: 'Vor dem Winter',
      summary: 'Zehn Minuten, die sich lohnen.',
      body: [
        { id: 'b1', kind: 'heading', title: 'Before you start', level: 2 },
        {
          id: 'b2',
          kind: 'notice',
          tone: 'info',
          title: '',
          text: 'Take your time.',
        },
      ],
      basedOn: '1f3a',
      checked: false,
    },
  ],
  figures: [{ value: '3 days', label: 'until the first delivery' }],
  posts: [{ channel: 'short', text: 'Winter is coming. So is our checklist.' }],
  unlisted: false,
  updatedAt: '2026-03-09T12:00:00Z',
  views: 30,
};

describe(readArticle, () => {
  it('reads what we send, and nothing else', () => {
    expect(readArticle({ ...article, surprise: true })).toEqual(article);
  });

  it('refuses it without kind', () => {
    expect(readArticle({ ...article, kind: undefined })).toBeUndefined();
    expect(readArticle({ ...article, status: 'made-up' })).toBeUndefined();
    expect(readArticle('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readArticle({ ...article, picture: Symbol() })).toEqual(article);
  });
});

describe(selectArticles, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...article, id: `demo:${id}` }));
    const all = [article, ...others];

    expect(articleWords(article)).toContain('What to check before winter');
    expect(
      selectArticles(all, { text: 'what', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectArticles(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectArticles(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
