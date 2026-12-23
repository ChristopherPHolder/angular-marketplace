/** Writes `sources/<system>/<entity>`: their things in our terms, and back. */
import { pascal } from '../../names.mjs';
import { describeResource, reading, writing } from './translate.mjs';

const literal = (value) => JSON.stringify(value);

const lower = (name) => name[0].toLowerCase() + name.slice(1);

export function adapterFiles(system, resource) {
  const { entity, fields, missing, unknown } = describeResource(
    system,
    resource,
  );
  const { name: source } = system;
  const { path, record, cannot = [] } = resource;
  const {
    name,
    typeName,
    propertyName,
    variable = propertyName,
    plural,
    statuses,
    label,
    labelMany,
  } = entity;
  const canMake = !cannot.includes('create');
  const canChange = !cannot.includes('change');
  const writes = canMake || canChange;
  const connection = `@marketplace/sources/${source}/connection`;
  const model = `@marketplace/entities/${name}/model`;
  const many = pascal(plural);

  const written = fields.filter((one) => !one.system);
  const status = fields.find(({ ours }) => ours === 'status');
  const words = fields.filter((one) => one.words);
  const uses = new Set(['fromOwnId']);
  for (const one of fields) {
    const all = [...new Set(one.uses ?? [])];
    for (const name of all) {
      if (/^to/.test(name) ? writes && written.includes(one) : true)
        uses.add(name);
    }
  }
  const fixed = missing.map(({ ours }) => `${ours}: ${unknown[ours]}`);
  const constants = words.map(
    ({ constant, words: theirs, ours }) =>
      `const ${constant}: Readonly<Record<${typeName}['${ours}'], string>> = ${literal(theirs)};`,
  );
  const writeOne = (one) =>
    one === status
      ? `${one.theirs}: ${one.constant}[${variable}.status ?? '${statuses[0].value}']`
      : `${one.theirs}: ${writing(one, variable)}`;
  const translate = `import { ${[record, ...(writes ? [`${record}Input`] : []), ...uses].join(', ')} } from '${connection}';
import type { ${typeName}${writes ? `, ${typeName}Draft` : ''} } from '${model}';

${constants.length ? `/** What they call it. */\n${constants.join('\n')}` : ''}

/** ${resource.about} As ${/^[aeio]/i.test(label) ? 'an' : 'a'} ${label.toLowerCase()} of ours. */
export function to${typeName}(${lower(record)}: ${record}): ${typeName} {
  return {
    id: fromOwnId(${lower(record)}.id),
    ${[...fields.map((one) => `${one.ours}: ${reading(one, lower(record))}`)].join(',\n    ')},
    ${fixed.length ? `// They don't know these.\n    ${fixed.join(',\n    ')},` : ''}
  };
}
${
  writes
    ? `
export function from${typeName}(${variable}: ${typeName}Draft): ${record}Input {
  return {
    ${written.map(writeOne).join(',\n    ')},
  };
}
`
    : ''
}`;

  const make = `create${pascal(source)}${typeName}Source`;
  const canBecome = `can${typeName}Become`;
  const refused = [
    ['create', !canMake],
    ['change', !canChange],
    ['remove', cannot.includes('remove')],
  ].filter(([, is]) => is);
  const verbs = { create: 'make', change: 'change', remove: 'remove' };
  const refusal = (verb) => `${verb}: () => refuse('${verbs[verb]}')`;
  const create = `import { ${refused.length || canChange ? 'ApiError' : ''} } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { ${typeName}Source } from '@marketplace/entities/${name}/contract';
import { ${[canChange && statuses ? canBecome : '', `select${many}`].filter(Boolean).join(', ')} } from '${model}';
import { ${pascal(source)}Connection, toOwnId } from '${connection}';
import { ${writes ? `from${typeName}, ` : ''}to${typeName} } from './to-${name}';

