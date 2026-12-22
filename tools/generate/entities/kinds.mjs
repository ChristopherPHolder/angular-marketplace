/** What each kind of field in `entities.mjs` means in TypeScript. */
import { pascal } from '../names.mjs';

/** `SOURCE_CONNECTION` */
export const constant = (name) => name.replaceAll('-', '_').toUpperCase();

/** `saleMode` of a listing → `LISTING_SALE_MODES`-like name of its options. */
export const optionsName = (entity, { name }) =>
  `${constant(entity.name)}_${name.replace(/([A-Z])/g, '_$1').toUpperCase()}_OPTIONS`;

export const choiceType = (typeName, { name }) =>
  `${typeName}${pascal(name.replace(/([A-Z])/g, '-$1'))}`;

/** The options of a choice inside of something else: `Guest`, `answer` → `GUEST_ANSWER_OPTIONS`. */
export const nestedOptionsName = (owner, field) =>
  `${constant(choiceType(owner, field).replace(/([a-z])([A-Z])/g, '$1-$2'))}_OPTIONS`;

/** Choices of the parts of a thing, each with the name of the part it is in. */
export const nestedChoices = (fields) =>
  everyField(fields)
    .filter(({ fields: own }) => own)
    .flatMap(({ type, fields: own }) =>
      own.filter(({ kind }) => kind === 'choice').map((field) => ({ owner: type, field })),
    );

/** The type of a field of the interface called `owner`. */
export function typeOf(field, owner) {
  switch (field.kind) {
    case 'number':
    case 'percentage':
    case 'rating':
      return 'number';
    case 'money':
      return 'Money';
    case 'flag':
      return 'boolean';
    case 'choice':
      return choiceType(owner, field);
    case 'list':
      return 'readonly string[]';
    case 'picture':
      return 'Picture';
    case 'pictures':
      return 'readonly Picture[]';
    case 'attributes':
      return 'AttributeValues';
    case 'coordinates':
      return 'Coordinates';
    case 'object':
    case 'format':
      return field.type;
    case 'shape':
      return field.many ? `readonly ${field.type}[]` : field.type;
    case 'items':
      return `readonly ${field.type}[]`;
    default:
      return 'string';
  }
}

/** With the names that come along with references. */
export const withNames = (fields) =>
  fields.flatMap((field) =>
    field.nameField
      ? [
          field,
          {
            name: field.nameField,
            label: field.label,
            kind: 'text',
            optional: field.optional,
            system: true,
            nameOf: field,
          },
        ]
      : [field],
  );

/** All fields, also those of nested things. */
export const everyField = (fields) =>
  fields.flatMap((field) => [field, ...everyField(field.fields ?? [])]);

/** What has a type and a reader in another library, see `shape()`. */
export const shapesIn = (fields) =>
  everyField(fields).filter(({ kind }) => kind === 'shape');

const TYPE_SOURCES = {
  Money: '@marketplace/toolkit/money',
  Picture: '@marketplace/core/media/util',
  AttributeValues: '@marketplace/core/catalog/util',
  Coordinates: '@marketplace/toolkit/geometry',
};

/** Import lines for the types these fields need. */
export function typeImports(fields) {
  const used = new Set(
    everyField(fields).map((field) =>
      typeOf(field, '').replace(/^readonly |\[\]$/g, ''),
    ),
  );
  const own = everyField(fields)
    .filter(({ kind }) => kind === 'format' || kind === 'shape')
    .map(({ type, from }) => [type, from]);
  return Object.entries({ ...TYPE_SOURCES, ...Object.fromEntries(own) })
    .filter(([type]) => used.has(type))
    .map(([type, from]) => `import type { ${type} } from '${from}';`)
    .join('\n');
}

export const quote = (text) =>
  `'${String(text).replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;

/** `import { a, b } from 'x';`, or nothing. */
export const importLine = (names, from) =>
  names.length
    ? `import { ${[...new Set(names)].sort().join(', ')} } from '${from}';`
    : '';
