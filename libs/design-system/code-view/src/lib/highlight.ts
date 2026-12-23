export type CodeLanguage = 'json' | 'typescript' | 'html' | 'shell' | 'text';

/** What a part of a line is, for its color. Without a kind it is plain text. */
export interface CodeToken {
  readonly text: string;
  readonly kind?: CodeTokenKind;
}
export type CodeTokenKind =
  | 'comment'
  | 'string'
  | 'number'
  | 'keyword'
  | 'name'
  | 'mark';

type Rules = readonly (readonly [CodeTokenKind, RegExp])[];

const STRING = /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/y;
const NUMBER = /-?\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?\b/iy;
const MARK = /[{}[\]();:,.=<>+\-*/!?&|]/y;

/** The first rule that fits wins. Enough for examples and answers, not for compilers. */
const RULES: Readonly<Record<CodeLanguage, Rules>> = {
  json: [
    ['name', /"(?:\\.|[^"\\\n])*"(?=\s*:)/y],
    ['string', STRING],
    ['number', NUMBER],
    ['keyword', /\b(?:true|false|null)\b/y],
    ['mark', MARK],
  ],
  typescript: [
    ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
    ['string', /`(?:\\.|[^`\\])*`/y],
    ['string', STRING],
    ['number', NUMBER],
    [
      'keyword',
      /\b(?:as|async|await|break|case|catch|class|const|continue|default|else|export|extends|false|finally|for|from|function|if|import|in|instanceof|interface|let|new|null|of|return|switch|this|throw|true|try|type|typeof|undefined|while|yield)\b/y,
    ],
    ['name', /\b[\w$]+(?=\s*\()/y],
    ['mark', MARK],
  ],
  html: [
    ['comment', /<!--[\s\S]*?-->/y],
    ['keyword', /<\/?[a-z][\w-]*|\/?>/iy],
    ['string', STRING],
    ['name', /\b[\w-]+(?==)/y],
  ],
  shell: [
    ['comment', /#[^\n]*/y],
    ['string', STRING],
    ['name', /--?[a-z][\w-]*/iy],
    ['keyword', /\b(?:curl|npm|npx|export|echo|cd)\b/y],
    ['number', NUMBER],
    ['mark', /[\\|&;$]/y],
  ],
  text: [],
};
/** So half a word is never taken for a number or a keyword. */
const WORD = /[\p{L}\p{N}_$]+|\s+/uy;

/** Splits code into lines, and each line into parts with a color of their own. */
export function highlight(
  code: string,
  language: CodeLanguage,
): readonly (readonly CodeToken[])[] {
  const lines: CodeToken[][] = [[]];
  const add = (text: string, kind?: CodeTokenKind) => {
    text.split('\n').forEach((part, index) => {
      if (index) lines.push([]);
      if (!part) return;
      const line = lines[lines.length - 1];
      const last = line.at(-1);
      if (last && last.kind === kind) {
        line[line.length - 1] = {
          text: last.text + part,
          ...(kind && { kind }),
        };
      } else {
        line.push({ text: part, ...(kind && { kind }) });
      }
    });
  };
  const source = code.replace(/\r\n?/g, '\n');
  let at = 0;
  while (at < source.length) {
    const found = RULES[language]
      .map(([kind, rule]) => ({ kind, text: matchAt(rule, source, at) }))
      .find(({ text }) => text);
    const text = found?.text ?? (matchAt(WORD, source, at) || source[at]);
    add(text, found?.kind);
    at += text.length;
  }
  return lines;
}

function matchAt(rule: RegExp, source: string, at: number): string {
  rule.lastIndex = at;
  return rule.exec(source)?.[0] ?? '';
}

/**
 * Where something opens that closes on a later line: the number of the first line
 * and of the last, both counted from zero. Brackets in texts and comments don't count.
 */
export function foldsIn(
  lines: readonly (readonly CodeToken[])[],
): ReadonlyMap<number, number> {
  const folds = new Map<number, number>();
  const open: number[] = [];
  lines.forEach((tokens, index) => {
    for (const { text, kind } of tokens) {
      if (kind !== 'mark') continue;
      for (const mark of text) {
        if ('{[('.includes(mark)) open.push(index);
        if ('}])'.includes(mark)) {
          const start = open.pop();
          // The one furthest out belongs to the line.
          if (start !== undefined && index > start + 1) folds.set(start, index);
        }
      }
    }
  });
  return folds;
}
