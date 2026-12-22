/** What a market can choose about a widget: its interface, its defaults and the studio's form. */
import { camel, pascal } from '../names.mjs';
import { comment, component, plain } from './code.mjs';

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

/** The studio's form for the options. Lists are written one per line. */
export function settingsPart(name, heading, options) {
  const lists = options.filter(
    ({ kind }) => kind === 'items' || kind === 'lines',
  );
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
        return `{ ${base}, type: 'long-text', help: ${quote(
          `One per line: ${Object.keys(one.fields)
            .map((key) => words(key))
            .join(' | ')}`,
        )} }`;
      case 'lines':
        return `{ ${base}, type: 'long-text', help: 'One per line' }`;
      case 'long':
        return `{ ${base}, type: 'long-text' }`;
      default:
        return `{ ${base}, type: 'text' }`;
    }
  };
  const readLine = (one) => {
    const keys = Object.entries(one.fields);
    return `const [${keys.map(([key]) => `${key} = ''`).join(', ')}] = splitLine(line);
      return { ${keys
        .map(([key, kind]) => {
          const isOptional = kind.endsWith('?');
          switch (kind.replace('?', '')) {
            case 'number':
              return isOptional
                ? `...(${key} && { ${key}: Number(${key}) })`
                : `${key}: Number(${key})`;
            case 'flag':
              return `${key}: ${key} === 'yes'`;
            case 'lines':
              return `${key}: ${key}.split(';').map((part) => part.trim())`;
            default:
              return isOptional ? `...(${key} && { ${key} })` : key;
          }
        })
        .join(', ')} };`;
  };
  const writeLine = (one) =>
    `[${Object.entries(one.fields)
      .map(([key, kind]) => {
        const plainKind = kind.replace('?', '');
        if (plainKind === 'flag') return `item.${key} ? 'yes' : 'no'`;
        if (plainKind === 'lines') return `item.${key}.join('; ')`;
        return `item.${key}`;
      })
      .join(', ')}].join(' | ')`;
  const written = lists.length
    ? `const options = read${name}Options(this.options());
    return {
      ...options,
      ${lists
        .map((one) =>
          one.kind === 'lines'
            ? `${one.name}: options.${one.name}.join('\\n'),`
            : `${one.name}: options.${one.name}.map((item) => ${writeLine(one)}).join('\\n'),`,
        )
        .join('\n      ')}
    };`
    : '';
  const usesSplit = lists.some(({ kind }) => kind === 'items');
  const before = `const SCHEMA: FormSchema = {
  fields: [
    ${options.map(field).join(',\n    ')},
  ],
};
${
  lists.length
    ? `
const linesOf = (value: unknown) =>
  String(value)
    .split('\\n')
    .map((line) => line.trim())
    .filter(Boolean);
`
    : ''
}${usesSplit ? `const splitLine = (line: string) => line.split('|').map((part) => part.trim());\n` : ''}`;
  return component({
    name: `${name}Settings`,
    doc: `The studio's form for ${heading}.`,
    before,
    template: `<core-schema-form
  [schema]="schema"
  [value]="values()"
  submitLabel="Use these settings"
  (submitted)="save($event)"
/>`,
    members: `  readonly options = input<Partial<${name}Options>>({});
  readonly optionsChange = output<Partial<${name}Options>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => ${
    lists.length
      ? `{
    ${written}
  }`
      : `({ ...read${name}Options(this.options()) })`
  });

  protected save(values: FormValues): void {
    ${
      lists.length
        ? `this.optionsChange.emit({
      ...values,
      ${lists
        .map((one) =>
          one.kind === 'lines'
            ? `${one.name}: linesOf(values['${one.name}']),`
            : `${one.name}: linesOf(values['${one.name}']).map((line): ${one.type} => {
        ${readLine(one)}
      }),`,
        )
        .join('\n      ')}
    });`
        : 'this.optionsChange.emit(values);'
    }
  }`,
  });
}

const words = (name) => name.replace(/([A-Z])/g, ' $1').toLowerCase();

/** A test that the studio's form hands over what somebody changed. */
export function settingsTest(name, options) {
  const one =
    options.find(({ kind }) => kind === 'text') ??
    options.find(({ kind }) => kind === 'number') ??
    options.find(({ kind }) => kind === 'items');
  if (!one) {
    const other = options[0];
    const answer =
      other.kind === 'choice'
        ? quote(other.choices.at(-1))
        : String(!other.value);
    return `  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ ${quote(other.label)}: ${answer} });
    await userEvent.click(screen.getByRole('button', { name: 'Use these settings' }));

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ ${other.name}: ${answer} });
  });`;
  }
  const answer = {
    text: () => [`'Something of our own'`, `'Something of our own'`],
    number: () => {
      const value =
        one.value + (one.value + 1 > (one.max ?? Infinity) ? -1 : 1);
      return [value, value];
    },
    items: () => {
      const values = Object.entries(one.fields).map(([, kind], index) =>
        /number/.test(kind)
          ? index + 3
          : /flag/.test(kind)
            ? 'yes'
            : `Part ${index + 1}`,
      );
      const read = Object.fromEntries(
        Object.entries(one.fields).map(([key, kind], index) => [
          key,
          /flag/.test(kind)
            ? true
            : /lines/.test(kind)
              ? [values[index]]
              : values[index],
        ]),
      );
      return [quote(values.join(' | ')), `[${literal(read)}]`];
    },
  }[one.kind]();
  return `  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ ${quote(one.label)}: ${answer[0]} });
    await userEvent.click(screen.getByRole('button', { name: 'Use these settings' }));

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ ${one.name}: ${answer[1]} });
  });`;
}

export const settingsMount = (
  name,
) => `  function mountSettings(options: Partial<${name}Options>) {
    const optionsChange = vi.fn<(options: Partial<${name}Options>) => void>();
    TestBed.createComponent(${name}Settings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }`;

export { camel, pascal };
