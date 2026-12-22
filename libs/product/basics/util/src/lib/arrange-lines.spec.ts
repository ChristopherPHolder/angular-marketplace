import { RowColumn } from '@marketplace/core/forms/util';
import { findLines, orderLines, sumOf } from './arrange-lines';

const COLUMNS: readonly RowColumn[] = [
  { name: 'part', label: 'Part', type: 'text' },
  { name: 'weight', label: 'Weight', type: 'number' },
];
const [BOLT, ARM, LID] = [
  { part: 'Bolt 10', weight: '0.1' },
  { part: 'Arm', weight: '' },
  { part: 'Bolt 9', weight: '0.2' },
];
const LINES = [BOLT, ARM, LID];

describe(findLines, () => {
  it.each([
    ['', LINES],
    ['bolt', [BOLT, LID]],
    ['0.2 BOLT', [LID]],
    ['screw', []],
  ])('finds “%s”', (asked, found) => {
    expect(findLines(LINES, asked)).toEqual(found);
  });
});

describe(orderLines, () => {
  it.each([
    ['part', 'ascending', [ARM, LID, BOLT]],
    ['weight', 'ascending', [BOLT, LID, ARM]],
    ['weight', 'descending', [LID, BOLT, ARM]],
    ['gone', 'ascending', LINES],
  ] as const)('orders by %s, %s', (column, direction, ordered) => {
    expect(orderLines(LINES, { column, direction }, COLUMNS, 'en')).toEqual(
      ordered,
    );
  });

  it('leaves them as they were written otherwise', () => {
    expect(orderLines(LINES, undefined, COLUMNS, 'en')).toBe(LINES);
  });
});

describe(sumOf, () => {
  it('adds up what is there, without what computers add', () => {
    expect(sumOf(LINES, COLUMNS[1])).toBe(0.3);
  });
});
