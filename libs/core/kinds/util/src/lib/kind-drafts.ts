import {
  Answers,
  FieldSchema,
  FormStep,
  FormValues,
} from '@marketplace/core/forms/util';
import { Kind, KindField, KindFieldType, Thing } from './kind';
import { currencyOf, valueOf } from './kind-fields';

const ASKED: Partial<Record<KindFieldType, FieldSchema['type']>> = {
  text: 'text',
  'long-text': 'long-text',
  number: 'number',
  percentage: 'number',
  rating: 'number',
  money: 'number',
  date: 'date',
  choice: 'choice',
  flag: 'yes-no',
  list: 'text',
};
const RANGES: Partial<Record<KindFieldType, Pick<FieldSchema, 'min' | 'max'>>> =
  {
    rating: { min: 1, max: 5 },
    percentage: { min: 0, max: 100 },
    money: { min: 0 },
    number: { min: 0 },
  };
const AUTOFILL: Readonly<Record<string, string>> = {
  'Full name': 'name',
  Name: 'name',
  'E-mail': 'email',
  Phone: 'tel',
  'Street and number': 'street-address',
  'Postal code': 'postal-code',
  City: 'address-level2',
};

/** What somebody fills in. Everything else is up to the page or whoever keeps it. */
export const askedFields = ({ fields }: Kind): readonly KindField[] =>
  fields.filter(
    ({ name, kind, system, asks }) =>
      !system &&
      asks !== 'never' &&
      ASKED[kind] &&
      !(kind === 'list' && name.endsWith('Ids')),
  );

function questionFor(field: KindField): FieldSchema {
  const { name, label, kind, optional, asks, options } = field;
  const autocomplete = AUTOFILL[label];
  return {
    name,
    label,
    type: asks === 'email' || asks === 'phone' ? asks : (ASKED[kind] ?? 'text'),
    ...(!optional && kind !== 'flag' && kind !== 'list' && { required: true }),
    ...RANGES[kind],
    ...(kind === 'choice' && options && { options: [...options] }),
    ...(autocomplete && { autocomplete }),
  };
}

const WORDS: readonly KindFieldType[] = ['text', 'long-text'];
const TERMS: readonly KindFieldType[] = ['money', 'date', 'percentage'];
/** So few questions fit on one page. */
const FEW = 4;

/** What it is, what matters about it, and the terms. */
export function stepsFor(kind: Kind): readonly FormStep[] {
  const fields = askedFields(kind);
  const words = fields.filter((field) => WORDS.includes(field.kind));
  const terms = fields.filter((field) => TERMS.includes(field.kind));
  const groups =
    fields.length <= FEW
      ? [{ name: 'In a few words', fields }]
      : [
          { name: 'In a few words', fields: words },
          {
            name: 'The details',
            fields: fields.filter(
              (field) => !words.includes(field) && !terms.includes(field),
            ),
          },
          { name: 'Money and dates', fields: terms },
        ];
  const steps: { name: string; fields: readonly KindField[] }[] = [];
  for (const group of groups.filter(({ fields }) => fields.length)) {
    const last = steps.at(-1);
    // A step with a single question isn't worth a step.
    if (last && (group.fields.length < 2 || last.fields.length < 2))
      last.fields = [...last.fields, ...group.fields];
    else steps.push({ ...group });
  }
  return steps.map(({ name, fields }) => ({
    name,
    schema: { fields: fields.map(questionFor) },
  }));
}

/** All questions on one page, for what is there already. */
export const oneStep = (
  name: string,
  steps: readonly FormStep[],
): readonly FormStep[] => [
  { name, schema: { fields: steps.flatMap(({ schema }) => schema.fields) } },
];

/** What a page knows without asking. */
export interface DraftFrom {
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
  /** What it is about, by the kind of thing: `{ listing: 'demo:4' }`. */
  readonly about?: Readonly<Record<string, string>>;
}

/** Turns answers into something the backend takes. What nobody is asked starts empty. */
export function draftFrom(
  kind: Kind,
  values: FormValues,
  from: DraftFrom,
): Readonly<Record<string, unknown>> {
  const answers = new Answers(values);
  const asked = askedFields(kind);
  return Object.fromEntries(
    kind.fields
      .filter(({ system }) => !system)
      .flatMap((field) => {
        if (asked.includes(field))
          return [[field.name, answerIn(answers, field, from.currency)]];
        return field.optional ? [] : [[field.name, startOf(field, from)]];
      }),
  );
}

/** What a form about one that is there already starts with. */
export const answersOf = (kind: Kind, one: Thing): FormValues =>
  Object.fromEntries(
    askedFields(kind).map(({ name, kind }) => {
      const value = valueOf(one, name);
      switch (kind) {
        case 'money':
          return [name, (value as { amount: number } | undefined)?.amount];
        case 'list':
          return [name, (value as readonly string[] | undefined)?.join(', ')];
        case 'date':
          return [name, (value as string | undefined)?.slice(0, 10)];
        default:
          return [name, value];
      }
    }),
  );

/** The other way around. What nobody is asked stays as it is. */
export function changesFrom(
  kind: Kind,
  values: FormValues,
  one: Thing,
): Readonly<Record<string, unknown>> {
  const answers = new Answers(values);
  return Object.fromEntries(
    askedFields(kind).map((field) => [
      field.name,
      answerIn(answers, field, currencyOf([one], field)),
    ]),
  );
}

function answerIn(
  answers: Answers,
  { name, kind, optional, options = [] }: KindField,
  currency: string,
): unknown {
  if (optional && !answers.has(name)) return undefined;
  switch (kind) {
    case 'date':
      return optional ? answers.text(name) : answers.day(name);
    case 'number':
    case 'percentage':
    case 'rating':
      return answers.number(name);
    case 'money':
      return answers.money(name, currency);
    case 'flag':
      return answers.isYes(name);
    case 'choice':
      return answers.choice(name, options[0]?.value ?? '');
    case 'list':
      return answers.list(name);
    default:
      return answers.text(name);
  }
}

/** In a week, for how long something is good. Other dates start today. */
const ENDS = /until|ends|expires|answerBy|to$/i;

function startOf(
  { name, kind, to = '', isOwner, options = [], start }: KindField,
  { personId, currency, about = {} }: DraftFrom,
): unknown {
  if (start !== undefined) return start;
  switch (kind) {
    case 'reference':
      return about[to] ?? (isOwner || to === 'seller' ? personId : '');
    case 'attributes':
      return {};
    case 'choice':
      return options[0]?.value;
    case 'date':
      return inDays(ENDS.test(name) ? 7 : 0);
    case 'money':
      return { amount: 0, currency };
    case 'number':
    case 'percentage':
    case 'rating':
      return 0;
    case 'flag':
      return false;
    // Questions, blocks and other parts made elsewhere start empty too.
    case 'list':
    case 'items':
    case 'pictures':
    case 'format':
      return [];
    default:
      return '';
  }
}

const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString();
