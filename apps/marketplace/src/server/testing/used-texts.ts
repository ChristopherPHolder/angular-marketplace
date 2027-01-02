/// <reference types="node" />
import { globSync, readFileSync } from 'node:fs';
import ts from 'typescript';

/** What the value of such a property says is for people. */
const FOR_PEOPLE =
  /^(allLabel|answer|by|description|done|empty|emptyHint|explanation|fair|good|heading|help|hint|intro|label|labelMany|linkLabel|low|measure|message|missing|name|note|open|partLabel|placeholder|question|reached|rows|says|step|submit|submitLabel|text|there|title|valueLabel|what|why|work)$/i;
/** These hold names of other things, also when they look like words. */
const FOR_CODE =
  /^(attribute|autocomplete|design|icon|kind|like|link|page|path|selector|sort|status|styles|template|tone|topic|type|value|whenEmpty|where)$/;
/** `<core-page-heading heading="Bag">`: components of ours look these up themselves. */
const SPOKEN =
  /(?<![[\w.-])(?:\w+Label|\w+Hint|empty|heading|hint|intro|label|message|note|placeholder|question|text|title)="([^"]+)"/g;

/**
 * The English texts in some files of ours, each with the first file it is in.
 * What only the studio asks is left out: the settings of widgets, and what an
 * option is called.
 */
export function usedTexts(
  patterns: readonly string[],
): ReadonlyMap<string, string> {
  const found = new Map<string, string>();
  const files = patterns.flatMap((pattern) =>
    globSync(pattern, { exclude: ['**/node_modules'] }),
  );
  for (const file of files.sort()) {
    if (/\.spec\.ts$|\/testing\/|-settings(?:\/|\.ts$)/.test(file)) continue;
    for (const text of textsIn(readFileSync(file, 'utf8'), file)) {
      if (!found.has(text)) found.set(text, file);
    }
  }
  return found;
}

/** @param file says by its ending whether it is a template or code */
export function textsIn(source: string, file: string): readonly string[] {
  const texts = file.endsWith('.html')
    ? textsInTemplate(source)
    : textsInCode(source);
  return [...new Set(texts)].filter(hasWords);
}

/** A price on its own is the same everywhere, and so is the path of an icon. */
const hasWords = (text: string) =>
  /\p{L}\p{Ll}|^\p{L}{2,}$/u.test(text.replaceAll(/\{\w+\}/g, ''));

