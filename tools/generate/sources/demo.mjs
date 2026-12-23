/** Writes `sources/demo/<entity>` from `demo-entities.mjs` and the entity's own description. */
import { entityOf } from '../entities.mjs';
import { pascal } from '../names.mjs';
import { DEMO_ENTITIES } from './demo-entities.mjs';

const NOTHING = {
  number: '0',
  percentage: '0',
  rating: '0',
  flag: 'false',
  list: '[]',
  record: '{}',
  items: '[]',
  pictures: '[]',
  money: 'demo.money(0)',
  date: 'demo.at(0)',
};

const without = (type, names) =>
  names.length
    ? `Omit<${type}, ${names.map((name) => `'${name}'`).join(' | ')}>`
    : type;
const literal = (value) => JSON.stringify(value);

export function demoEntityFiles(name) {
  const entity = entityOf(name);
  const own = DEMO_ENTITIES[name];
  if (!own) throw new Error(`Nothing in demo-entities.mjs about ${name}`);
  const {
    typeName,
    plural,
    variable = entity.propertyName,
    fields,
    statuses,
    label,
  } = entity;
  const many = pascal(plural);
  const {
    settle = {},
    begin = {},
    from = [],
    types = [],
    uses = [],
    imports = [],
  } = own;
  const model = `@marketplace/entities/${name}/model`;
  const connection = '@marketplace/sources/demo/connection';

  const references = fields.filter(({ kind }) => kind === 'reference');
  const computed = Object.entries(settle)
    .filter(([field, code]) => !code.includes(`item.${field}`))
    .map(([field]) => field);
  const missing = [
    ...references.map(({ nameField }) => nameField),
    ...computed,
  ];
  const record = missing.length ? `${typeName}Record` : typeName;

  const nameOf = ({ name: id, nameField, entity: kind, optional }) =>
    `${nameField}: ${optional ? `item.${id} ? demo.nameOf('${kind}', item.${id}) : undefined` : `demo.nameOf('${kind}', item.${id})`}`;
  const nested = fields
    .filter(
      ({ kind, fields: inner = [] }) =>
        kind === 'items' && inner.some((one) => one.kind === 'reference'),
    )
    .map(({ name: field, fields: inner, optional }) => {
      const names = inner.filter((one) => one.kind === 'reference');
      return `${field}: item.${field}${optional ? '?' : ''}.map((one) => ({ ...one, ${names.map((one) => nameOf(one).replaceAll('item.', 'one.')).join(', ')} }))`;
    });
  const added = [
    ...references.map(nameOf),
    ...nested,
    ...Object.entries(settle).map(([field, code]) =>
      code === field ? field : `${field}: ${code}`,
    ),
  ];

  const defaults = fields
    .filter(
      ({ system, optional, name: field }) =>
        // One that may be missing still starts with what `begin` says.
        system && (!optional || field in begin) && !missing.includes(field),
    )
    .map(({ name: field, kind }) => {
      const code = begin[field] ?? NOTHING[kind];
      if (!code)
        throw new Error(
          `${name}.${field}: say in \`begin\` what a new one starts with`,
        );
      return `${field}: ${code}`;
    });
  if (statuses)
    defaults.unshift(`status: ${begin.status ?? `'${statuses[0].value}'`}`);
  const knowsNumber = defaults.some((code) => /\bnumber\b/.test(code));
  const title = `${entity.propertyName}Title`;
  const touched = fields.find((field) => field.name === 'updatedAt');
  const make = `make${many}`;
  const usesChance = own.make.includes('chance');
  const usesCount = /\bcount\(/.test(own.make);
  const canBecome = `can${typeName}Become`;

  const world = [
    ...(usesChance || own.before?.includes('Chance') ? ['type Chance'] : []),
    ...from,
  ];
  const makeFile = `import type { DemoStart } from '${connection}';
${world.length ? `import { ${world.join(', ')} } from '@marketplace/sources/made-up/world';` : ''}
import type { ${typeName} } from '${model}';
${types.join('\n')}

${
  missing.length
    ? `/** Without what is worked out each time: names${computed.length ? ' and sums' : ''} that follow from the rest. */
export type ${record} = ${without(typeName, missing)};
`
    : ''
}
${own.before ?? ''}

/** ${entity.labelMany} on the first day, the same ones every time the server starts. */
export function ${make}(demo: DemoStart${usesChance ? ', chance: Chance' : ''}): readonly ${record}[] {
  ${own.make}
}
${
  usesCount
    ? `
const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));`
    : ''
}
`;

  const source = `create${pascal('demo')}${typeName}Source`;
  const createFile = `import type { MarketConfiguration } from '@marketplace/core/configuration/util';
${own.refuses ? `import { ApiError } from '@marketplace/core/api/util';` : ''}
import { DemoConnection, demoSource } from '${connection}';
import type { ${typeName}Source } from '@marketplace/entities/${name}/contract';
import { ${[typeName, `${typeName}Draft`, ...(statuses ? [canBecome] : []), title, `select${many}`, ...uses].join(', ')} } from '${model}';
${imports.join('\n')}
import { ${[...(missing.length ? [record] : []), make, ...(own.shares ?? [])].join(', ')} } from './make-${plural}';

${own.top ?? ''}

/** ${entity.labelMany} that live in memory. What people change stays until the server stops. */
export function ${source}(
  market: MarketConfiguration,
  connection: DemoConnection,
): ${typeName}Source {
  const demo = connection.market(market);
  ${own.helpers && !own.helpers.includes('table') ? own.helpers : ''}
  const settle = (item: ${record}): ${typeName} => ${
    own.settleBefore
      ? `{ ${own.settleBefore}
    return { ...item, ${added.join(', ')} }; }`
      : added.length
        ? `({ ...item, ${added.join(', ')} })`
        : 'item'
  };
  const table = demo.table<${typeName}>('${name}', ${title}, ${usesChance ? '(start, chance)' : '(start)'} =>
    ${make}(start${usesChance ? ', chance' : ''}).map(settle));
  ${own.helpers?.includes('table') ? own.helpers : ''}

  return demoSource<${typeName}, ${typeName}Draft, ${record}>({
    label: '${label.toLowerCase()}',
    table,
    select: select${many},
    begin: (draft, id) => ${
      knowsNumber
        ? `{ const number = Number(id.slice('demo:'.length));
      return { ${defaults.join(', ')}, ...draft, id }; }`
        : `({ ${[...defaults, '...draft', 'id'].join(', ')} })`
    },
    settle,
    ${touched ? 'touch: (item) => ({ ...item, updatedAt: demo.at(0) }),' : ''}
    ${own.refuses ? `check: (draft) => { ${own.refuses} },` : ''}
    ${statuses ? `canBecome: ${canBecome},` : ''}
    ${own.problem ? `problem: (after${/\bbefore\b/.test(own.problem) ? ', before' : ''}) => ${own.problem},` : ''}
    ${own.made ? `made: (${variable}) => { ${own.made} },` : ''}
  });
}
`;

  return {
    'index.ts': `export * from './lib/create-demo-${name}-source';\n`,
    [`lib/make-${plural}.ts`]: makeFile,
    [`lib/create-demo-${name}-source.ts`]: createFile,
    [`lib/create-demo-${name}-source.spec.ts`]: specFile({
      entity,
      own,
      source,
      references,
      touched,
    }),
  };
}

