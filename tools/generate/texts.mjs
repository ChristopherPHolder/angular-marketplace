/**
 * Lists every English text people read in the generated code, one file per area
 * in `texts/`, so a check can say which ones a language is missing:
 *
 *   { "visitors": { "Ask the seller": "questions/widget-ask-a-question" }, "studio": { … } }
 *
 * The value says where a text is used first. What the studio's forms ask comes
 * apart, because only people who run a market read it.
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../..', import.meta.url));

/** @param areas names of folders in `libs/`, such as `listing` */
export function writeTexts(areas) {
  const folder = join(root, 'tools/generate/texts');
  mkdirSync(folder, { recursive: true });
  for (const area of areas) {
    if (!existsSync(join(root, 'libs', area))) continue;
    writeFileSync(
      join(folder, `${area}.json`),
      `${JSON.stringify(textsOf(area), null, 2)}\n`,
    );
  }
}

function textsOf(area) {
  const found = { visitors: new Map(), studio: new Map() };
  const folder = join(root, 'libs', area);
  const files = readdirSync(folder, { recursive: true })
    .filter((file) => /\.(ts|html)$/.test(file))
    .filter((file) => !/\.spec\.ts$|(^|\/)(node_modules|testing)\//.test(file))
    .sort();
  for (const file of files) {
    const code = readFileSync(join(folder, file), 'utf8');
    const texts = file.endsWith('.html')
      ? textsInTemplate(code)
      : textsIn(code);
    const readers = /-settings(\/|\.ts$)/.test(file)
      ? found.studio
      : found.visitors;
    const [library] = file.split('/src/');
    for (const text of texts) {
      if (!readers.has(text)) readers.set(text, library);
    }
  }
  const sorted = (all, without) =>
    Object.fromEntries(
      [...all]
        .filter(([text]) => !without?.has(text))
        .sort(([one], [other]) => (one < other ? -1 : 1)),
    );
  return {
    visitors: sorted(found.visitors),
    studio: sorted(found.studio, found.visitors),
  };
}

/** Attributes whose component looks the text up itself. */
const SPOKEN = /^(heading|intro|label|message|submitLabel|title|text|hint)$/;

function textsInTemplate(template) {
  const texts = [];
  const expressions = [
    ...template.matchAll(/\{\{([\s\S]*?)\}\}/g),
    ...template.matchAll(/="([^"]*)"/g),
    ...template.matchAll(/@(?:if|let|for|switch)\b([^{;]*)/g),
  ].map(([, expression]) => expression);
  for (const expression of expressions) {
    for (const [before] of expression.matchAll(/[\s\S]*?\|\s*text\b/g)) {
      // A text can be one of two, but not what decides between them.
      for (const { 1: said, index } of before.matchAll(
        /'((?:[^'\\]|\\.)*)'/g,
      )) {
        const decides = /[=!]==?\s*$/.test(before.slice(0, index));
        if (!decides) texts.push(said.replaceAll("\\'", "'"));
      }
    }
  }
  // A unit is a text too, but not the sign of a currency.
  for (const [, unit] of template.matchAll(/\|\s*amount:\s*'([^']+)'/g)) {
    if (unit !== 'money') texts.push(unit);
  }
  for (const [, attributes] of template.matchAll(
    /<core-[\w-]+((?:\s+[^\s=>]+(?:="[^"]*")?)*)/g,
  )) {
    for (const [, name, said] of attributes.matchAll(
      /\s([a-zA-Z]+)="([^"]*)"/g,
    )) {
      if (SPOKEN.test(name)) texts.push(said);
    }
  }
  return texts.filter((text) => /\p{L}{2}/u.test(text));
}

/** What the value of such a property says is for people. */
const FOR_PEOPLE =
  /^(answer|by|done|empty|heading|help|hint|label|message|name|note|partLabel|placeholder|says|submit|submitLabel|text|title|valueLabel|what|why|work)$/i;
/** These hold names of other things, also when they look like words. */
const FOR_CODE =
  /^(attribute|design|icon|kind|link|path|page|selector|sort|status|styles|template|tone|type|value|whenEmpty)$/;

function textsIn(code) {
  const source = ts.createSourceFile(
    'x.ts',
    code,
    ts.ScriptTarget.Latest,
    true,
  );
  const texts = [];
  const visit = (node, key) => {
    if (ts.isImportDeclaration(node) || ts.isTypeNode(node)) return;
    // `new Error('…')` is for whoever writes code.
    if (ts.isNewExpression(node) && node.expression.getText() === 'Error')
      return;
    if (ts.isPropertyAssignment(node)) {
      const name = node.name.getText().replace(/['"]/g, '');
      if (name === 'template') {
        texts.push(...textsInTemplate(node.initializer.text ?? ''));
      }
      if (!FOR_CODE.test(name)) visit(node.initializer, name);
      return;
    }
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      // What is in a plan stands in one text, but is shown point by point.
      const parts = key === 'includes' ? node.text.split(/;\s*/) : [node.text];
      texts.push(...parts.filter((part) => isForPeople(part, key)));
      return;
    }
    ts.forEachChild(node, (child) => visit(child, key));
  };
  visit(source);
  return texts;
}

const isForPeople = (text, key = '') =>
  /\p{L}{2}/u.test(text) &&
  (key === 'unit'
    ? !['money', 'number'].includes(text)
    : FOR_PEOPLE.test(key)
      ? !/^[a-z]\S*$/.test(text)
      : /^[“‘{]?\p{Lu}[\s\S]*\s\S/u.test(text));