function textsInTemplate(template: string): readonly string[] {
  return [
    // {{ 'Bag' | text }} and {{ (isNew ? 'New' : 'Used') | text: { … } }}
    ...[...template.matchAll(/\|\s*text\b/g)].flatMap(({ index }) =>
      stringsIn(expressionBefore(template, index)),
    ),
    // A unit is a text too, but not the sign of a currency.
    ...[...template.matchAll(/\|\s*amount:\s*'([^']+)'/g)]
      .map(([, unit]) => unit)
      .filter((unit) => !UNITS.has(unit)),
    ...[
      ...template.matchAll(
        /<(?!ds-)[a-z]+-[\w-]+(?:\s+[^\s=>]+(?:="[^"]*")?)*/g,
      ),
    ]
      .flatMap(([element]) => [...element.matchAll(SPOKEN)])
      .map(([, text]) => text.replaceAll(/\s+/g, ' ')),
  ];
}

function textsInCode(code: string): readonly string[] {
  const texts: string[] = [];
  const visit = (node: ts.Node, property: string): void => {
    if (ts.isImportDeclaration(node) || ts.isTypeNode(node)) return;
    // `new Error('…')` is for whoever writes code.
    if (ts.isNewExpression(node) && isCalled(node.expression, 'Error')) return;
    if (isComparison(node)) return;
    if (ts.isCallExpression(node)) {
      if (node.expression.kind === ts.SyntaxKind.ImportKeyword) return;
      const { expression, arguments: values } = node;
      // Agents read what a tool does, and in English.
      if (/^offerToAgents$|\btools\.offer$/.test(expression.getText())) return;
      if (isOption(node)) {
        // `text('More', 'Title')`: what it starts with, and not what the studio calls it.
        if (isTextOption(node) && values[0]) pushAll(values[0]);
        return;
      }
      // `this.texts.text(isNew ? 'New' : 'Used', { … })`
      if (ts.isPropertyAccessExpression(expression) && values[0]) {
        const { expression: owner, name } = expression;
        if (name.text === 'text' && /texts$/i.test(owner.getText())) {
          pushAll(values[0]);
          return;
        }
      }
    }
    if (ts.isPropertyAssignment(node)) {
      const name = node.name.getText().replaceAll(/['"]/g, '');
      if (name === 'template' && ts.isStringLiteralLike(node.initializer))
        texts.push(...textsInTemplate(node.initializer.text));
      if (!FOR_CODE.test(name)) visit(node.initializer, name);
      return;
    }
    if (ts.isStringLiteralLike(node)) {
      const parts = partsOf(node.text, property);
      texts.push(...parts.filter((part) => isForPeople(part, property)));
      return;
    }
    ts.forEachChild(node, (child) => visit(child, property));
  };
  const pushAll = (node: ts.Node): void => {
    if (ts.isStringLiteralLike(node)) {
      texts.push(...partsOf(node.text).filter((part) => !isName(part)));
      return;
    }
    if (isComparison(node)) return;
    if (ts.isCallExpression(node)) return visit(node, '');
    ts.forEachChild(node, pushAll);
  };
  const file = ts.createSourceFile('x.ts', code, ts.ScriptTarget.Latest, true);
  visit(file, '');
  return texts;
}

/** The ways to say what can be chosen about a widget, from `core/configuration`. */
const OPTIONS = [
  'anyNumber',
  'choice',
  'listOf',
  'oneOf',
  'wholeNumber',
  'yesNo',
];
const TEXT_OPTIONS = ['heading', 'text', 'texts'];

const isCalled = (node: ts.Expression, name: string) =>
  ts.isIdentifier(node) && node.text === name;
const isTextOption = ({ expression }: ts.CallExpression) =>
  TEXT_OPTIONS.some((name) => isCalled(expression, name));
const isOption = (call: ts.CallExpression) =>
  isTextOption(call) || OPTIONS.some((name) => isCalled(call.expression, name));

/** `status === 'Open'`: nobody reads that. */
const isComparison = (node: ts.Node) =>
  ts.isBinaryExpression(node) &&
  (node.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken ||
    node.operatorToken.kind === ts.SyntaxKind.ExclamationEqualsEqualsToken);

/**
 * What a plan includes stands in one text, and so does a row of a table, but
 * people read them, and languages have them, piece by piece.
 */
function partsOf(text: string, property = ''): readonly string[] {
  if (property === 'includes') return text.split(/;\s*/);
  return text.includes(' | ')
    ? text.split('|').map((part) => part.trim())
    : [text];
}

/** Such as the name of a field, an icon, or a job: `bag.add`. */
const isName = (text: string) => /^[a-z\d_-][\w./-]*$/.test(text);

/** Every browser knows how to say these in any language. */
const UNITS = new Set([...Intl.supportedValuesOf('unit'), 'money', 'number']);

function isForPeople(text: string, property: string): boolean {
  if (property === 'unit') return !UNITS.has(text);
  return FOR_PEOPLE.test(property)
    ? !isName(text)
    : /^[“‘{]?\p{Lu}(?=.*\p{Ll}{2})[\s\S]*\s\S/u.test(text);
}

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

const STRING = String.raw`'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"`;

/** Without the ones something is only compared with, or looked up by. */
function stringsIn(expression: string): readonly string[] {
  const strings = new RegExp(`([=!]==?\\s*|\\[\\s*)?(${STRING})`, 'g');
  return [...expression.matchAll(strings)]
    .filter(([, comparedWith]) => !comparedWith)
    .map(([, , text]) => text.slice(1, -1).replaceAll(/\\(.)/g, '$1'));
}
