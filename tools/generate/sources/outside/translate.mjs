/**
 * Works out, for each kind of thing in another system, which of its fields is
 * which of ours. Everything generated about it starts from this.
 */
import { entityOf } from '../../entities.mjs';
import { pascal } from '../../names.mjs';
import { FORMATS } from './formats.mjs';

const words = (name) =>
  name
    .replace(/([A-Z])/g, ' $1')
    .toLowerCase()
    .split(/[\s-]+/);
const CASES = {
  snake: (name) => words(name).join('_'),
  camel: (name) => name,
  pascal: (name) => name[0].toUpperCase() + name.slice(1),
  upper: (name) => words(name).join('_').toUpperCase(),
};
const VALUES = {
  snake: (value) => value.replaceAll('-', '_'),
  upper: (value) => value.replaceAll('-', '_').toUpperCase(),
  camel: (value) => value.replace(/-(.)/g, (_, letter) => letter.toUpperCase()),
  pascal,
};

const MOMENT = '2026-03-09T00:00:00.000Z';
const PICTURE = {
  src: '/pictures/7.jpg',
  alt: 'From the front',
  width: 960,
  height: 720,
};
/** Some only send where a picture is. */
const pictureOf = (format) =>
  format === 'address' ? { ...PICTURE, alt: '' } : PICTURE;

