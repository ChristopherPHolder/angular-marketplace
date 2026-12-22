/** Forms about an entity: which of its fields somebody fills in, and how the answers become a draft. */
import { draftFields } from '../entities.mjs';
import { optionsConstant } from './fields-view.mjs';
import { plain } from './code.mjs';
import { usesCurrency } from './page-form.mjs';

const ASKED = { text: 'text', 'long-text': 'long', number: 'number', percentage: 'number', rating: 'number', money: 'number', date: 'date', choice: 'choice', flag: 'yes', list: 'text' };

/** Fields the page itself knows better than the person who fills it in. */
const SILENT = { guide: ['topic'], notification: ['topic', 'link', 'readAt'], conversation: [], market: ['blueprint', 'claim'], listing: ['videoAddress', 'type', 'previousPrice'], seller: [], offer: ['counterAmount', 'expiresAt'], review: ['answer'], question: ['answer'], claim: ['decision', 'answerBy'], 'abuse-report': ['decision', 'priority'], case: ['answerBy', 'satisfaction', 'priority'], booking: ['kind', 'endsAt', 'total', 'deposit'], user: ['role', 'about', 'language'], client: [], 'source-connection': [] };

export const askedFields = (entity) =>
  draftFields(entity)
    .filter(({ name, kind }) => ASKED[kind] && !(SILENT[entity.name] ?? []).includes(name) && !(kind === 'list' && name.endsWith('Ids')))
    .map((field) => ({
      name: field.name,
      label: field.label,
      type: field.name === 'email' || field.name === 'contactEmail' ? 'email' : field.name === 'phone' ? 'phone' : ASKED[field.kind],
      kind: field.kind,
      required: !field.optional && field.kind !== 'flag' && field.kind !== 'list',
      optional: field.optional,
      ...(field.kind === 'rating' ? { min: 1, max: 5 } : field.kind === 'percentage' ? { min: 0, max: 100 } : field.kind === 'money' ? { min: 0 } : field.kind === 'number' ? { min: 0 } : {}),
      ...(field.kind === 'choice' ? { options: `[...${optionsConstant(entity, field)}]`, answer: field.options[0].label, choices: field.options.map(({ label }) => label), value: field.options[0].value } : {}),
      field,
    }));

/** What it is, what matters about it, and the terms. */
export function entitySteps(entity) {
  const fields = askedFields(entity);
  const isWords = ({ kind }) => kind === 'text' || kind === 'long-text';
  const isTerm = ({ kind }) => kind === 'money' || kind === 'date' || kind === 'percentage';
  const groups = [
    { name: 'In a few words', fields: fields.filter(isWords) },
    { name: 'The details', fields: fields.filter((field) => !isWords(field) && !isTerm(field)) },
    { name: 'Money and dates', fields: fields.filter(isTerm) },
  ].filter((group) => group.fields.length);
  // A step with a single question isn't worth a step.
  return fields.length <= 4
    ? [{ name: 'In a few words', fields }]
    : groups.reduce((steps, group) => {
        const last = steps.at(-1);
        if (last && (group.fields.length < 2 || last.fields.length < 2)) {
          steps[steps.length - 1] = { name: last.name, fields: [...last.fields, ...group.fields] };
          return steps;
        }
        return [...steps, group];
      }, []);
}

const READERS = {
  text: "const textIn = (value: unknown) => (typeof value === 'string' ? value.trim() : '');",
  number: 'const numberIn = (value: unknown) => Number(value) || 0;',
  list: `const listIn = (value: unknown) =>
  textIn(value)
    .split(',')
    .map((one) => one.trim())
    .filter(Boolean);`,
};

function fromAnswer(field, entity, currency) {
  const value = `answers['${field.name}']`;
  const type = `${entity.typeName}${field.name[0].toUpperCase()}${field.name.slice(1)}`;
  const read = {
    text: `textIn(${value})`,
    'long-text': `textIn(${value})`,
    date: field.optional ? `textIn(${value})` : `dayIn(${value})`,
    number: `numberIn(${value})`,
    percentage: `numberIn(${value})`,
    rating: `numberIn(${value})`,
    money: `{ amount: numberIn(${value}), currency: ${currency} }`,
    flag: `${value} === true`,
    choice: `(${value} || '${field.value}') as ${type}`,
    list: `listIn(${value})`,
  }[field.kind];
  return field.optional ? `${field.name}: ${value} ? ${read} : undefined` : `${field.name}: ${read}`;
}

