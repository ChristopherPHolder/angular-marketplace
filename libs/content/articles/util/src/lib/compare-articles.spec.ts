import { ContentBlock, emptyBlock } from '@marketplace/core/editor/util';
import { compareArticles } from './compare-articles';

const heading = (id: string, title: string): ContentBlock => ({
  ...emptyBlock('heading', id),
  title,
});
const words = (body: readonly ContentBlock[], title = 'Tyres') => ({
  title,
  summary: 'All about them',
  body,
});

describe(compareArticles, () => {
  it('finds nothing when nothing changed', () => {
    const same = words([heading('b1', 'Winter')]);

    expect(compareArticles(same, structuredClone(same)).count).toBe(0);
  });

  it('shows the words that changed, in the blocks they are in', () => {
    const { blocks, title, count } = compareArticles(
      words([heading('b1', 'Winter tyres'), heading('b2', 'Summer')]),
      words(
        [heading('b1', 'Winter wheels'), heading('b3', 'Autumn')],
        'Wheels',
      ),
    );

    expect(blocks.map(({ kind }) => kind)).toEqual([
      'removed',
      'changed',
      'added',
    ]);
    expect(blocks[1].words).toEqual([
      { kind: 'same', value: 'Winter ' },
      { kind: 'removed', value: 'tyres' },
      { kind: 'added', value: 'wheels' },
    ]);
    expect(title.map(({ value }) => value)).toEqual(['Tyres', 'Wheels']);
    expect(count).toBe(4);
  });

  it('knows a block that only went somewhere else', () => {
    const [one, two, three] = ['a', 'b', 'c'].map((id) => heading(id, id));

    const { blocks } = compareArticles(
      words([one, two, three]),
      words([two, three, one]),
    );

    expect(blocks.map(({ kind, after }) => [kind, after?.id])).toEqual([
      ['same', 'b'],
      ['same', 'c'],
      ['moved', 'a'],
    ]);
  });

  it('counts a block that looks different with the same words', () => {
    const { blocks } = compareArticles(
      words([{ ...emptyBlock('heading', 'b1'), title: 'Winter', level: 2 }]),
      words([{ ...emptyBlock('heading', 'b1'), title: 'Winter', level: 3 }]),
    );

    expect(blocks).toMatchObject([{ kind: 'changed', words: [] }]);
  });
});