/** @returns [{ ours, theirs, type, read(x), write(x), sample, foreign, system, optional, … }] */
export function describeResource(system, resource) {
  const entity = entityOf(resource.entity);
  const { style, provides } = system;
  const { renames = {}, as = {}, unknown = {}, values = {} } = resource;
  const nameIt = CASES[style.names];
  const wordIt = VALUES[style.words ?? 'snake'];

  const formatOf = (field) => {
    if (as[field.name]) return as[field.name];
    return {
      money: style.money,
      date: style.date,
      flag: style.flag,
      picture: style.picture,
      attributes: style.attributes,
      coordinates: style.coordinates,
      percentage: style.percentage,
      number: style.number,
      rating: style.number,
    }[field.kind];
  };

  const describe = (field, path = '') => {
    const key = path + field.name;
    const theirs = renames[key] ?? nameIt(field.name);
    const base = {
      ours: field.name,
      theirs,
      kind: field.kind,
      optional: field.optional,
      system: field.system,
      field,
      key,
    };
    const plain = (type, sample) => ({
      ...base,
      type,
      read: (x) => x,
      write: (x) => x,
      sample,
      foreign: sample,
    });
    const format = (name, sample, isMany) => {
      const { type, from, to, sample: turn } = FORMATS[name];
      const many = (fn) => (x) => (fn ? `${x}.map(${fn})` : x);
      const one = (fn) => (x) => (fn ? `${fn}(${x})` : x);
      const wrap = isMany ? many : one;
      return {
        ...base,
        format: name,
        type: isMany ? `readonly ${type}[]` : type,
        read: wrap(from),
        write: wrap(to),
        uses: [from, to].filter(Boolean),
        sample,
        foreign: isMany ? sample.map(turn) : turn(sample),
      };
    };
    const { examples = ['Something'], range = [1, 9] } = field;
    const number = field.kind === 'percentage' ? 20 : range[0] + 1;
    switch (field.kind) {
      case 'text':
      case 'long-text':
        return formatOf(field)
          ? format(formatOf(field), examples[0])
          : plain('string', examples[0]);
      case 'number':
      case 'rating':
      case 'percentage': {
        const chosen = formatOf(field);
        const sample = field.kind === 'rating' ? 4 : number;
        return chosen ? format(chosen, sample) : plain('number', sample);
      }
      case 'money':
        return format(formatOf(field), { amount: 129.5, currency: 'EUR' });
      case 'date':
        return format(formatOf(field), MOMENT);
      case 'flag':
        return formatOf(field)
          ? format(formatOf(field), true)
          : plain('boolean', true);
      case 'picture':
        return format(formatOf(field), pictureOf(formatOf(field)));
      case 'pictures':
        return style.pictures
          ? {
              ...base,
              type: 'string',
              format: 'address',
              formats: ['piped', 'address'],
              uses: ['fromPiped', 'toPiped', 'fromAddress', 'toAddress'],
              read: (x) => `fromPiped(${x}).map(fromAddress)`,
              write: (x) => `toPiped(${x}.map(toAddress))`,
              sample: [pictureOf('address')],
              foreign: PICTURE.src,
            }
          : format(style.picture, [pictureOf(style.picture)], true);
      case 'attributes':
        return format(formatOf(field), { gears: 7, frame: 'Steel' });
      case 'coordinates':
        return format(formatOf(field), { latitude: 44.12, longitude: -30.21 });
      case 'list': {
        const own = field.entity && provides.includes(field.entity);
        const sample = field.entity
          ? [own ? `${system.name}:7` : 'demo:7']
          : examples.slice(0, 2);
        if (own) {
          return {
            ...base,
            type: 'readonly string[]',
            uses: ['fromOwnId', 'toOwnId'],
            read: (x) => `${x}.map(fromOwnId)`,
            write: (x) => `${x}.map(toOwnId)`,
            sample,
            foreign: ['7'],
          };
        }
        return style.list
          ? format(style.list, sample)
          : plain('readonly string[]', sample);
      }
      case 'reference': {
        const own = provides.includes(field.entity);
        const reference = own
          ? {
              ...base,
              type: 'string',
              uses: ['fromOwnId', 'toOwnId'],
              read: (x) => `fromOwnId(${x})`,
              write: (x) => `toOwnId(${x})`,
              sample: `${system.name}:7`,
              foreign: '7',
            }
          : plain('string', 'demo:7');
        const nameKey = path + field.nameField;
        return [
          { ...reference, own, reference: field.entity },
          {
            ...plain('string', 'A name'),
            ours: field.nameField,
            theirs: renames[nameKey] ?? nameIt(field.nameField),
            system: !path,
            nameOf: field,
            own,
            key: nameKey,
            kind: 'name',
          },
        ];
      }
      case 'choice': {
        const constant = `${words(field.name).join('_').toUpperCase()}_WORDS`;
        const theirWords = Object.fromEntries(
          field.options.map(({ value }) => [
            value,
            values[key]?.[value] ?? wordIt(value),
          ]),
        );
        const [first, second = first] = field.options;
        return {
          ...base,
          type: 'string',
          words: theirWords,
          constant,
          uses: ['ourWord'],
          read: (x) => `ourWord(${constant}, ${x}, '${first.value}')`,
          write: (x) => `${constant}[${x}]`,
          sample: second.value,
          foreign: theirWords[second.value],
        };
      }
      case 'object':
      case 'items': {
        const isMany = field.kind === 'items';
        const inner = field.fields
          .flatMap((one) => describe(one, `${field.name}.`))
          .filter(({ key: innerKey }) => !(innerKey in unknown));
        const type = `${resource.record}${pascal(field.name).replace(/s$/, '')}`;
        const literal = (side) =>
          Object.fromEntries(
            inner.map((one) => [
              side === 'sample' ? one.ours : one.theirs,
              one[side],
            ]),
          );
        const each = (side) => (x) => {
          const parts = inner.map((one) =>
            side === 'read'
              ? `${one.ours}: ${reading(one, 'one')}`
              : `${one.theirs}: ${writing(one, 'one')}`,
          );
          return isMany
            ? `${x}.map((one) => ({ ${parts.join(', ')} }))`
            : `((one) => ({ ${parts.join(', ')} }))(${x})`;
        };
        if (style.object === 'json') {
          return {
            ...base,
            inner,
            innerType: type,
            type: 'string',
            uses: [type, ...inner.flatMap(({ uses = [] }) => uses)],
            read: (x) =>
              each('read')(
                `(JSON.parse(${x}) as ${isMany ? `readonly ${type}[]` : type})`,
              ),
            write: (x) => `JSON.stringify(${each('write')(x)})`,
            sample: isMany ? [literal('sample')] : literal('sample'),
            foreign: JSON.stringify(
              isMany ? [literal('foreign')] : literal('foreign'),
            ),
          };
        }
        return {
          ...base,
          inner,
          innerType: type,
          type: isMany ? `readonly ${type}[]` : type,
          uses: inner.flatMap(({ uses = [] }) => uses),
          read: each('read'),
          write: each('write'),
          sample: isMany ? [literal('sample')] : literal('sample'),
          foreign: isMany ? [literal('foreign')] : literal('foreign'),
        };
      }
      default:
        throw new Error(`No way to translate a ${field.kind}`);
    }
  };

  const status = entity.statuses && {
    name: 'status',
    label: 'Status',
    kind: 'choice',
    options: entity.statuses,
  };
  const all = [...(status ? [status] : []), ...entity.fields].flatMap((field) =>
    describe(field),
  );
  const fields = all.filter(
    ({ ours, nameOf }) =>
      !(ours in unknown) && !(nameOf && nameOf.name in unknown),
  );
  const missing = all.filter(
    (one) => !fields.includes(one) && !one.optional && !one.nameOf?.optional,
  );
  for (const { ours } of missing) {
    if (!unknown[ours])
      throw new Error(
        `${system.name} ${resource.entity}.${ours}: say in \`unknown\` what it is`,
      );
  }
  const twice = fields
    .map(({ theirs }) => theirs)
    .filter((name, at, names) => names.indexOf(name) !== at);
  if (twice.length)
    throw new Error(`${system.name} ${resource.path} has ${twice} twice`);
  return { entity, fields, missing, unknown };
}

const isOptional = ({ optional, nameOf }) => optional || nameOf?.optional;

/** Their field as ours. They say \`null\` for what isn't there. */
export const reading = (field, from) => {
  const x = `${from}.${field.theirs}`;
  if (!isOptional(field)) return field.read(x);
  const read = field.read(x);
  return read === x
    ? `${x} ?? undefined`
    : `${x} === null ? undefined : ${read}`;
};
/** Our field as theirs. */
export const writing = (field, from) => {
  const x = `${from}.${field.ours}`;
  if (!isOptional(field)) return field.write(x);
  const written = field.write(x);
  return written === x
    ? `${x} ?? null`
    : `${x} === undefined ? null : ${written}`;
};
/** What the ids of one of their kinds start with, by our name for it. */
export const prefixOf = ({ resources }, entity) =>
  resources.find((one) => one.entity === entity)?.prefix ?? '';
export const typeOf = (field) =>
  isOptional(field) ? `${field.type} | null` : field.type;
