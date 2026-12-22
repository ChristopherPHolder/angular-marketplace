import { drawCode } from './app-download-code';

describe(drawCode, () => {
  it('grows with the text', () => {
    expect(drawCode('short')).toHaveLength(21);
    expect(
      drawCode('https://market.example/wheels/listing/details/demo:1'),
    ).toHaveLength(29);
  });

  it('has an eye in three of its corners', () => {
    const [top] = drawCode('short') ?? [];

    expect(top.map((isDark) => (isDark ? '#' : '.')).join('')).toMatch(
      /^#######\..{5}\.#######$/,
    );
  });

  it('is nothing for a text that doesn’t fit', () => {
    expect(drawCode('x'.repeat(140))).toBeUndefined();
  });
});
