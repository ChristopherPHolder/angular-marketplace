import { withLinks } from './links';

describe(withLinks, () => {
  it('finds addresses, without the end of the sentence', () => {
    expect(withLinks('Look: https://example.com/watch?v=1_2w. Bye')).toEqual([
      { text: 'Look: ' },
      {
        text: 'https://example.com/watch?v=1_2w',
        link: 'https://example.com/watch?v=1_2w',
      },
      { text: '. Bye' },
    ]);
  });

  it.each(['Nothing here', 'javascript:alert(1)', 'http', ''])(
    'finds nothing in “%s”',
    (text) => {
      expect(withLinks(text).some(({ link }) => link)).toBe(false);
    },
  );
});
