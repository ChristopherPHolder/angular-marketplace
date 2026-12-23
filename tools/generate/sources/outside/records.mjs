/** What another system keeps: its types, and what is in it on the first day. */
import { pascal } from '../../names.mjs';
import { FORMATS } from './formats.mjs';
import { describeResource, prefixOf, typeOf } from './translate.mjs';

const PICKS = {
  user: 'world.somebody(chance).id',
  seller: 'chance.pick(world.sellers).id',
  listing: 'chance.pick(world.listings).id',
  category: 'chance.pick(world.categories).id',
  order: 'chance.pick(world.orders).id',
  address: 'chance.pick(world.addresses).id',
  promotion: 'chance.pick(world.promotions).id',
  conversation: 'chance.pick(world.conversations).id',
  market: "'demo:1'",
  client: "'demo:1'",
};
const literal = (value) => JSON.stringify(value);

/** Something believable for a field nobody says anything special about, in our terms. */
function anything(field) {
  const {
    kind,
    field: {
      examples = ['Something'],
      range = [1, 9],
      days = [-60, 0],
      count = 2,
    } = {},
  } = field;
  switch (kind) {
    case 'text':
    case 'long-text':
      return `chance.pick(${literal(examples)})`;
    case 'number':
    case 'percentage':
      return `chance.between(${range[0]}, ${Math.min(range[1], 100_000)})`;
    case 'rating':
      return `chance.between(${range[0] * 10}, ${range[1] * 10}) / 10`;
    case 'money':
      return `money(chance.between(${range[0]}, ${range[1]}))`;
    case 'date':
      return days[1] <= 0
        ? `at(-chance.mostlyLow(${-days[1]}, ${-days[0]}))`
        : `at(chance.between(${days[0]}, ${days[1]}))`;
    case 'flag':
      return 'chance.happens(0.6)';
    case 'list':
      return `chance.some(${literal(examples)}, ${Math.min(count, 2)})`;
    case 'pictures':
      return '[]';
    default:
      throw new Error(`Say in \`seed\` what ${field.key} is`);
  }
}

