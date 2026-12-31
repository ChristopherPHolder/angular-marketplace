import { fontFaces, fontsToPreload } from './font-faces';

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
      '@font-face{font-family:"Harbour Sans";src:url("/fonts/body.woff2") format("woff2");font-weight:100 900;font-display:optional}',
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

  it('draws a font of the device as large as the one that is coming', () => {
    const faces = fontFaces([
      {
        family: 'Harbour Sans',
        file: '/fonts/body.woff2',
        standIn: { size: 110, boldSize: 105, ascent: 99, descent: 22 },
      },
    ]);

    expect(faces).toContain(
      '@font-face{font-family:"Harbour Sans Stand-in";src:local("Arial"),local("Liberation Sans"),local("Roboto");font-weight:100 599;size-adjust:110%;ascent-override:90%;descent-override:20%;line-gap-override:0%}',
    );
    expect(faces).toContain(
      'src:local("Arial Bold"),local("Liberation Sans Bold"),local("Roboto Bold");font-weight:600 900;size-adjust:105%',
    );
  });

  it('has no stand-in of a size that makes no sense', () => {
    const faces = fontFaces([
      {
        family: 'Harbour',
        file: '/body.woff2',
        standIn: { size: Number.NaN },
      },
    ]);

    expect(faces).not.toContain('Stand-in');
  });
});

describe(fontsToPreload, () => {
  it('names the files of the fonts the theme uses, and no other', () => {
    expect(
      fontsToPreload(
        [
          { family: 'Harbour Sans', file: '/fonts/body.woff2' },
          { family: 'Harbour Serif', file: '/fonts/serif.woff2' },
          { family: 'Harbour Sans', file: 'https://example.com/body.woff2' },
        ],
        {
          'font-body': '"Harbour Sans", sans-serif',
          'font-heading': '"Archivo Wide", sans-serif',
          'color-text': '#111',
        },
      ),
    ).toEqual(['/fonts/archivo.woff2', '/fonts/body.woff2']);
  });
});
