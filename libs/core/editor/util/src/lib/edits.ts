import {
  LineKind,
  RichLine,
  RichSpan,
  RichText,
  joinSpans,
  textOf,
} from './rich-text';

/** Before a letter of a line. Both count from 0. */
export interface TextPosition {
  readonly line: number;
  readonly offset: number;
}

/** From the first position to the last, whichever way somebody selected. */
export interface TextSelection {
  readonly from: TextPosition;
  readonly to: TextPosition;
}

/** The text after a change, and what is selected then. */
export interface TextEdit {
  readonly text: RichText;
  readonly selection: TextSelection;
}

export type TextMark = 'bold' | 'italic';

/** Whether all of the selection has a mark. */
export function hasMark(edit: TextEdit, mark: TextMark): boolean {
  const spans = selectedSpans(wordOf(edit));
  return spans.length > 0 && spans.every((span) => span[mark]);
}

/** Without a selection it is about the word at the cursor. */
export function toggleMark(edit: TextEdit, mark: TextMark): TextEdit {
  const isOn = hasMark(edit, mark);
  return changeSpans(edit, (span) => ({
    ...span,
    [mark]: isOn ? undefined : true,
  }));
}

export function linkAt(edit: TextEdit): string | undefined {
  return selectedSpans(wordOf(edit)).find(({ link }) => link)?.link;
}

/** Without a link it takes the one away that is there. */
export function setLink(edit: TextEdit, link: string | undefined): TextEdit {
  return changeSpans(edit, (span) => ({ ...span, link }));
}

/** The kind all selected lines share. */
export function kindAt({ text, selection }: TextEdit): LineKind | undefined {
  const { from, to } = selection;
  const [first, ...others] = text.lines.slice(from.line, to.line + 1);
  return others.every(({ kind }) => kind === first?.kind)
    ? first?.kind
    : undefined;
}

export function setKind(edit: TextEdit, kind: LineKind): TextEdit {
  const { from, to } = edit.selection;
  const lines = edit.text.lines.map((line, index) =>
    index < from.line || index > to.line || line.picture
      ? line
      : { ...line, kind },
  );
  return { ...edit, text: { lines } };
}

/** Puts lines where the selection was. The first and last ones join in. */
export function insertLines(
  { text, selection: { from, to } }: TextEdit,
  [head, ...others]: readonly RichLine[],
): TextEdit {
  const first = text.lines[from.line] ?? EMPTY_LINE;
  const last = text.lines[to.line] ?? EMPTY_LINE;
  const before = { ...first, text: slice(first.text, 0, from.offset) };
  const after = last.picture
    ? EMPTY_LINE
    : { ...last, text: slice(last.text, to.offset) };

  const added = [...(head ? joinLines(before, head) : [before]), ...others];
  const end = added[added.length - 1];
  const closing = joinLines(end, after);
  const line = from.line + added.length - 1;
  const caret =
    closing.length === 1
      ? { line, offset: textOf(end).length }
      : { line: line + 1, offset: 0 };
  return {
    text: {
      lines: [
        ...text.lines.slice(0, from.line),
        ...added.slice(0, -1),
        ...closing,
        ...text.lines.slice(to.line + 1),
      ],
    },
    selection: { from: caret, to: caret },
  };
}

const EMPTY_LINE: RichLine = { kind: 'paragraph', text: [] };

/** One line, or two when one of them is a picture. */
function joinLines(one: RichLine, other: RichLine): RichLine[] {
  const isEmpty = !one.picture && !textOf(one);
  if (one.picture || other.picture) return isEmpty ? [other] : [one, other];
  const kind = isEmpty && one.kind === 'paragraph' ? other.kind : one.kind;
  return [{ kind, text: joinSpans([...one.text, ...other.text]) }];
}

function changeSpans(
  edit: TextEdit,
  change: (span: RichSpan) => RichSpan,
): TextEdit {
  const { from, to } = wordOf(edit).selection;
  const lines = edit.text.lines.map((line, index) => {
    if (index < from.line || index > to.line) return line;
    const start = index === from.line ? from.offset : 0;
    const end = index === to.line ? to.offset : textOf(line).length;
    const text = joinSpans([
      ...slice(line.text, 0, start),
      ...slice(line.text, start, end).map(change),
      ...slice(line.text, end),
    ]);
    return { ...line, text };
  });
  return { ...edit, text: { lines } };
}

function selectedSpans({ text, selection: { from, to } }: TextEdit) {
  return text.lines.slice(from.line, to.line + 1).flatMap((line, index) => {
    const isLast = from.line + index === to.line;
    return slice(
      line.text,
      index === 0 ? from.offset : 0,
      isLast ? to.offset : undefined,
    );
  });
}

/** Selects the word at the cursor when nothing is selected. */
function wordOf({ text, selection }: TextEdit): TextEdit {
  const { from, to } = selection;
  const line = text.lines[from.line];
  if (!line || from.line !== to.line || from.offset !== to.offset) {
    return { text, selection };
  }
  const letters = textOf(line);
  const before = /\S*$/.exec(letters.slice(0, from.offset))?.[0] ?? '';
  const after = /^\S*/.exec(letters.slice(from.offset))?.[0] ?? '';
  return {
    text,
    selection: {
      from: { ...from, offset: from.offset - before.length },
      to: { ...to, offset: to.offset + after.length },
    },
  };
}

function slice(
  spans: readonly RichSpan[],
  start: number,
  end = Infinity,
): RichSpan[] {
  let position = 0;
  const parts = spans.map((span) => {
    const from = Math.max(start - position, 0);
    const to = Math.max(end - position, 0);
    position += span.text.length;
    return { ...span, text: span.text.slice(from, to) };
  });
  return parts.filter(({ text }) => text);
}
