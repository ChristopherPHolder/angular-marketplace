import { fontFaces } from './font-faces';

describe(fontFaces, () => {
  it('loads the files a market brings', () => {
    expect(
      fontFaces([
        {
          family: 'Harbour Sans',
          file: '/fonts/body.woff2',
          weights: '100 900',
        },
      ]),
    ).toBe(
      '@font-face{font-family:"Harbour Sans";src:url("/fonts/body.woff2") format("woff2");font-weight:100 900;font-display:swap}',
    );
  });

  it.each([
    { family: 'Harbour', file: 'https://example.com/body.woff2' },
    { family: 'Harbour', file: '//example.com/body.woff2' },
    { family: 'Harbour"}', file: '/body.woff2' },
    { family: 'Harbour', file: '/body.woff2', weights: 'bold' },
  ])('leaves out what it can’t trust', (font) => {
    expect(fontFaces([font])).toBe('');
  });
});
