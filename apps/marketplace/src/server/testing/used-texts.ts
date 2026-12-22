/// <reference types="node" />
import { globSync, readdirSync, readFileSync } from 'node:fs';

/** In our style, texts in definitions are always under one of these names. */
const NAMES = [
  ...['label', 'title', 'heading', 'text', 'description', 'explanation'],
  ...['placeholder', 'hint', 'submitLabel', 'message', 'question', 'answer'],
];
const STRING = String.raw`'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"`;
const DEFINED = new RegExp(
  String.raw`\b(?:${NAMES.join('|')})\s*:\s*(${STRING})`,
  'g',
);
/** What an option starts with: `heading('Its class')`, `text('More', 'Title')`. */
const STANDARD = new RegExp(
  String.raw`(?<![.\w])(?:heading|text)\(\s*(${STRING})`,
  'g',
);
/** `heading="Bag"`: components of ours translate what they get this way. */
const PASSED_ON =
  /(?<![[\w.-])(?:heading|intro|message|submitLabel|busyLabel)="([^"{}]+)"/g;

/**
 * The English texts in some files of ours, each with the first file it is in.
 * It reads the code as text, so it knows only what is written there, and not
 * what is put together later. Settings are left out: only the studio shows them.
 */
export function usedTexts(
  patterns: readonly string[],
): ReadonlyMap<string, string> {
  const found = new Map<string, string>();
  for (const file of patterns.flatMap((pattern) => globSync(pattern)).sort()) {
    if (/\.spec\.ts$|\/(?:testing|node_modules)\//.test(file)) continue;
    if (/-settings\/|\/widget-[^/]+\/.*-settings\.ts$/.test(file)) continue;
    for (const text of textsIn(readFileSync(file, 'utf8'))) {
      if (!found.has(text)) found.set(text, file);
    }
  }
  return found;
}

/**
 * The texts the generator lists for each area, each with the library it is in.
 * What only the studio asks is left out here too.
 */
export function listedTexts(
  folder: string,
  without: readonly string[],
): ReadonlyMap<string, string> {
  const areas = readdirSync(folder)
    .map((file) => file.replace('.json', ''))
    .filter((area) => !without.includes(area));
  return new Map(
    areas.flatMap((area) => {
      const file = readFileSync(`${folder}/${area}.json`, 'utf8');
      const { visitors } = JSON.parse(file) as {
        visitors: Record<string, string>;
      };
      return Object.entries(visitors)
        .filter(([text]) => hasWords(text))
        .map(([text, library]) => [text, `${area}/${library}`] as const);
    }),
  );
}

export function textsIn(source: string): readonly string[] {
  const code = source.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
  const texts = [
    // {{ 'Bag' | text }} and {{ (isNew ? 'New' : 'Used') | text: { … } }}
    ...[...code.matchAll(/\|\s*text\b/g)].flatMap(({ index }) =>
      stringsIn(expressionBefore(code, index)),
    ),
    // texts.text('Bag') and texts.text(isNew ? 'New' : 'Used', { … })
    ...[...code.matchAll(/texts\)?\.text\(/gi)].flatMap(
      ({ index, 0: { length } }) =>
        stringsIn(firstArgument(code, index + length)),
    ),
    ...[...code.matchAll(DEFINED), ...code.matchAll(STANDARD)]
      .map(([, text]) => valueOf(text))
      // Such as the name of a field or an icon.
      .filter((text) => !/^[a-z\d_-][\w-]*$/.test(text)),
    ...[...code.matchAll(PASSED_ON)].map(([, text]) =>
      text.replaceAll(/\s+/g, ' '),
    ),
  ];
  return [...new Set(texts)].filter(hasWords);
}

/** A price on its own is the same everywhere. */
const hasWords = (text: string) =>
  /\p{L}{2}/u.test(text.replaceAll(/\{\w+\}/g, ''));

function expressionBefore(code: string, end: number): string {
  const before = code.slice(0, end).trimEnd();
  const last = before.at(-1) ?? '';
  if (last === ')') return before.slice(openingOf(before));
  if (!`'"`.includes(last)) return '';
  let start = before.length - 2;
  while (start > 0 && (before[start] !== last || before[start - 1] === '\\')) {
    start--;
  }
  return before.slice(start);
}

/** Where the bracket opens that is closed at the end. */
function openingOf(code: string): number {
  let depth = 0;
  for (let at = code.length - 1; at >= 0; at--) {
    if (code[at] === ')') depth++;
    if (code[at] === '(' && --depth === 0) return at;
  }
  return 0;
}

function firstArgument(code: string, start: number): string {
  const rest = code.slice(start);
  const parts = new RegExp(`${STRING}|[(\\[{]|[)\\]}]|,`, 'g');
  let depth = 0;
  for (const { 0: part, index } of rest.matchAll(parts)) {
    if (part.length > 1) continue;
    if (depth === 0 && ',)'.includes(part)) return rest.slice(0, index);
    depth += '([{'.includes(part) ? 1 : ')]}'.includes(part) ? -1 : 0;
  }
  return '';
}

/** Without the ones something is only compared with, or looked up by. */
function stringsIn(expression: string): readonly string[] {
  const strings = new RegExp(`([=!]==?\\s*|\\[\\s*)?(${STRING})`, 'g');
  return [...expression.matchAll(strings)]
    .filter(([, comparedWith]) => !comparedWith)
    .map(([, , text]) => valueOf(text));
}

const valueOf = (literal: string) =>
  literal.slice(1, -1).replaceAll(/\\(.)/g, '$1');
