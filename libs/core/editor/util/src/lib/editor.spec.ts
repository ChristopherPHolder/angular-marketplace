import { EditHistory } from './edit-history';
import {
  TextEdit,
  hasMark,
  insertLines,
  setKind,
  setLink,
  toggleMark,
} from './edits';
import { fromPlainText, groupLines, textOf, toPlainText } from './rich-text';
import { cleanText, linkFrom, safeLink } from './safe';

describe(cleanText, () => {
  it('drops everything it does not know', () => {
    const text = cleanText({
      lines: [
        { kind: 'script', text: [{ text: 'Hello', onclick: 'steal()' }] },
        {
          kind: 'quote',
          text: [{ text: 'there', bold: 1, link: 'javascript:steal()' }],
        },
        { kind: 'picture', picture: { src: 'data:text/html,x' } },
        'nonsense',
      ],
    });

    expect(text.lines).toEqual([
      { kind: 'paragraph', text: [{ text: 'Hello' }] },
      { kind: 'quote', text: [{ text: 'there' }] },
    ]);
    expect(cleanText('<b>text</b>')).toEqual({ lines: [] });
  });
});

describe(safeLink, () => {
  it('allows links that only lead somewhere', () => {
    expect(safeLink('/homes/search?q=loft')).toBe('/homes/search?q=loft');
    expect(safeLink('tel:+431234')).toBe('tel:+431234');
    expect(safeLink('//elsewhere.example')).toBeUndefined();
    expect(safeLink('java\nscript:steal()')).toBeUndefined();
  });

  it('understands what people type', () => {
    expect(linkFrom('shop.example/size-guide')).toBe(
      'https://shop.example/size-guide',
    );
    expect(linkFrom('hello@shop.example')).toBe('mailto:hello@shop.example');
    expect(linkFrom('size guide')).toBeUndefined();
  });
});

describe(toggleMark, () => {
  it('marks a part and takes it back', () => {
    const edit = selectIn('Bright loft with a view', 7, 11);

    const bold = toggleMark(edit, 'bold');

    expect(bold.text.lines[0].text).toEqual([
      { text: 'Bright ' },
      { text: 'loft', bold: true },
      { text: ' with a view' },
    ]);
    expect(hasMark(bold, 'bold')).toBe(true);
    expect(toggleMark(bold, 'bold').text).toEqual(edit.text);
  });

  it('marks the word at the cursor when nothing is selected', () => {
    const { text } = toggleMark(selectIn('Bright loft', 9, 9), 'italic');

    expect(text.lines[0].text.at(-1)).toEqual({ text: 'loft', italic: true });
  });
});

describe(setLink, () => {
  it('goes over several lines', () => {
    const edit = {
      text: fromPlainText('One\nTwo\nThree'),
      selection: { from: { line: 0, offset: 1 }, to: { line: 1, offset: 2 } },
    };

    const { lines } = setLink(edit, '/homes').text;

    expect(lines.map(({ text }) => text.map((span) => span.link))).toEqual([
      [undefined, '/homes'],
      ['/homes', undefined],
      [undefined],
    ]);
  });
});

describe(insertLines, () => {
  it('joins the first and the last line with what is there', () => {
    const edit = selectIn('Bright old loft', 7, 11);

    const { text, selection } = insertLines(
      edit,
      fromPlainText('new\nand quiet ').lines,
    );

    expect(toPlainText(text)).toBe('Bright new\nand quiet loft');
    expect(selection.from).toEqual({ line: 1, offset: 10 });
  });

  it('gives a picture its own line', () => {
    const picture = { src: '/media/1.jpg', alt: '', width: 4, height: 3 };

    const { text } = insertLines(selectIn('Before after', 6, 7), [
      { kind: 'picture', text: [], picture },
    ]);

    expect(text.lines.map((line) => line.picture ?? textOf(line))).toEqual([
      'Before',
      picture,
      'after',
    ]);
  });
});

describe(setKind, () => {
  it('makes one list of neighboring points', () => {
    const { lines } = fromPlainText('Loft\nQuiet\nBright');
    const edit = {
      text: { lines },
      selection: { from: { line: 1, offset: 0 }, to: { line: 2, offset: 0 } },
    };

    const groups = groupLines(setKind(edit, 'bullet').text.lines);

    expect(groups.map(({ lines: all }) => all.length)).toEqual([1, 2]);
  });
});

describe(EditHistory, () => {
  it('undoes a word at a time, and redoes it', () => {
    const history = new EditHistory<string>();
    history.remember('', 0);
    history.remember('l', 100);
    history.remember('loft', 5000);

    expect(history.undo('loft!')).toBe('loft');
    expect(history.undo('loft')).toBe('');
    expect(history.undo('')).toBeUndefined();
    expect(history.redo('')).toBe('loft');
  });
});

function selectIn(text: string, from: number, to: number): TextEdit {
  return {
    text: fromPlainText(text),
    selection: { from: { line: 0, offset: from }, to: { line: 0, offset: to } },
  };
}
