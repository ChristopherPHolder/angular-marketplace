// @vitest-environment node
import {
  defineOptions,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/layout/util';
import { lost, unread } from './option-problems';

describe(unread, () => {
  const declaration = defineOptions({
    columns: wholeNumber({ standard: 2, min: 1, max: 4 }, 'Columns'),
    look: oneOf(['quiet', 'loud'], 'Look'),
    dividers: yesNo(false, 'Lines'),
  });

  it('has nothing to say about options the layout takes as they are', () => {
    expect(
      unread({ columns: 3, look: 'loud', dividers: true }, declaration),
    ).toEqual([]);
  });

  it('names options the layout would ignore', () => {
    expect(unread({ columns: 9, look: 'shy', rows: 2 }, declaration)).toEqual([
      '"columns" can\'t be 9',
      '"look" can\'t be "shy"',
      '"rows" isn\'t an option',
    ]);
  });
});

describe(lost, () => {
  it('finds what a widget reads in another way, also inside of lists', () => {
    const written = { title: 'Wear', parts: [{ field: 'tread', worn: 'low' }] };
    const read = {
      title: 'Wear',
      parts: [{ field: 'tread', worn: 0 }],
      asks: true,
    };

    expect(lost(written, read)).toEqual(['options.parts.0.worn']);
  });
});
