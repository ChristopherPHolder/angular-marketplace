import type { Picture } from '@marketplace/core/media/util';
import { Kind, KindChoice, KindField, KindFieldType, Thing } from './kind';

/** What stands in a field, of a thing whose fields nobody knows here. */
export const valueOf = (one: Thing, name: string): unknown =>
  (one as unknown as Readonly<Record<string, unknown>>)[name];

export const isKnown = (value: unknown): boolean =>
  value !== undefined && value !== null && value !== '';

const NUMERIC: readonly KindFieldType[] = [
  'number',
  'money',
  'rating',
  'percentage',
];
const COMPARABLE: readonly KindFieldType[] = [
  ...NUMERIC,
  'date',
  'choice',
  'flag',
];
const EDITABLE: readonly KindFieldType[] = [
  'text',
  'long-text',
  'number',
  'percentage',
  'money',
  'date',
  'choice',
  'flag',
];

export const isNumeric = ({ kind }: KindField) => NUMERIC.includes(kind);
/** What can be added up. */
export const isSummed = ({ kind }: KindField) =>
  kind === 'money' || kind === 'number';
export const isComparable = ({ kind }: KindField) => COMPARABLE.includes(kind);

/** The status as a field like the others. */
export const statusField = ({ statuses }: Kind): KindField | undefined =>
  statuses && {
    name: 'status',
    label: 'Status',
    kind: 'choice',
    options: statuses,
  };

/** With the names that come along with references, as texts of their own. */
export const fieldsWithNames = ({ fields }: Kind): readonly KindField[] =>
  (fields as readonly KindField[]).flatMap((field) =>
    field.nameField
      ? [
          field,
          {
            name: field.nameField,
            label: field.label,
            kind: 'text' as const,
            optional: field.optional,
            system: true,
          },
        ]
      : [field],
  );

export const fieldNamed = (
  kind: Kind,
  name: string | undefined,
): KindField | undefined =>
  name === undefined
    ? undefined
    : (fieldsWithNames(kind).find((field) => field.name === name) ??
      (name === 'status' ? statusField(kind) : undefined));

export const fieldsNamed = (
  kind: Kind,
  names: readonly string[],
): readonly KindField[] =>
  names
    .map((name) => fieldNamed(kind, name))
    .filter((field) => field !== undefined);

/** When it is, or was. What somebody plans says more than when it was written down. */
export function dateField({ fields }: Kind): KindField | undefined {
  const dates = fields.filter(({ kind }) => kind === 'date');
  return (
    dates.find(
      ({ name, system }) => !system && /start|date|due|on$|at$/i.test(name),
    ) ??
    dates.find(({ system }) => !system) ??
    dates[0]
  );
}

/** Its numbers. Where it stands in a list is none of them. */
export const numberFields = ({ fields }: Kind): readonly KindField[] =>
  fields.filter((field) => isNumeric(field) && field.name !== 'position');

/** The number worth adding up. */
export function amountField(kind: Kind): KindField | undefined {
  const numbers = numberFields(kind);
  return (
    numbers.find((field) => field.kind === 'money') ??
    numbers.find((field) => field.kind === 'number') ??
    numbers[0]
  );
}

export const choiceFields = ({ fields }: Kind): readonly KindField[] =>
  fields.filter(({ kind }) => kind === 'choice');

/** Where it is on a map. */
export const spotField = ({ fields }: Kind): KindField | undefined =>
  fields.find(({ kind }) => kind === 'coordinates');

/** The name of the place it belongs to. */
export const placeField = ({ fields }: Kind): KindField | undefined =>
  fields.find(
    ({ kind, name }) =>
      kind === 'text' && /city|place|country|location|region/i.test(name),
  );

export const pictureField = ({ fields }: Kind): KindField | undefined =>
  fields.find(({ kind }) => kind === 'picture' || kind === 'pictures');

/** What somebody can change without the whole form. */
export const editableFields = ({ fields }: Kind): readonly KindField[] =>
  fields.filter(
    ({ kind, system, name }) =>
      EDITABLE.includes(kind) && !system && name !== 'position',
  );

