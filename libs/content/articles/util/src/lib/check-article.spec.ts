import {
  BlockContents,
  BlockKind,
  ContentBlock,
  RichSpan,
  emptyBlock,
  fromPlainText,
} from '@marketplace/core/editor/util';
import { checkArticle, scoreOf } from './check-article';
import { SearchFields } from './check-search';

const words = (count: number) =>
  Array.from({ length: count }, (_, index) => `word${index}`).join(' ');

describe(checkArticle, () => {
  it('has nothing to say about a good one', () => {
    expect(checkArticle(good())).toEqual([]);
    expect(scoreOf([])).toBe(100);
  });

  it('puts first what nobody may read like this', () => {
    const issues = checkArticle(
      good({
        summary: '',
        body: [text('Prices: TODO ask Milo'), ...good().body],
      }),
    );

    expect(issues[0]).toMatchObject({
      weight: 'must',
      values: { word: 'TODO' },
      block: 'b9',
    });
    expect(scoreOf(issues)).toBeLessThan(75);
  });

  it.each<[string, ContentBlock, string]>([
    ['an empty block', block('quote', {}), 'empty'],
    ['a word twice', text('Take the the boat'), 'twice'],
    ['a long paragraph', text(words(130)), 'long'],
    [
      'a small heading first',
      block('heading', { title: 'Before', level: 3 }),
      'level',
    ],
    [
      'a column without a name',
      block('table', {
        rows: [
          ['Size', ''],
          ['S', '30'],
        ],
      }),
      'table',
    ],
  ])('finds %s', (_, one, name) => {
    const { body } = good();

    expect(names(good({ body: [one, ...body] }))).toEqual([`${name}:b9`]);
  });

  it('asks for a heading in a long text', () => {
    const long = [1, 2, 3, 4].map((number) => ({
      ...text(words(100)),
      id: `t${number}`,
    }));

    expect(names(good({ body: [...good().body, ...long] }))).toEqual([
      'stretch:b2',
    ]);
  });

  it('wants to know what a picture shows', () => {
    const picture = {
      src: '/a.jpg',
      alt: 'IMG_2041.jpg',
      width: 400,
      height: 300,
    };

    expect(
      names(
        good({
          body: [...good().body, block('picture', { picture, width: 'full' })],
        }),
      ),
    ).toEqual(['picture-words:b9:0', 'picture-small:b9:0']);
  });

  it('reads links like somebody who only hears them', () => {
    const issues = checkArticle(
      good({
        body: [
          ...good().body,
          link({ text: 'Click here…', link: 'http://example.org' }),
        ],
      }),
    );

    expect(issues.map(({ about, block }) => [about, block])).toEqual([
      ['links', 'b9'],
      ['links', 'b9'],
    ]);
  });
});

describe('what search engines need', () => {
  it('looks for what people type, with any ending', () => {
    expect(names(good({ keyword: 'Bicicleta azul' }))).toEqual([
      'search-in-title',
      'search-in-address',
      'search-at-start',
      'search-in-text',
    ]);
  });

  it('counts the letters a result has room for', () => {
    const issues = checkArticle(
      good({
        searchTitle: `Winter tyres ${words(12)}`,
        searchDescription: 'Winter tyres',
      }),
    );

    expect(issues.map(({ id }) => id)).toEqual([
      'search-title',
      'search-short',
    ]);
    expect(issues[0].values).toMatchObject({ room: 60 });
  });

  it('leaves out what nobody is meant to find', () => {
    expect(
      names(good({ unlisted: true, keyword: '', body: [text('Hello')] })),
    ).toEqual([]);
  });
});

const names = (article: SearchFields) =>
  checkArticle(article).map(({ id }) => id);

function block<Kind extends BlockKind>(
  kind: Kind,
  contents: Partial<BlockContents[Kind]>,
): ContentBlock {
  return { ...emptyBlock(kind, 'b9'), ...contents } as ContentBlock;
}

const text = (words: string) => block('text', { text: fromPlainText(words) });

const link = (span: RichSpan) =>
  block('text', { text: { lines: [{ kind: 'paragraph', text: [span] }] } });

function good(changes: Partial<SearchFields> = {}): SearchFields {
  return {
    title: 'When to put on winter tyres',
    slug: 'when-to-put-on-winter-tyres',
    summary:
      'Winter tyres help below seven degrees. How to choose them, and how to tell when they are worn.',
    picture: {
      src: '/tyre.jpg',
      alt: 'A tyre in snow',
      width: 1200,
      height: 800,
    },
    body: [
      { ...emptyBlock('heading', 'b1'), title: 'Below seven degrees' },
      {
        ...emptyBlock('text', 'b2'),
        text: {
          lines: [
            {
              kind: 'paragraph',
              text: [
                { text: 'Winter tyres stay soft. ' },
                { text: 'See all our tyres', link: '/tyres' },
              ],
            },
          ],
        },
      },
    ],
    keyword: 'winter tyres',
    unlisted: false,
    ...changes,
  };
}
