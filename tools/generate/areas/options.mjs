/** What a market can choose about a widget: its interface, its defaults and what the studio asks. */
import { camel, pascal, sentence } from '../names.mjs';
import { comment, plain } from './code.mjs';

const option = (kind) => (name, label, value, more) => ({
  name,
  label,
  kind,
  value,
  ...more,
});
export const text = option('text');
export const long = option('long');
export const number = (name, label, value, min, max, more) => ({
  name,
  label,
  kind: 'number',
  value,
  min,
  max,
  ...more,
});
export const flag = option('flag');
export const choice = (name, label, value, choices, more) => ({
  name,
  label,
  kind: 'choice',
  value,
  choices,
  ...more,
});
/** Several texts, written one per line. */
export const lines = option('lines');
/**
 * Several things with the same fields, written one per line as `Title | Text`.
 * @param fields such as `{ title: 'text', price: 'number', isNew: 'flag' }`
 * @param rows a list of values for each
 */
export const items = (name, label, type, fields, rows, more) => ({
  name,
  label,
  kind: 'items',
  type,
  fields,
  value: rows.map((row) =>
    Object.fromEntries(
      Object.keys(fields)
        .map((field, index) => [field, row[index]])
        .filter(([, value]) => value !== undefined),
    ),
  ),
  ...more,
});

const TYPES = {
  text: 'string',
  long: 'string',
  number: 'number',
  flag: 'boolean',
  lines: 'readonly string[]',
};
const typeOf = (one) =>
  one.kind === 'items'
    ? `readonly ${one.type}[]`
    : one.kind === 'choice'
      ? one.choices.map((name) => `'${name}'`).join(' | ')
      : TYPES[one.kind];

export const quote = (value) => JSON.stringify(value);
/** A value the way code writes it. */
export const literal = (value) =>
  JSON.stringify(value, null, 1).replace(/"(\w+)":/g, '$1:');

/** `read<Widget>Options()`, with the types and defaults it needs. */
export function optionsPart(name, options) {
  const upper = constant(name);
  const interfaces = options
    .filter(({ kind, declared }) => kind === 'items' && !declared)
    .map(
      ({
        type,
        fields,
        about,
      }) => `${about ? comment(about) : ''}export interface ${type} {
${Object.entries(fields)
  .map(([field, kind]) => {
    const [, plainKind, optional] = /^(\w+)(\?)?$/.exec(kind);
    return `  readonly ${field}${optional ?? ''}: ${TYPES[plainKind]};`;
  })
  .join('\n')}
}`,
    );
  const limited = options.filter(
    ({ kind, min }) => kind === 'number' && min !== undefined,
  );
  const code = `${interfaces.join('\n\n')}

/** What a market can choose about this widget. */
export interface ${name}Options {
${options
  .map(
    (one) =>
      `${one.doc ? `  /** ${one.doc} */\n` : ''}  readonly ${one.name}: ${typeOf(one)};`,
  )
  .join('\n')}
}

export const ${upper}_DEFAULTS: ${name}Options = ${literal(
    Object.fromEntries(options.map(({ name, value }) => [name, value])),
  )};

/** Fills the gaps${limited.length ? ', and keeps numbers within what makes sense' : ''}. */
export function read${name}Options(
  options: Partial<${name}Options> = {},
): ${name}Options {
  ${
    limited.length
      ? `const chosen = { ...${upper}_DEFAULTS, ...options };
  return {
    ...chosen,
    ${limited
      .map(
        ({ name, min, max }) =>
          `${name}: Math.min(${max}, Math.max(${min}, chosen.${name})),`,
      )
      .join('\n    ')}
  };`
      : `return { ...${upper}_DEFAULTS, ...options };`
  }
}
`;
  return plain(`${name}Options`, code, {
    types: [`${name}Options`],
    isPrivate: true,
  });
}

export const constant = (name) =>
  name.replace(/([a-z\d])([A-Z])/g, '$1_$2').toUpperCase();

/** What the studio asks about the options, as data: one form shows them all. */
export function settingsPart(name, heading, options) {
  const field = (one) => {
    const base = `name: '${one.name}', label: ${quote(one.label)}`;
    switch (one.kind) {
      case 'number':
        return `{ ${base}, type: 'number'${one.min === undefined ? '' : `, min: ${one.min}, max: ${one.max}`}${one.unit ? `, unit: '${one.unit}'` : ''} }`;
      case 'flag':
        return `{ ${base}, type: 'yes-no' }`;
      case 'choice':
        return `{ ${base}, type: 'choice', options: toOptions(${quote(one.choices)}) }`;
      case 'items':
        return `{ ${base}, type: 'rows', columns: [${Object.entries(one.fields).map(column).join(', ')}] }`;
      case 'lines':
        return `{ ${base}, type: 'long-text', help: 'One per line' }`;
      case 'long':
        return `{ ${base}, type: 'long-text' }`;
      default:
        return `{ ${base}, type: 'text' }`;
    }
  };
  return plain(
    `${name}Settings`,
    `/** What the studio asks about ${heading}. */
export const ${camel(name)}Settings = widgetSettings(read${name}Options, [
  ${options.map(field).join(',\n  ')},
]);`,
  );
}

/** One thing about each of the `items`. */
function column([name, kind]) {
  const type = kind.replace('?', '');
  return `{ name: '${name}', label: ${quote(sentence(words(name)))}, type: '${COLUMN_TYPES[type] ?? type}'${kind.endsWith('?') ? '' : ', required: true'}${type === 'lines' ? ', isList: true' : ''} }`;
}

const COLUMN_TYPES = { flag: 'yes-no', long: 'text', lines: 'text' };

/** `isPopular` is asked as “Popular”. */
const words = (name) =>
  name
    .replace(/^is(?=[A-Z])/, '')
    .replace(/([A-Z])/g, ' $1')
    .trim()
    .toLowerCase();

export { camel, pascal };