export function recordsFile(system, resource) {
  const {
    record,
    path,
    seed = {},
    weights = {},
    over = '60',
    item,
    before = '',
    fresh = {},
    idOf,
    about,
  } = resource;
  const { entity, fields } = describeResource(system, resource);
  const many = pascal(path);
  const cannotMake =
    (resource.cannot ?? []).includes('create') &&
    (resource.cannot ?? []).includes('change');

  /** Their ids count like the world's, only the beginning is different. */
  const theirId = (own, expression, target) => {
    if (!own) return expression;
    const prefix = prefixOf(system, target);
    return prefix
      ? `\`${prefix}\${ownNumber(${expression})}\``
      : `ownNumber(${expression})`;
  };
  const references = fields.filter(({ reference }) => reference);
  const constants = references.map((one) => {
    const pick = seed[one.ours] ?? PICKS[one.reference];
    if (!pick) throw new Error(`Say in \`seed\` what ${one.key} is`);
    return `const ${one.ours} = ${one.field.optional && !seed[one.ours] ? `chance.happens(0.5) ? ${pick} : undefined` : pick};`;
  });
  const wordsOf = (field) => {
    const wanted = weights[field.ours];
    if (seed[field.ours]) return seed[field.ours];
    if (!wanted)
      return `chance.pick(${literal([...new Set(Object.values(field.words))])})`;
    return `chance.weighted({ ${Object.entries(wanted)
      .map(([ours, weight]) => `'${field.words[ours]}': ${weight}`)
      .join(', ')} })`;
  };
  const seedOf = (field) => {
    const { ours, nameOf, reference, own } = field;
    if (reference)
      return field.field.optional
        ? `${ours} ? ${theirId(own, ours, reference)} : null`
        : theirId(own, ours, reference);
    if (nameOf) {
      const name = `(world.nameOf('${nameOf.entity}', ${nameOf.name}) ?? '')`;
      return nameOf.optional ? `${nameOf.name} ? ${name} : null` : name;
    }
    if (field.words) return wordsOf(field);
    if (seed[ours]?.startsWith('undefined')) return 'null';
    if (seed[ours] !== undefined) {
      return field.optional && /undefined|\?/.test(seed[ours])
        ? `optional(${seed[ours]}, (it) => ${field.write('it')})`
        : field.write(seed[ours]);
    }
    if (field.optional && field.kind.startsWith('picture')) return 'null';
    if (field.optional)
      return `chance.happens(0.6) ? ${field.write(anything(field))} : null`;
    return field.write(anything(field));
  };

  const system_ = fields.filter((one) => one.system);
  const NOTHING = {
    number: '0',
    percentage: '0',
    rating: '0',
    flag: 'false',
    list: '[]',
    pictures: '[]',
    money: 'money(0)',
    date: 'at(0)',
    text: "''",
  };
  const freshOf = (field) => {
    const { ours, nameOf, own } = field;
    if (fresh[ours] !== undefined) return field.write(fresh[ours]);
    if (nameOf) {
      const id = `input.${fields.find((one) => one.ours === nameOf.name).theirs}`;
      const name = own
        ? `world.nameOf('${nameOf.entity}', \`demo:\${numberIn(${id})}\`) ?? ${id}`
        : `world.nameOf('${nameOf.entity}', ${id}) ?? ${id}`;
      return nameOf.optional ? `${id} ? (${name}) : null` : name;
    }
    if (field.optional) return 'null';
    return field.write(NOTHING[field.kind]);
  };

  const inner = fields.filter((one) => one.inner);
  const id = idOf ?? `String(index + 1)`;
  const isCount = /^\d+$/.test(over);
  const variable = item ?? '_';
  const code = `${inner
    .map(
      (one) => `export interface ${one.innerType} {
${one.inner.map((part) => `  readonly ${part.theirs}: ${typeOf(part)};`).join('\n')}
}
`,
    )
    .join('\n')}
/** ${about} */
export interface ${record} {
  readonly id: string;
${fields.map((field) => `  readonly ${field.theirs}: ${typeOf(field)};`).join('\n')}
}
${
  cannotMake
    ? ''
    : `
/** What can be said about one. The rest is up to them. */
export type ${record}Input = Omit<${record}, ${['id', ...system_.map(({ theirs }) => theirs)].map((name) => `'${name}'`).join(' | ')}>;
`
}
${resource.constants ?? ''}
/** What is there on the first day. */
export function first${many}({ BOOK }: Book): readonly ${record}[] {
  return ${isCount ? `Array.from({ length: ${over} }, (_, index) => index)` : over}.map((${variable}, index) => {
    ${before}
    ${constants.join('\n    ')}
    return {
      id: ${id},
      ${fields.map((field) => `${field.theirs}: ${seedOf(field)}`).join(',\n      ')},
    };
  });
}
${
  cannotMake
    ? ''
    : `
/** Fills in what they add themselves when somebody makes one. */
export function new${record}(input: ${record}Input, id: string, { BOOK2 }: Book): ${record} {
  ${resource.freshBefore ?? ''}
  return { ${[...system_.map((field) => `${field.theirs}: ${freshOf(field)}`), '...input', 'id'].join(', ')} };
}
`
}`;
  const [firstPart, secondPart = ''] = code.split('/** Fills in what they add');
  const known = ['world', 'chance', 'at', 'money'];
  const used = (part) =>
    known.filter((name) =>
      new RegExp(`\\b${name}\\b`).test(
        part.slice(part.indexOf('{ BOOK }: Book)')),
      ),
    );
  const usedLater = known.filter((name) =>
    new RegExp(`\\b${name}[.(]`).test(secondPart),
  );
  let done = code
    .replace(
      '{ BOOK }: Book',
      `{ ${used(firstPart.slice(firstPart.indexOf('export function first'))).join(', ')} }: Book`,
    )
    .replace(
      ', { BOOK2 }: Book',
      usedLater.length ? `, { ${usedLater.join(', ')} }: Book` : '',
    );
  if (!/\bindex\b/.test(done.slice(done.indexOf('index) => {') + 12)))
    done = done.replace(/, index\) => \{/, ') => {');
  const formats = [
    ...new Set([...done.matchAll(/\b(to[A-Z]\w+)\b/g)].map(([name]) => name)),
  ].filter(
    (name) =>
      name === 'toOwnId' ||
      Object.values(FORMATS).some(({ to }) => to === name),
  );
  const types = [
    ...new Set(
      fields
        .flatMap((one) => [one, ...(one.inner ?? [])])
        .flatMap(
          ({ type }) =>
            type.match(
              /\b(Cents|Minor|Decimal|Image|Spec|Point|Position|Localized)\b/g,
            ) ?? [],
        ),
    ),
  ];
  const helpers = ['ownNumber', 'numberIn', 'optional'].filter((name) =>
    new RegExp(`\\b${name}\\(`).test(done),
  );
  const demo = [...(resource.demo ?? [])];
  return {
    code: `${demo.length ? `import { ${demo.join(', ')} } from '@marketplace/sources/made-up/world';` : ''}
import type { Book } from './book';
${(resource.types ?? []).join('\n')}
${helpers.length ? `import { ${helpers.join(', ')} } from './book';` : ''}
${formats.length + types.length ? `import { ${[...types, ...formats].join(', ')} } from './formats';` : ''}
${done}`,
    fields,
    entity,
    cannotMake,
    readsBook: usedLater.length > 0,
  };
}

/** What every record of the first day is made from. */
export function bookFile({ name, ownWorld }) {
  return `import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import { Chance, World, makeWorld } from '@marketplace/sources/made-up/world';
import type { Money } from '@marketplace/toolkit/money';

/** One market, as the demo tells it. */
export interface Book {
  readonly world: World;
  readonly chance: Chance;
  /** So many days from now, or before now. */
  readonly at: (days: number) => string;
  readonly money: (amount: number) => Money;
}

/**
 * One for each list, with a chance of its own. So what is in a list doesn't depend on
 * which one somebody asks for first, or on when that is.
 */
export type Books = (list: string, now?: Date) => Book;

${
  ownWorld
    ? `/** The same people as in the rest of the demo, but other listings. */`
    : `/** The same people, listings and orders as in the rest of the demo, so what is said here is about them. */`
}
export function openBooks(market: MarketConfiguration, firstDay: Date): Books {
  const world = makeWorld(${ownWorld ? `{ ...market, market: \`\${market.market}/${name}\` }` : 'market'}, firstDay);
  return (list, now = firstDay) => ({
    world,
    chance: new Chance(\`\${market.market}/${name}/\${list}\`),
    at: (days) => new Date(now.getTime() + days * 86_400_000).toISOString(),
    money: (amount) => ({ amount: Math.round(amount * 100) / 100, currency: market.currency }),
  });
}

/** \`12\` for \`demo:12\` */
export const ownNumber = (id: string): string => id.replace('demo:', '');
/** \`12\` for \`prod_12\` */
export const numberIn = (id: string): string => id.replace(/\\D/g, '');

/** They write \`null\` where nothing is known. */
export function optional<T, R>(value: T | undefined, write: (value: T) => R): R | null {
  return value === undefined ? null : write(value);
}
`;
}
