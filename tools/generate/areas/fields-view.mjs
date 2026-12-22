/** How the fields of an entity look in a table, a list of facts and a history. */
import { pascal } from '../names.mjs';

const upper = (entity) => entity.name.replaceAll('-', '_').toUpperCase();

export const optionsConstant = (entity, field) =>
  field
    ? `${upper(entity)}_${field.name.replace(/([A-Z])/g, '_$1').toUpperCase()}_OPTIONS`
    : `${upper(entity)}_STATUSES`;

/** The name of the field a title is made of, unless it is made of several. */
export const titleExpression = (entity) =>
  entity.title.includes('{') ? undefined : entity.title;

export function pictureOf(entity, item) {
  const field = entity.fields.find(
    ({ kind }) => kind === 'picture' || kind === 'pictures',
  );
  if (!field) return undefined;
  if (field.kind === 'pictures') return `${item}.${field.name}[0]?.src`;
  return field.optional
    ? `${item}.${field.name}?.src`
    : `${item}.${field.name}.src`;
}

const TELLING = [
  'money',
  'date',
  'rating',
  'percentage',
  'number',
  'choice',
  'flag',
  'text',
];

/** The four columns that say most, besides its name. */
export function columnsOf(entity, count = 4) {
  const title = entity.title;
  const subtitle = entity.fields.find(({ nameField }) => nameField);
  const found = entity.fields.filter(
    (field) =>
      TELLING.includes(field.kind) &&
      !title.includes(field.name) &&
      field !== subtitle &&
      !(
        field.kind === 'text' &&
        /address|key|error|language|currency|path/i.test(field.name)
      ) &&
      field.name !== 'position',
  );
  const byKind = (kind) => found.find((field) => field.kind === kind);
  const picked = [
    ...(entity.statuses.length
      ? [{ name: 'status', label: 'Status', kind: 'status' }]
      : []),
    byKind('money'),
    byKind('choice'),
    found
      .filter(({ kind }) => kind === 'date')
      .sort(
        (a, b) => Number(Boolean(a.optional)) - Number(Boolean(b.optional)),
      )[0],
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
  const inside =
    {
      status: `<entity-${entity.name}-label [${entity.propertyName}]="${item}" />`,
      choice: `{{ ${value} | choice: ${field.name}Options }}`,
      money: `{{ ${value} | money }}`,
      date: `<time [attr.datetime]="${value}">{{ ${value} | date }}</time>`,
      number: `{{ ${value} | number${field.unit ? `: { style: 'unit', unit: '${field.unit}', unitDisplay: 'long' }` : ''} }}`,
      percentage: `{{ ${value} / 100 | number: { style: 'percent', maximumFractionDigits: 1 } }}`,
      rating: `{{ ${value} | number }} / 5`,
      flag: `{{ (${value} ? 'Yes' : 'No') | text }}`,
    }[field.kind] ?? `{{ ${value} }}`;
  return field.optional
    ? `@if (${value} !== undefined) { ${inside} } @else { – }`
    : inside;
}

/** The words the `choice` pipe in `cellFor()` needs, for the body of the class. */
export const optionConstants = (entity, fields) =>
  fields
    .filter(({ kind }) => kind === 'choice')
    .map(
      (field) =>
        `  protected readonly ${field.name}Options = ${optionsConstant(entity, field)};`,
    )
    .join('\n');

/** The text that makes each of them worth opening, and what to say when it is still missing. */
const WORDS = {
  question: ['answer', 'Nobody answered yet'],
  review: ['text'],
  case: ['text'],
  claim: ['description'],
  'abuse-report': ['description'],
  notification: ['text'],
  guide: ['summary'],
  collection: ['description'],
  metric: ['explanation'],
  booking: ['note'],
  offer: ['message'],
  market: ['claim'],
  category: ['description'],
  seller: ['about'],
};
/** Where a reference leads, for people who may go there. */
export const REFERENCE_HOMES = {
  listing: 'listing/details',
  seller: 'listing/sellers',
  category: 'discovery/categories/category',
};

/** Who and what it is about, and the words in it. */
export function tellingOf(entity, domain) {
  const references = entity.fields.filter(({ nameField }) => nameField);
  const isMine = domain.access !== 'permission' && domain.access !== 'anyone';
  const around = references
    // Everything on somebody's own pages is about them.
    .filter(
      (field) =>
        !(
          isMine &&
          field.entity === 'user' &&
          !['withId', 'answeredById'].includes(field.name)
        ),
    )
    .filter((field) => !entity.title.includes(field.nameField))
    .slice(0, 2);
  const [name, missing] = WORDS[entity.name] ?? [];
  const words = name && {
    ...entity.fields.find((field) => field.name === name),
    missing,
  };
  return { around, words: words || undefined };
}

export function aroundCell(field, item) {
  const home = REFERENCE_HOMES[field.entity];
  const said = `{{ ${item}.${field.nameField} }}`;
  const cell = home
    ? `<a dsLink [coreMarketLink]="'${home}/' + ${item}.${field.name}">${said}</a>`
    : `<span>${said}</span>`;
  return field.optional ? `@if (${item}.${field.name}) { ${cell} }` : cell;
}

export function wordsCell({ name, optional, missing }, item) {
  if (!optional) return `<p>{{ ${item}.${name} }}</p>`;
  return `@if (${item}.${name}; as ${name}) { <p>{{ ${name} }}</p> }${missing ? ` @else { <p class="none">{{ '${missing}' | text }}</p> }` : ''}`;
}

export { pascal };
