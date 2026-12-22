import { LineKind, RichSpan, RichText } from '@marketplace/core/editor/util';

const KINDS: readonly [RegExp, LineKind][] = [
  [/^## /, 'heading'],
  [/^### /, 'subheading'],
  [/^- /, 'bullet'],
  [/^\d+\. /, 'number'],
  [/^> /, 'quote'],
];

/**
 * Text the way people write it in a form: `## Heading`, `- point`, `1. step`,
 * `> quote`, `**bold**` and `[words](link)`. Everything else is a paragraph.
 */
export function readRichText(lines: readonly string[]): RichText {
  return {
    lines: lines.map((line) => {
      const [mark, kind] = KINDS.find(([mark]) => mark.test(line)) ?? [
        /^/,
        'paragraph',
      ];
      return { kind, text: spansOf(line.replace(mark, '')) };
    }),
  };
}

function spansOf(line: string): readonly RichSpan[] {
  return line
    .split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/)
    .filter(Boolean)
    .map((part) => {
      const [, bold] = /^\*\*(.+)\*\*$/.exec(part) ?? [];
      const [, words, link] = /^\[(.+)\]\((.+)\)$/.exec(part) ?? [];
      if (bold) return { text: bold, bold: true };
      return words ? { text: words, link } : { text: part };
    });
}
