import { readRichText } from './read-rich-text';

describe(readRichText, () => {
  it('knows headings, lists and quotes by how a line starts', () => {
    const { lines } = readRichText([
      '## Before',
      '- Look',
      '1. Ask',
      '> Wait',
      'Then decide',
    ]);

    expect(lines.map(({ kind }) => kind)).toEqual([
      'heading',
      'bullet',
      'number',
      'quote',
      'paragraph',
    ]);
    expect(lines[0].text).toEqual([{ text: 'Before' }]);
  });

  it('finds what is bold and what leads somewhere', () => {
    const { lines } = readRichText([
      'Read **all** of [our rules](https://example.com/rules)',
    ]);

    expect(lines[0].text).toEqual([
      { text: 'Read ' },
      { text: 'all', bold: true },
      { text: ' of ' },
      { text: 'our rules', link: 'https://example.com/rules' },
    ]);
  });
});