const KNOWN_NAMES = {
  'user demo:1': 'Ada Field',
  'user demo:2': 'Milo Brandt',
  'user demo:3': 'Noor Vale',
  'seller demo:1': 'Harbour Supply',
};

function specFile({ entity, own, source, references }) {
  const { name, typeName, labelMany, statuses } = entity;
  const { draft, expects = {}, few } = own;
  // What the tests call of the model, besides what they are told to.
  const testUses = [
    ...new Set([...(own.uses ?? []), ...(own.testUses ?? [])]),
  ].filter((one) => new RegExp(`\\b${one}\\b`).test(own.tests ?? ''));
  const start = statuses?.find(
    ({ value }) =>
      value === (own.begin?.status?.replaceAll("'", '') ?? statuses[0].value),
  );
  const refused = statuses?.find(
    ({ value }) => value !== start.value && !start.next.includes(value),
  );
  const known = references
    .map(({ name: id, nameField, entity: kind }) => [
      nameField,
      KNOWN_NAMES[`${kind} ${draft[id]}`],
    ])
    .filter(([, value]) => value);
  const wanted = {
    ...(start && { status: start.value }),
    ...Object.fromEntries(known),
    ...expects,
  };
  const [field, before] =
    Object.entries(draft).find(
      ([key, value]) =>
        typeof value === 'string' &&
        entity.fields.find(
          (one) =>
            one.name === key &&
            (one.kind === 'text' || one.kind === 'long-text'),
        ),
    ) ??
    Object.entries(draft).find(([, value]) => typeof value === 'number') ??
    [];
  const change = field
    ? { [field]: typeof before === 'number' ? before + 1 : `${before} again` }
    : undefined;
  return `import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import type { ${typeName}Draft } from '@marketplace/entities/${name}/model';
${testUses.length ? `import { ${testUses.join(', ')} } from '@marketplace/entities/${name}/model';` : ''}
import { fixedClock } from '@marketplace/toolkit/testing';
import { ${source} } from './create-demo-${name}-source';

const harbour = mergeConfiguration({
  market: 'harbour',
  name: 'Harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        { name: 'gears', label: 'Gears', type: 'number', required: true },
        { name: 'frame', label: 'Frame', type: 'single-choice', options: ['Steel', 'Aluminium', 'Carbon'] },
      ],
    },
  },
});
const draft: ${typeName}Draft = ${literal(draft)};

describe(${source}, () => {
  it('has ${labelMany.toLowerCase()} from the start, each with an id of its own', async () => {
    const { items, total } = await setup().list({ pageSize: 200 });

    expect(total).toBeGreaterThanOrEqual(${few ? 5 : 60});
    expect(total).toBeLessThanOrEqual(200);
    expect(new Set(items.map(({ id }) => id)).size).toBe(total);
  });
${
  references.length
    ? `
  it('only mentions what exists', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    // Something unknown would be shown by its id.
    const names = items.flatMap((item) => [${references.map(({ nameField }) => `item.${nameField}`).join(', ')}]);
    expect(names.filter((name) => name?.startsWith('demo:'))).toEqual([]);
  });
`
    : ''
}
  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const found = await setup().find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('keeps a new one and fills in the rest', async () => {
    const source = setup();

    const made = await source.create(draft);

    expect(made).toMatchObject(${literal(wanted)});
    expect(await source.find([made.id])).toEqual([made]);
  });
${
  change
    ? `
  it('keeps what was changed, in this market only', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const here = ${source}(harbour, connection);
    const elsewhere = ${source}({ ...harbour, market: 'pier' }, connection);
    const { id } = await here.create(draft);

    await here.change(id, ${literal(change)});

    expect(await here.find([id])).toMatchObject([${literal(change)}]);
    expect(await elsewhere.find([id])).toEqual([]);
  });
`
    : ''
}${
    refused
      ? `
  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: '${refused.value}' })).rejects.toMatchObject({ status: 409 });
  });
`
      : ''
  }
  it('forgets what was removed', async () => {
    const source = setup();

    await source.remove('demo:1');

    await expect(source.remove('demo:1')).rejects.toMatchObject({ status: 404 });
  });
${own.tests ?? ''}
});

function setup() {
  return ${source}(harbour, createDemoConnection({ now: fixedClock().now }));
}
`;
}