/** ${labelMany} from ${system.what}.${resource.note ? ` ${resource.note}` : ''} */
export function ${make}(
  market: MarketConfiguration,
  connection: ${pascal(source)}Connection,
): ${typeName}Source {
  const account = connection.account(market);
  return {
    ${cannot.length ? `cannot: ${literal(cannot)},` : ''}
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) => select${many}((await account.all('${path}')).map(to${typeName}), request),
    async find(ids) {
      const found = await Promise.all(ids.map((id) => account.one('${path}', toOwnId(id))));
      return found.filter((one) => one !== undefined).map(to${typeName});
    },
    ${[
      canMake
        ? `create: async (draft) => to${typeName}(await account.create('${path}', from${typeName}(draft)))`
        : refusal('create'),
      canChange
        ? `async change(id, changes) {
      const theirs = await account.one('${path}', toOwnId(id));
      if (!theirs) throw new ApiError(404, \`There is no ${label.toLowerCase()} \${id}\`);
      const before = to${typeName}(theirs);
      ${
        statuses
          ? `if (changes.status && !${canBecome}(before, changes.status)) {
        throw new ApiError(409, \`This ${label.toLowerCase()} is \${before.status} and can't become \${changes.status}\`);
      }`
          : ''
      }
      return to${typeName}(await account.change('${path}', theirs.id, from${typeName}({ ...before, ...changes })));
    }`
        : refusal('change'),
      cannot.includes('remove')
        ? refusal('remove')
        : `remove: (id) => account.remove('${path}', toOwnId(id))`,
    ].join(',\n    ')},
  };
}
${
  refused.length
    ? `
async function refuse(what: string): Promise<never> {
  throw new ApiError(405, \`Nobody can \${what} ${labelMany.toLowerCase()} in ${system.what} from here\`);
}
`
    : ''
}`;

  const sample = Object.fromEntries([
    ['id', '7'],
    ...fields.map((one) => [one.theirs, one.foreign]),
  ]);
  const ours = Object.fromEntries([
    ['id', `${source}:7`],
    ...fields.map((one) => [one.ours, one.sample]),
  ]);
  const back = Object.fromEntries(
    written.map((one) => [one.theirs, one.foreign]),
  );
  const start =
    canMake &&
    canChange &&
    statuses?.find(({ value }) => value === ours.status);
  const impossible =
    start &&
    statuses.find((one) => one !== start && !start.next.includes(one.value));
  const change = Object.entries(ours).find(([key, value]) => {
    const field = written.find((one) => one.ours === key);
    return (
      field &&
      ['text', 'long-text'].includes(field.kind) &&
      typeof value === 'string'
    );
  });
  /** What they fill in themselves with the moment somebody makes one. */
  const dated = fields.find(
    ({ ours: name, kind, system: isTheirs, optional }) =>
      kind === 'date' &&
      isTheirs &&
      !optional &&
      (resource.fresh?.[name] ?? 'at(0)') === 'at(0)',
  );
  /** What our own test data needs besides, where they don't know it. */
  const added = (all) =>
    all.length
      ? `{ ...ours, ${all.map(({ ours: key }) => `${key}: ${unknown[key]}`).join(', ')} }`
      : 'ours';
  const spec = `import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { create${pascal(source)}Connection } from '${connection}';
import { fixedClock } from '@marketplace/toolkit/testing';
import { ${make} } from './create-${source}-${name}-source';
import { ${writes ? `from${typeName}, ` : ''}to${typeName} } from './to-${name}';

const theirs = ${literal(sample)}${words.length || fields.some(({ type }) => /'/.test(type)) || JSON.stringify(sample).includes('[') ? ' as const' : ''};
const ours = ${literal(ours)} as const;

describe(to${typeName}, () => {
  it('says in our terms what they say in theirs', () => {
    expect(to${typeName}(theirs)).toEqual(${added(missing)});
  });
${
  words.length
    ? `
  it('copes with a word it never heard', () => {
    expect(to${typeName}({ ...theirs, ${words[0].theirs}: 'brand-new' }).${words[0].ours}).toBe('${words[0].field.options[0].value}');
  });
`
    : ''
}});
${
  writes
    ? `
describe(from${typeName}, () => {
  it('leaves out what they decide themselves', () => {
    expect(from${typeName}(${added(missing.filter((one) => !one.system && !one.nameOf))})).toEqual(${literal(back)});
  });
});
`
    : ''
}
describe(${make}, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(items.filter(({ id }) => !id.startsWith('${source}:'))).toEqual([]);
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const { items: [first, second] } = await source.list();

    const found = await source.find([second.id, '${source}:nothing', first.id]);

    expect(found).toEqual([second, first]);
  });
${
  canMake
    ? `
  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create(${literal(draftOf(ours, written, missing, unknown))});

    expect(made.id).toMatch(/^${source}:/);
    expect(await source.find([made.id])).toEqual([made]);
  });
`
    : ''
}${
    canMake && dated
      ? `
  it('dates a new one today, however long the server runs already', async () => {
    const clock = fixedClock();
    const source = setup(clock.now);
    clock.advance({ days: 3 });

    const { ${dated.ours} } = await source.create(${literal(draftOf(ours, written, missing, unknown))});

    expect(${dated.ours}).toBe('2026-03-12T${['day', 'dotted'].includes(dated.format) ? '00' : '12'}:00:00.000Z');
  });
`
      : ''
  }${
    canChange && change
      ? `
  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const { items: [before] } = await source.list();

    await source.change(before.id, { ${change[0]}: 'Something else' });

    expect(await source.find([before.id])).toEqual([{ ...before, ${change[0]}: 'Something else' }]);
  });
`
      : ''
  }${
    impossible
      ? `
  it('refuses a step that makes no sense', async () => {
    const source = setup();
    const { id } = await source.create(${literal(draftOf(ours, written, missing, unknown))});

    await expect(source.change(id, { status: '${impossible.value}' })).rejects.toMatchObject({ status: 409 });
  });
`
      : ''
  }${
    refused.length
      ? `
  it('says what it can’t do, and refuses it', async () => {
    const source = setup();

    expect(source.cannot).toEqual(${literal(cannot)});
    await expect(source.${refused[0][0]}(${refused[0][0] === 'create' ? `${literal(draftOf(ours, written, missing, unknown, true))}` : refused[0][0] === 'change' ? `'${source}:1', {}` : `'${source}:1'`})).rejects.toMatchObject({ status: 405 });
  });
`
      : ''
  }});

function setup(${canMake && dated ? 'now = fixedClock().now' : ''}) {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: { label: 'Bicycle', attributes: [{ name: 'gears', label: 'Gears', type: 'number', required: true }] },
    },
  });
  return ${make}(harbour, create${pascal(source)}Connection({ now${canMake && dated ? '' : ': fixedClock().now'} }));
}
`;
  return {
    'index.ts': `export * from './lib/create-${source}-${name}-source';\n`,
    [`lib/to-${name}.ts`]: translate,
    [`lib/create-${source}-${name}-source.ts`]: create.replace(
      "import {  } from '@marketplace/core/api/util';\n",
      '',
    ),
    [`lib/create-${source}-${name}-source.spec.ts`]: spec,
  };

  function draftOf(all, writable, notThere, known) {
    const draft = Object.fromEntries(
      writable.map((one) => [one.ours, all[one.ours]]),
    );
    for (const one of notThere) {
      if (one.system || one.nameOf) continue;
      draft[one.ours] = evaluate(known[one.ours]);
    }
    return draft;
  }
}

/** Only constants stand there: a text, a number, a list or yes and no. */
const evaluate = (code) => JSON.parse(code.replace(/'/g, '"'));