/** What nobody is asked, with an answer that makes sense. */
function silent(entity, about) {
  const asked = new Set(askedFields(entity).map(({ name }) => name));
  return draftFields(entity)
    .filter((field) => !asked.has(field.name) && !field.optional)
    .map((field) => {
      const { name, kind } = field;
      if (kind === 'reference') {
        if (about === `${field.entity}Id`) return `${name}: from.${about}`;
        return `${name}: ${['user', 'seller'].includes(field.entity) ? 'from.personId' : "''"}`;
      }
      if (kind === 'list' || kind === 'items' || kind === 'pictures') return `${name}: []`;
      if (kind === 'attributes') return `${name}: {}`;
      if (kind === 'choice') return `${name}: '${field.options[0].value}'`;
      if (kind === 'date') return `${name}: ${/until|ends|expires|answerBy|to$/i.test(name) ? 'inDays(7)' : 'inDays(0)'}`;
      if (kind === 'money') return `${name}: { amount: 0, currency: from.currency }`;
      if (kind === 'number' || kind === 'percentage' || kind === 'rating') return `${name}: 0`;
      if (kind === 'flag') return `${name}: false`;
      if (kind === 'object') return `${name}: { ${field.fields.map((one) => (one.kind === 'coordinates' ? `${one.name}: { latitude: 0, longitude: 0 }` : `${one.name}: ''`)).join(', ')} }`;
      if (name === 'type' || name === 'topic') return `${name}: 'other'`;
      return `${name}: ''`;
    });
}

export function draftParts({ entity, about, isChange }) {
  const { typeName: Type, propertyName, variable } = entity;
  const fields = askedFields(entity);
  const kinds = new Set(fields.map(({ kind }) => kind));
  const has = (...all) => all.some((kind) => kinds.has(kind));
  const helpers = [
    has('text', 'long-text', 'list', 'date') && READERS.text,
    has('number', 'percentage', 'rating', 'money') && READERS.number,
    has('list') && READERS.list,
  ];
  const quiet = silent(entity, about);
  const usesDays = quiet.some((line) => line.includes('inDays('));
  const needsDay = fields.some(({ kind, optional }) => kind === 'date' && !optional);
  if (needsDay) helpers.push(`/** Days come without a time. Without a day, it is today. */
const dayIn = (value: unknown) => textIn(value) || new Date().toISOString().slice(0, 10);`);
  if (isChange) {
    const answers = fields.map(({ name, kind, optional }) => {
      const value = `${variable}.${name}`;
      if (kind === 'money') return `${name}: ${value}${optional ? '?' : ''}.amount`;
      if (kind === 'list') return `${name}: ${value}.join(', ')`;
      if (kind === 'date') return `${name}: ${value}${optional ? '?' : ''}.slice(0, 10)`;
      return `${name}: ${value}`;
    });
    return [
      plain(
        `${entity.name}-answers`,
        `/** What a form about ${entity.label.toLowerCase()} starts with. */
export function ${propertyName}Answers(${variable}: ${Type}): FormValues {
  return {
    ${answers.join(',\n    ')},
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function ${propertyName}ChangesFrom(answers: FormValues${usesCurrency(entity) ? ', currency: string' : ''}): Partial<${Type}Draft> {
  return {
    ${fields.map((field) => fromAnswer(field, entity, 'currency')).join(',\n    ')},
  };
}

${helpers.filter(Boolean).join('\n')}
`,
      ),
    ];
  }
  const currency = usesCurrency(entity);
  if (usesDays) helpers.push('const inDays = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString();');
  return [
    plain(
      `${entity.name}-draft`,
      `/** What the page knows without asking. */
export interface ${Type}Start {
  ${about ? `readonly ${about}: string;\n  ` : ''}/** Who fills it in. */
  readonly personId: string;
  ${currency ? 'readonly currency: string;' : ''}
}

/** Turns the answers into something the backend takes. */
export function ${propertyName}DraftFrom(answers: FormValues, from: ${Type}Start): ${Type}Draft {
  return {
    ${[...fields.map((field) => fromAnswer(field, entity, 'from.currency')), ...quiet].join(',\n    ')},
  };
}

${helpers.filter(Boolean).join('\n')}
`,
    ),
  ];
}
