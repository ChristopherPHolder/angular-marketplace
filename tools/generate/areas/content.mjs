/** Reads what `content/*.txt` says about domains and their pages. */
import { readdirSync, readFileSync } from 'node:fs';
import { slug } from '../names.mjs';

const folder = new URL('./content/', import.meta.url);
const lines = readdirSync(folder)
  .filter((name) => name.endsWith('.txt'))
  .sort()
  .flatMap((name) => readFileSync(new URL(name, folder), 'utf8').split('\n'));

/** Words that can't be the name of a variable: "For" and "With" are columns people write. */
const RESERVED =
  /^(await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|false|finally|for|function|if|import|in|instanceof|let|new|null|package|private|protected|public|return|static|super|switch|this|throw|true|try|typeof|var|void|while|with|yield)$/;

const SMALL =
  /^(a|an|the|of|to|in|on|at|it|is|and|or|my|your|you|with|for|do|does|what|how)$/;

export const DOMAINS = new Map();

let domain;
let page;
for (const line of lines) {
  if (!line.trim()) continue;
  if (line.startsWith('# ')) {
    const [path, entity, verbs, purpose] = cells(line.slice(2));
    domain = {
      path,
      entity: entity === '-' ? undefined : entity,
      verbs: verbs ? verbs.split(',') : [],
      purpose,
      pages: new Map(),
    };
    DOMAINS.set(path, domain);
  } else if (line.startsWith('  ')) {
    readDetail(page, line.trim());
  } else {
    page = readPage(line);
    domain.pages.set(slug(page.name), page);
  }
}

function readPage(line) {
  const [head, ...rest] = cells(line);
  const words = head.split(' ');
  const isPlain = (word) => !/^[@+=]|^[a-zA-Z]+=/.test(word);
  const name = words.filter(isPlain).join(' ');
  const marks = words.filter((word) => !isPlain(word));
  const entity = marks.find((mark) => mark.startsWith('@'))?.slice(1);
  const base = Object.fromEntries(
    marks
      .filter((mark) => /^[a-zA-Z]+=/.test(mark))
      .map((mark) => mark.split('=')),
  );
  const found = {
    name,
    entity,
    base,
    intro: rest.at(-1),
    examples: [],
    steps: [],
    notes: [],
  };
  if (rest[0]?.startsWith('rows ')) {
    found.columns = fieldsOf(rest[0].slice('rows '.length));
  } else if (rest.length > 1) {
    const [does, submit, done] = rest;
    found.does = /^[+=]/.test(does)
      ? does[0] === '+'
        ? 'create'
        : 'change'
      : does;
    if (/^[+=]/.test(does)) found.entity = does.slice(1);
    Object.assign(found, { submit, done });
  }
  return found;
}

function readDetail(page, line) {
  if (line.startsWith('* ')) {
    const at = line.indexOf(': ');
    page.notes.push({ heading: line.slice(2, at), text: line.slice(at + 2) });
  } else if (page.columns) {
    page.examples.push(cells(line));
  } else {
    const at = line.indexOf(': ');
    page.steps.push({
      name: line.slice(0, at),
      fields: fieldsOf(line.slice(at + 2)),
    });
  }
}

function cells(line) {
  return line.split(/\s\|(?=\s)/).map((cell) => cell.trim());
}

/** `Day!~date; How many~number 1-8` */
export function fieldsOf(text) {
  return text.split(';').map((one) => {
    const [head, kind = 'text'] = one.trim().split('~');
    const [type, ...more] = kind.split(' ');
    const detail = more.join(' ');
    const label = head.replace(/!$/, '').trim();
    const field = {
      name: nameOf(label),
      label,
      type,
      required: head.trim().endsWith('!'),
    };
    if (type === 'number' && detail) {
      const [, min, max] = /^(-?[\d.]+)-(-?[\d.]+)$/.exec(detail);
      Object.assign(field, { min: Number(min), max: Number(max) });
    }
    if (/^choice/.test(type)) field.choices = detail.split('/');
    return field;
  });
}

/** `How many people` → `manyPeople` */
export function nameOf(label) {
  const words = label
    .normalize('NFD')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ');
  const telling = words.filter((word) => !SMALL.test(word));
  const [first, ...others] = (telling.length ? telling : words).slice(0, 3);
  const name =
    first +
    others.map((word) => word[0].toUpperCase() + word.slice(1)).join('');
  return /^\d/.test(name) || RESERVED.test(name)
    ? `answer${name[0].toUpperCase()}${name.slice(1)}`
    : name;
}
