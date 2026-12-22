import { CodeLanguage, foldsIn, highlight } from './highlight';

describe(highlight, () => {
  it('tells names, texts, numbers and words of the language apart', () => {
    expect(
      kinds('{ "total": 640, "note": "a: 1", "paid": true }', 'json'),
    ).toEqual({
      name: ['"total"', '"note"', '"paid"'],
      number: ['640'],
      string: ['"a: 1"'],
      keyword: ['true'],
      mark: ['{', ':', ',', ':', ',', ':', '}'],
    });
  });

  it('leaves words alone that only contain a keyword or a number', () => {
    expect(
      kinds('const format2 = inform(newest);', 'typescript'),
    ).toMatchObject({
      keyword: ['const'],
      name: ['inform'],
    });
    expect(kinds('const format2 = 1', 'typescript')['number']).toEqual(['1']);
  });

  it('goes on over several lines with a comment', () => {
    const lines = highlight('/* one\ntwo */\nlet a', 'typescript');

    expect(lines.map(([first]) => first)).toEqual([
      { text: '/* one', kind: 'comment' },
      { text: 'two */', kind: 'comment' },
      { text: 'let', kind: 'keyword' },
    ]);
  });

  it.each<CodeLanguage>(['json', 'typescript', 'html', 'shell', 'text'])(
    'never loses or adds anything in %s',
    (language) => {
      const code = 'curl -X POST "a\n<a href="x">\t{ü: `1`} // \\ "\n\n# end';

      const lines = highlight(code, language);

      const text = lines.map((line) => line.map(({ text }) => text).join(''));
      expect(text.join('\n')).toBe(code);
    },
  );
});

describe(foldsIn, () => {
  it('finds what closes on a later line, and no brackets in texts', () => {
    const code = '{\n  "a": [\n    "}",\n    1\n  ],\n  "b": {}\n}';

    const folds = foldsIn(highlight(code, 'json'));

    expect([...folds]).toEqual([
      [1, 4],
      [0, 6],
    ]);
  });
});

function kinds(code: string, language: CodeLanguage) {
  const found: Record<string, string[]> = {};
  for (const { text, kind } of highlight(code, language).flat()) {
    if (kind) (found[kind] ??= []).push(text);
  }
  return found;
}
