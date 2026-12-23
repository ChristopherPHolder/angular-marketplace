import { ContentBlock, emptyBlock } from './content-block';
import { blocksOf, partsOf, sectionsOf, withoutHeading } from './sections';

const HEADING: ContentBlock = {
  ...emptyBlock('heading', 'b2'),
  title: 'Delivery',
};
const TEXT = emptyBlock('text', 'b3');
const QUOTE = emptyBlock('quote', 'b4');
const LINE = emptyBlock('divider', 'b5');
const ids = (blocks: readonly ContentBlock[]) => blocks.map(({ id }) => id);

describe(sectionsOf, () => {
  it('starts a new one at every section, and joins them to the same blocks again', () => {
    const page = [
      { ...emptyBlock('section', 'b1'), name: 'Top' },
      HEADING,
      emptyBlock('section', 'b9'),
      QUOTE,
    ];

    const sections = sectionsOf(page);

    expect(
      sections.map(({ look, blocks }) => [look.name, ids(blocks)]),
    ).toEqual([
      ['Top', ['b2']],
      ['', ['b4']],
    ]);
    expect(blocksOf(sections)).toEqual(page);
  });

  it('has a plain one around what comes before the first', () => {
    const [first] = sectionsOf([HEADING, TEXT]);

    expect(first.look).toMatchObject({ id: 'b4', arrangement: 'stack' });
    expect(first.blocks).toEqual([HEADING, TEXT]);
  });
});

describe(partsOf, () => {
  it('makes every block a part, until there is a line', () => {
    expect(partsOf([HEADING, TEXT]).map(({ id }) => id)).toEqual(['b2', 'b3']);

    expect(
      partsOf([HEADING, TEXT, LINE, QUOTE]).map(({ label, blocks }) => [
        label,
        ids(blocks),
      ]),
    ).toEqual([
      ['Delivery', ['b2', 'b3']],
      ['', ['b4']],
    ]);
  });

  it('has nothing between two lines', () => {
    expect(partsOf([LINE, TEXT, LINE, LINE, QUOTE, LINE])).toHaveLength(2);
  });
});

it('leaves the heading to a tab that says it already', () => {
  const [part] = partsOf([HEADING, TEXT, LINE]);

  expect(withoutHeading(part)).toEqual([TEXT]);
});
