import type { Article } from './article';
import {
  articleIn,
  articleProblem,
  articleStamp,
  articleToEdit,
  canArticleBecome,
  hasUnpublishedChanges,
  isArticleOpen,
  nextArticleStatuses,
  publishArticle,
  translationState,
} from './article-rules';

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
const create = (changes: Partial<Article> = {}): Article => ({
  ...article,
  ...changes,
});

describe('the rules of an article', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextArticleStatuses(one)).toEqual([
      'scheduled',
      'published',
      'archived',
    ]);
    expect(canArticleBecome(one, 'scheduled')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isArticleOpen(create({ status: 'draft' }))).toBe(true);
    expect(isArticleOpen(create({ status: 'published' }))).toBe(false);
  });

  const words = {
    title: 'New',
    summary: 'Better',
    picture: undefined,
    body: [],
  };

  it('keeps changes to itself until they are published', () => {
    const article = create({ status: 'published', changes: words });

    expect(hasUnpublishedChanges(article)).toBe(true);
    expect(articleToEdit(article)).toEqual(words);
    expect(articleIn(article, article.language).title).toBe(article.title);

    const online = { ...article, ...publishArticle(article) };
    expect(online).toMatchObject({ ...words, status: 'published' });
    expect(hasUnpublishedChanges(online)).toBe(false);
  });

  it('knows which translation is behind', () => {
    const article = create({ language: 'en' });
    const german = {
      language: 'de',
      title: 'Neu',
      summary: '',
      body: [],
      basedOn: articleStamp(article),
      checked: false,
    };
    const stateWith = (changes: object) =>
      translationState(
        { ...article, translations: [{ ...german, ...changes }] },
        'de',
      );

    expect(translationState(article, 'en')).toBe('done');
    expect(translationState({ ...article, translations: [] }, 'de')).toBe(
      'missing',
    );
    expect(stateWith({})).toBe('unchecked');
    expect(stateWith({ checked: true })).toBe('done');
    expect(stateWith({ checked: true, basedOn: 'older' })).toBe('outdated');
  });

  it('speaks a language once somebody checked it', () => {
    const german = {
      language: 'de',
      title: 'Neu',
      summary: '',
      body: [],
      basedOn: '',
      checked: true,
    };
    const article = create({ language: 'en', translations: [german] });

    expect(articleIn(article, 'de-DE')).toMatchObject({
      title: 'Neu',
      language: 'de',
    });
    expect(articleIn(article, 'es')).toMatchObject({
      title: article.title,
      language: 'en',
    });
    expect(
      articleIn(
        { ...article, translations: [{ ...german, checked: false }] },
        'de',
      ).language,
    ).toBe('en');
  });

  it.each([
    [{ title: ' ' }, 'It needs a title'],
    [
      { slug: 'New store!' },
      'The address can only have small letters, numbers and dashes',
    ],
    [{ status: 'scheduled', publishAt: undefined }, 'Say when it goes online'],
    [
      { status: 'published', kind: 'guide', body: [] },
      'There is nothing in it yet',
    ],
    [{ status: 'draft', body: [] }, undefined],
    [{ slug: 'über-uns' }, undefined],
  ] as const)('says what is wrong with %o', (changes, problem) => {
    expect(articleProblem(create(changes))).toBe(problem);
  });
});
