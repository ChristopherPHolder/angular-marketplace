import {
  duplicateBlock,
  insertBlock,
  kindsLike,
  moveBlock,
  turnInto,
} from './block-edits';
import { cleanBlocks } from './clean-blocks';
import {
  BLOCK_KINDS,
  ContentBlock,
  countWords,
  emptyBlock,
  isEmptyBlock,
  wordsOfBlocks,
} from './content-block';
import { fromPlainText } from './rich-text';

const TEXT: ContentBlock = {
  id: 'b1',
  kind: 'text',
  text: fromPlainText('Oil the chain\nand wait'),
};
const HEADING: ContentBlock = {
  id: 'b2',
  kind: 'heading',
  title: 'Before winter',
  level: 2,
};

describe(cleanBlocks, () => {
  it('leaves good blocks as they are, of every kind', () => {
    const blocks = BLOCK_KINDS.filter((kind) => kind !== 'widget').map(
      (kind, index) => emptyBlock(kind, `b${index}`),
    );

    expect(cleanBlocks(blocks)).toEqual(blocks);
    expect(cleanBlocks(JSON.parse(JSON.stringify([TEXT, HEADING])))).toEqual([
      TEXT,
      HEADING,
    ]);
  });

  it('drops what could run or makes no sense', () => {
    const cleaned = cleanBlocks([
      { kind: 'button', label: 'Go', link: 'javascript:alert(1)' },
      { kind: 'script', text: 'alert(1)' },
      { kind: 'widget', placement: { widget: '../../secrets' } },
      'nothing',
    ]);

    expect(cleaned).toEqual([
      { id: 'b1', kind: 'button', label: 'Go', link: '' },
    ]);
  });

  it('gives every block an id of its own', () => {
    const cleaned = cleanBlocks([HEADING, HEADING, { ...HEADING, id: 7 }]);

    expect(new Set(cleaned.map(({ id }) => id)).size).toBe(3);
  });

  it('fills up short rows of a table', () => {
    const [table] = cleanBlocks([
      { kind: 'table', rows: [['Size', 'Length'], ['S']] },
    ]);

    expect(table).toMatchObject({
      rows: [
        ['Size', 'Length'],
        ['S', ''],
      ],
    });
  });
});

describe('changing blocks', () => {
  it('puts a new one where it was asked for', () => {
    const { blocks, id } = insertBlock([TEXT, HEADING], 'divider', 'b1');

    expect(blocks.map((block) => block.id)).toEqual(['b1', id, 'b2']);
  });

  it('uses an empty text instead of leaving it behind', () => {
    const { blocks } = insertBlock([emptyBlock('text', 'b1')], 'quote', 'b1');

    expect(blocks.map(({ kind }) => kind)).toEqual(['quote']);
  });

  it('copies one with an id of its own', () => {
    expect(duplicateBlock([TEXT, HEADING], 'b1')).toEqual([
      TEXT,
      { ...TEXT, id: 'b3' },
      HEADING,
    ]);
  });

  it('stops at the ends', () => {
    expect(moveBlock([TEXT, HEADING], 'b2', -1)).toEqual([HEADING, TEXT]);
    expect(moveBlock([TEXT, HEADING], 'b2', 5)).toEqual([TEXT, HEADING]);
  });

  it('keeps every word when one turns into another kind', () => {
    for (const kind of kindsLike('text')) {
      expect(countWords(wordsOfBlocks([turnInto(TEXT, kind)]))).toBe(5);
    }
  });
});

describe(isEmptyBlock, () => {
  it('knows that nobody has filled one in yet', () => {
    const filled = BLOCK_KINDS.filter(
      (kind) => !isEmptyBlock(emptyBlock(kind, 'b1')),
    );

    expect(filled).toEqual(['divider', 'section']);
    expect(isEmptyBlock(HEADING)).toBe(false);
  });
});
