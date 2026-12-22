/** Small tables: written by the seller as an attribute of a listing, or by the market as an option of the widget. */
import { camel, pascal } from '../../names.mjs';
import { plain } from '../code.mjs';
import { items, literal, quote, text } from '../options.mjs';
import { about } from './about.mjs';

/** How a cell is read and shown, by its kind. */
const KINDS = {
  text: {
    type: 'string',
    option: 'text',
    show: (value, { translated }) =>
      translated ? `{{ ${value} | text }}` : `{{ ${value} }}`,
  },
  day: {
    type: 'string',
    option: 'text',
    show: (value) =>
      `<time [attr.datetime]="${value}">{{ ${value} | date }}</time>`,
  },
  number: {
    type: 'number',
    option: 'number',
    read: (cell) => `Number(${cell})`,
    show: (value, { unit }) =>
      `{{ ${value} | number }}${unit ? ` {{ '${unit}' | text }}` : ''}`,
  },
  money: {
    type: 'number',
    option: 'number',
    read: (cell) => `Number(${cell})`,
    show: (value) => `{{ { amount: ${value}, currency: currency() } | money }}`,
  },
  yes: {
    type: 'boolean',
    option: 'flag',
    read: (cell) => `${cell} === 'yes'`,
    show: (value) => `{{ (${value} ? 'Yes' : 'No') | text }}`,
  },
};

const cellsOf = (row) => row.split('|').map((cell) => cell.trim());

/**
 * @param type what one row is called in code, such as `ServiceRecord`
 * @param columns `day:Day:day|what:Work|distance:Distance:number:km`, as
 *   `name:label:kind:unit`
 */
export function tableOf(type, columns, { translated = false } = {}) {
  const all = columns.split('|').map((column) => {
    const [name, label, kind = 'text', unit] = column.trim().split(':');
    if (!KINDS[kind]) throw new Error(`No cells of kind ${kind}`);
    return { name, label, kind, unit, ...KINDS[kind] };
  });
  const find = (name) => {
    const column = all.find((one) => one.name === name);
    if (!column) throw new Error(`${type} has no ${name}`);
    return column;
  };
  return {
    type,
    columns: all,
    names: all.map(({ name }) => name),
    declaration: `export interface ${type} {
${all.map((one) => `  readonly ${one.name}: ${one.type};`).join('\n')}
}`,
    /** Code that turns an attribute into rows. */
    read: (value) =>
      `rowsIn(${value}).map(([${all.map(({ name }) => `${name} = ''`).join(', ')}]): ${type} => ({ ${all
        .map(({ name, read }) => (read ? `${name}: ${read(name)}` : name))
        .join(', ')} }))`,
    /** One cell in a template, by its name. */
    show: (name, row = 'row') =>
      find(name).show(`${row}.${name}`, { ...find(name), translated }),
    label: (name) => find(name).label,
    has: (name) => all.some((one) => one.name === name),
    /** The values of one written row. */
    values: (row) =>
      cellsOf(row).map((cell, index) =>
        all[index].option === 'number'
          ? Number(cell)
          : all[index].option === 'flag'
            ? cell === 'yes'
            : cell,
      ),
  };
}

export const NOTHING_SAID = 'The seller hasn’t said anything about this yet';

/**
 * The rows a widget shows, wherever they come from: an `attribute` of the
 * listing the page is about (`{ name, label }`), or an option of the widget.
 *
 * @param say.columns see `tableOf()`
 * @param say.feed `(at) => ({ base, members, rowDoc })` for rows that are worked
 *   out from something else: `members` declares them under `name`
 * @param say.rows how they are written, and the example of an attribute
 * @param name of the rows in code, such as `steps`
 */
export function rowsFrom(at, say, name, suffix) {
  const { attribute, rows, columns } = say;
  const table = tableOf(`${at.name}${suffix}`, columns, {
    translated: !attribute,
  });
  const written = table.names.map((_, index) => cellsOf(rows[0])[index] ?? '');
  const firstText = table.columns.findIndex(({ kind }) => kind === 'text');
  const common = {
    table,
    inputs: [{ name, type: `readonly ${table.type}[]`, value: `${name}()` }],
    proof: quote(written[firstText]),
    attributes: attributesOf(say),
  };
  if (say.feed) {
    const { base, members, rowDoc } = say.feed(at);
    return {
      ...common,
      base,
      options: [],
      parts: [
        plain(table.type, `/** ${rowDoc} */\n${table.declaration}`, {
          isPrivate: true,
        }),
      ],
      members,
      value: `this.${name}()`,
    };
  }
  if (!attribute) {
    return {
      ...common,
      base: { mount: {}, testing: [], resources: [], inputs: [] },
      options: [
        items(
          name,
          say.rowsLabel ?? pascal(name).replace(/([a-z])([A-Z])/g, '$1 $2'),
          table.type,
          Object.fromEntries(
            table.columns.map((column) => [column.name, column.option]),
          ),
          rows.map(table.values),
          { about: say.rowDoc ?? 'One line in the studio.' },
        ),
      ],
      parts: [],
      members: '',
      inputs: [{ ...common.inputs[0], value: `options.${name}` }],
      value: `this.options.${name}`,
    };
  }
  const base = about(at, 'listing', {
    with: `attributes: { ${quote(attribute.name)}: ${literal(rows)} }`,
    without: 'attributes: {}',
    isEmpty: `!${name}().length`,
    empty: say.empty ?? NOTHING_SAID,
  });
  return {
    ...common,
    base,
    options: [
      text('attribute', 'Attribute that holds the rows', attribute.name),
    ],
    parts: [
      plain(
        table.type,
        `/** ${say.rowDoc ?? 'One line, as the seller wrote it down.'} */\n${table.declaration}`,
        { isPrivate: true },
      ),
    ],
    members: `  protected readonly ${name} = computed(() =>
    this.listing.hasValue()
      ? ${table.read('this.listing.value()?.attributes[this.options.attribute]')}
      : [],
  );`,
    value: `this.${name}()`,
  };
}

/** What the catalog has to ask about for the rows to be there. */
export const attributesOf = ({ attribute, rows, columns }) =>
  attribute
    ? [
        {
          name: attribute.name,
          label: attribute.label,
          type: 'tags',
          example: rows,
          help: `One per line: ${columns
            .split('|')
            .map((column) => column.split(':')[1])
            .join(' | ')}`,
        },
      ]
    : [];

export { camel };
