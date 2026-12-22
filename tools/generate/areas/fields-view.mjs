/** How the fields of an entity look in a table, a list of facts and a history. */
import { pascal } from '../names.mjs';

const upper = (entity) => entity.name.replaceAll('-', '_').toUpperCase();

export const optionsConstant = (entity, field) =>
  field
    ? `${upper(entity)}_${field.name.replace(/([A-Z])/g, '_$1').toUpperCase()}_OPTIONS`
    : `${upper(entity)}_STATUSES`;

/** The name of the field a title is made of, unless it is made of several. */
export const titleExpression = (entity) => (entity.title.includes('{') ? undefined : entity.title);

export function pictureOf(entity, item) {
  const field = entity.fields.find(({ kind }) => kind === 'picture' || kind === 'pictures');
  if (!field) return undefined;
  if (field.kind === 'pictures') return `${item}.${field.name}[0]?.src`;
  return field.optional ? `${item}.${field.name}?.src` : `${item}.${field.name}.src`;
}

const TELLING = ['money', 'date', 'rating', 'percentage', 'number', 'choice', 'flag', 'text'];

/** The four columns that say most, besides its name. */
export function columnsOf(entity, count = 4) {
  const title = entity.title;
  const subtitle = entity.fields.find(({ nameField }) => nameField);
  const found = entity.fields.filter(
    (field) =>
      TELLING.includes(field.kind) &&
      !title.includes(field.name) &&
      field !== subtitle &&
      !(field.kind === 'text' && /address|key|error|language|currency|path/i.test(field.name)) &&
      field.name !== 'position',
  );
  const byKind = (kind) => found.find((field) => field.kind === kind);
  const picked = [
    ...(entity.statuses.length ? [{ name: 'status', label: 'Status', kind: 'status' }] : []),
    byKind('money'),
    byKind('choice'),
    found.filter(({ kind }) => kind === 'date').sort((a, b) => Number(Boolean(a.optional)) - Number(Boolean(b.optional)))[0],
    byKind('rating'),
    byKind('percentage'),
    byKind('number'),
    byKind('flag'),
    byKind('text'),
  ].filter(Boolean);
  return picked.slice(0, count);
}

/** The template of a value. `item` is the expression for the entity. */
export function cellFor(entity, field, item) {
  const value = `${item}.${field.name}`;
  const inside = {
    status: `<ds-badge [tone]="statusOf(${item}).tone">{{ statusOf(${item}).label | text }}</ds-badge>`,
    choice: `{{ ${field.name}Of(${item}).label | text }}`,
    money: `{{ ${value} | money }}`,
    date: `<time [attr.datetime]="${value}">{{ ${value} | date }}</time>`,
    number: `{{ ${value} | number }}${field.unit ? ` ${field.unit}` : ''}`,
    percentage: `{{ ${value} | number }} %`,
    rating: `{{ ${value} | number }} / 5`,
    flag: `{{ (${value} ? 'Yes' : 'No') | text }}`,
  }[field.kind] ?? `{{ ${value} }}`;
  return field.optional ? `@if (${value} !== undefined) { ${inside} } @else { – }` : inside;
}

/** What `cellFor()` calls to say a status or a choice in words. */
export function optionReaders(entity, fields) {
  return fields
    .filter(({ kind }) => kind === 'status' || kind === 'choice')
    .map((field) => {
      const constant = field.kind === 'status' ? optionsConstant(entity) : optionsConstant(entity, field);
      return `
  protected ${field.name}Of(${entity.variable}: ${entity.typeName}) {
    return ${entity.propertyName}Option(${constant}, ${entity.variable}.${field.name}${field.optional ? ` ?? '${field.options?.[0]?.value}'` : ''});
  }`;
    })
    .join('\n');
}

export { pascal };
