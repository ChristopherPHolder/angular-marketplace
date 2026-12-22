import { Picture } from '@marketplace/core/media/util';

/** What a line of text can be. */
export const LINE_KINDS = [
  'paragraph',
  'heading',
  'subheading',
  'quote',
  'bullet',
  'number',
  'picture',
] as const;

export type LineKind = (typeof LINE_KINDS)[number];

/** Letters that look the same. */
export interface RichSpan {
  readonly text: string;
  readonly bold?: boolean;
  readonly italic?: boolean;
  readonly link?: string;
}

export interface RichLine {
  readonly kind: LineKind;
  readonly text: readonly RichSpan[];
  /** Only for the kind `picture`. */
  readonly picture?: Picture;
}

/**
 * Text with a little formatting, as data. There is no HTML in it, so nothing
 * in it can ever run, and every page may draw it in its own way.
 */
export interface RichText {
  readonly lines: readonly RichLine[];
}

export const EMPTY_TEXT: RichText = { lines: [] };

/** Lines that belong together: the points of one list. */
export interface LineGroup {
  readonly kind: LineKind;
  readonly lines: readonly RichLine[];
}

export function fromPlainText(text: string): RichText {
  const lines = text.split(/\r?\n/).filter((line) => line.trim());
  return {
    lines: lines.map((line) => ({ kind: 'paragraph', text: [{ text: line }] })),
  };
}

/** For previews, search and counting letters. */
export function toPlainText({ lines }: RichText): string {
  return lines
    .map(textOf)
    .filter((line) => line)
    .join('\n');
}

export function isEmptyText(text: RichText): boolean {
  return !toPlainText(text).trim() && !text.lines.some((one) => one.picture);
}

export function textOf({ text }: RichLine): string {
  return text.map((span) => span.text).join('');
}

export function groupLines(lines: readonly RichLine[]): LineGroup[] {
  const groups: { kind: LineKind; lines: RichLine[] }[] = [];
  for (const line of lines) {
    const last = groups.at(-1);
    const isList = line.kind === 'bullet' || line.kind === 'number';
    if (isList && last?.kind === line.kind) last.lines.push(line);
    else groups.push({ kind: line.kind, lines: [line] });
  }
  return groups;
}

/** Joins neighbors that look the same, and leaves out empty ones. */
export function joinSpans(spans: readonly RichSpan[]): RichSpan[] {
  const joined: RichSpan[] = [];
  for (const span of spans) {
    const last = joined.at(-1);
    if (!span.text) continue;
    if (last && looksLike(last, span)) {
      joined[joined.length - 1] = { ...last, text: last.text + span.text };
    } else {
      joined.push(span);
    }
  }
  return joined;
}

function looksLike(one: RichSpan, other: RichSpan): boolean {
  return (
    !one.bold === !other.bold &&
    !one.italic === !other.italic &&
    one.link === other.link
  );
}
