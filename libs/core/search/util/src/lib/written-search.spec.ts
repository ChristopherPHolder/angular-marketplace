import { readSearch, writtenSearch } from './written-search';

describe('a search in one line', () => {
  it('is the same, whatever was asked for first', () => {
    const price = { max: 200 };
    const color = ['Oak'];

    const written = writtenSearch({ text: 'lamp ', filters: { price, color } });

    expect(written).toBe(
      writtenSearch({ text: 'lamp', filters: { color, price } }),
    );
    expect(readSearch(written)).toMatchObject({
      text: 'lamp',
      filters: { price, color },
    });
  });
});
