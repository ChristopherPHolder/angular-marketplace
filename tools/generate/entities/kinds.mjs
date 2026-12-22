/** What each kind of field in `entities.mjs` means in TypeScript. */
import { pascal } from '../names.mjs';

/** `SOURCE_CONNECTION` */
export const constant = (name) => name.replaceAll('-', '_').toUpperCase();

/** `saleMode` of a listing → `LISTING_SALE_MODES`-like name of its options. */
export const optionsName = (entity, { name }) =>
  `${constant(entity.name)}_${name.replace(/([A-Z])/g, '_$1').toUpperCase()}_OPTIONS`;

export const choiceType = (typeName, { name }) =>
  `${typeName}${pascal(name.replace(/([A-Z])/g, '-$1'))}`;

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
      return field.type;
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
  return Object.entries(TYPE_SOURCES)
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