/** The fields worth a column or a line, the telling ones first. */
export function tellingFields(kind: Kind, limit: number): readonly KindField[] {
  const first = [
    ...choiceFields(kind).slice(0, 2),
    amountField(kind),
    dateField(kind),
  ].filter((field) => field !== undefined);
  const all = [...first, ...kind.fields.filter(isComparable), ...kind.fields];
  return [...new Set<KindField>(all)]
    .filter((field) => isComparable(field) || field.kind === 'text')
    .slice(0, limit);
}

/** How much it is, for a sum. Nothing counts as zero. */
export function numberOf(one: Thing, field: KindField): number {
  const value = valueOf(one, field.name);
  if (field.kind === 'money') {
    return (value as { readonly amount: number } | undefined)?.amount ?? 0;
  }
  return (value as number | undefined) ?? 0;
}

/** The currency of a sum: that of the first one that has any. */
export const currencyOf = (all: readonly Thing[], field: KindField): string =>
  all
    .map((one) => valueOf(one, field.name))
    .map((money) => (money as { readonly currency?: string })?.currency)
    .find(Boolean) ?? 'EUR';

export const choiceOf = (
  { options = [] }: KindField,
  value: unknown,
): KindChoice | undefined => options.find((option) => option.value === value);

/** The first one, where there are several. */
export function firstPicture(
  one: Thing,
  field: KindField | undefined,
): Picture | undefined {
  const value = field && valueOf(one, field.name);
  return (Array.isArray(value) ? value[0] : value) as Picture | undefined;
}

/** What says most about this one, where there is room for a few facts. */
export function factsOf(kind: Kind, one: Thing): readonly KindField[] {
  const { facts, special } = kind.look;
  const isSpecial = special && isKnown(valueOf(one, special.when));
  return fieldsNamed(kind, isSpecial ? special.facts : facts).filter(
    ({ name }) => isKnown(valueOf(one, name)),
  );
}

/** The ones with a date in this field, the oldest first. */
export const datedBy = <T extends Thing>(
  all: readonly T[],
  field: KindField | undefined,
): readonly { readonly one: T; readonly at: string }[] =>
  all
    .flatMap((one) => {
      const at = field && (valueOf(one, field.name) as string | undefined);
      return at ? [{ one, at }] : [];
    })
    .sort((a, b) => a.at.localeCompare(b.at));

/** Those with the same key together, in the order the keys turn up. */
export function groupedBy<T>(
  all: readonly T[],
  keyOf: (one: T) => string,
): readonly { readonly key: string; readonly all: readonly T[] }[] {
  const groups = new Map<string, T[]>();
  for (const one of all) {
    const key = keyOf(one);
    const group = groups.get(key);
    if (group) group.push(one);
    else groups.set(key, [one]);
  }
  return [...groups].map(([key, all]) => ({ key, all }));
}

const TELLING: readonly KindFieldType[] = [
  'money',
  'choice',
  'date',
  'rating',
  'percentage',
  'number',
  'flag',
  'text',
];

/** The four columns that say most, besides its name. */
export function columnsOf(kind: Kind, count = 4): readonly KindField[] {
  const subtitle = kind.fields.find(({ nameField }) => nameField);
  const found = kind.fields.filter(
    (field) =>
      !kind.look.title.includes(field.name) &&
      field !== subtitle &&
      field.name !== 'position' &&
      !(field.kind === 'text' && TECHNICAL.test(field.name)),
  );
  const first = (type: KindFieldType) => {
    const all = found.filter((field) => field.kind === type);
    // One that every row has.
    return (type === 'date' && all.find(({ optional }) => !optional)) || all[0];
  };
  return [statusField(kind), ...TELLING.map(first)]
    .filter((field) => field !== undefined)
    .slice(0, count);
}

const TECHNICAL = /address|key|error|language|currency|path/i;

/** What a table can be sorted by. */
export const isSortable = ({ kind }: KindField): boolean =>
  kind === 'date' || NUMERIC.includes(kind);
