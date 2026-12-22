/**
 * The tests of one library, from its description:
 *
 *   attribute  what its attribute has besides a name, label and type
 *   shows      [value, text, changes to the attribute?] on the page of a listing
 *   hides      values that make no sense, so nothing is shown
 *   short      [place, value, text, changes?], such as ['CardLabel', …]
 *   now        the moment the tests take place, when that matters
 *   tests      [name, code]; `$Filter` stands for the name of that component
 *
 * Surfaces bring `tests` of their own along.
 */
const SURFACES =
  /\$(Display|CardLabel|Filter|FormInput|ComparisonCell|TableCell|Settings)\b/g;

const IMPORTS = {
  '@angular/core': ['Type', 'inputBinding', 'outputBinding', 'signal'],
  '@angular/core/testing': ['TestBed'],
  '@testing-library/dom': ['fireEvent', 'screen', 'within'],
  '@testing-library/user-event': ['userEvent'],
  '@marketplace/core/catalog/util': ['AttributeDefinition'],
  '@marketplace/core/configuration/testing': ['useMarket'],
};

export function specOf(field, surfaces) {
  const { shows = [], hides = [], short = [] } = field;
  const blocks = [];
  if (shows.length) blocks.push(showsTest(shows));
  if (hides.length) blocks.push(hidesTest(shows[0], hides));
  if (short.length) blocks.push(shortTest(short));
  const tests = [
    ...(field.tests ?? []),
    ...surfaces.flatMap(({ tests = [] }) => tests),
  ];
  blocks.push(...tests.map(([name, code]) => testOf(name, code)));

  if (field.now) {
    blocks.unshift(`
beforeEach(() => {
  vi.useFakeTimers({ now: new Date('${field.now}'), toFake: ['Date'] });
});

afterEach(() => {
  vi.useRealTimers();
});`);
  }

  const helpers = [];
  const all = blocks.join('\n');
  if (/\bshow\(/.test(all)) helpers.push(SHOW);
  if (/\bedit\(/.test(all)) helpers.push(EDIT);
  const attribute = JSON.stringify({
    name: field.slug,
    label: field.label,
    type: field.slug,
    ...field.attribute,
  });
  const body = `
const attribute: AttributeDefinition = ${attribute};

describe('fields/${field.slug}', () => {
${blocks.join('\n\n')}

${helpers.join('\n\n')}
});`.replace(SURFACES, `${field.pascal}$1`);
  return `${importsOf(field, surfaces, body)}\n${body}\n`;
}

const testOf = (name, code) =>
  `it(${JSON.stringify(name)}, async () => {\n${code}\n});`;

const js = (value) =>
  value === undefined
    ? 'undefined'
    : typeof value === 'string' && value.startsWith('=')
      ? value.slice(1)
      : JSON.stringify(value);
const row = (values) => `[${values.map(js).join(', ')}]`;

function showsTest(shows) {
  const changes = shows.some(([, , changes]) => changes);
  const rows = shows.map(([value, text, change]) =>
    row(changes ? [value, text, change ?? {}] : [value, text]),
  );
  return `
it.each([${rows.join(',\n')}])('writes %j as %j', async (value, text${changes ? ', changes' : ''}) => {
  const { read } = show($Display, value${changes ? ', changes' : ''});

  await expect.poll(read).toBe(text);
});`;
}

function hidesTest([value, text, changes], hides) {
  return `
it.each([${hides.map((value) => row([value])).join(', ')}])('shows nothing instead of %j', async (wrong) => {
  const { read, value } = show($Display, ${js(value)}${changes ? `, ${js(changes)}` : ''});
  await expect.poll(read).toBe(${js(text)});

  value.set(wrong);

  await expect.poll(read).toBe('');
});`;
}

function shortTest(short) {
  const changes = short.some(([, , , changes]) => changes);
  const rows = short.map(
    ([place, value, text, change]) =>
      `[${[
        `'${place.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`).trim()}'`,
        `$${place}`,
        js(value),
        js(text),
        ...(changes ? [js(change ?? {})] : []),
      ].join(', ')}]`,
  );
  return `
it.each([${rows.join(',\n')}])('fits into a %s, and leaves it empty without a value', async (_, component, start, text${changes ? ', changes' : ''}) => {
  const { read, value } = show(component, start${changes ? ', changes' : ''});
  await expect.poll(read).toBe(text);

  value.set({ unexpected: true });

  await expect.poll(read).toBe('');
});`;
}

const SHOW = `
function show(
  component: Type<unknown>,
  start: unknown,
  changes: Partial<AttributeDefinition> = {},
) {
  const value = signal(start);
  const { nativeElement } = TestBed.createComponent(component, {
    bindings: [
      inputBinding('attribute', () => ({ ...attribute, ...changes })),
      inputBinding('value', value),
    ],
  });
  const element = nativeElement as HTMLElement;
  return {
    value,
    read: () => element.textContent.replace(/\\s+/g, ' ').trim(),
  };
}`;

const EDIT = `
/** Hands every change back in, as a form does. */
function edit(
  component: Type<unknown>,
  start?: unknown,
  changes: Partial<AttributeDefinition> = {},
) {
  const value = signal(start);
  const changed = vi.fn();
  TestBed.createComponent(component, {
    bindings: [
      inputBinding('attribute', () => ({ ...attribute, ...changes })),
      inputBinding('value', value),
      outputBinding('valueChange', (next) => {
        value.set(next);
        changed(next);
      }),
    ],
  });
  return changed;
}`;

function importsOf(field, surfaces, body) {
  const lines = Object.entries(IMPORTS).flatMap(([module, names]) => {
    const used = names.filter((name) => new RegExp(`\\b${name}\\b`).test(body));
    return used.length
      ? [`import { ${used.join(', ')} } from '${module}';`]
      : [];
  });
  const model = field.exports.filter((name) =>
    new RegExp(`\\b${name}\\(`).test(body),
  );
  if (model.length) {
    lines.push(`import { ${model.join(', ')} } from './${field.slug}';`);
  }
  for (const { slug, pascal } of surfaces) {
    const name = `${field.pascal}${pascal}`;
    if (new RegExp(`\\b${name}\\b`).test(body)) {
      const file = `${field.slug}-${slug}`;
      lines.push(`import { ${name} } from './${file}/${file}';`);
    }
  }
  return lines.join('\n');
}
