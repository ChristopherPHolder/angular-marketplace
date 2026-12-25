import { Option, Predicate, Schema, SchemaGetter } from 'effect';

/** Schemas that more than one endpoint needs. */

/** The fields of something. What they mean is up to its source. */
export type Body = Readonly<Record<string, unknown>>;

/** Something with an id, whatever kind it is. */
export interface Item extends Body {
  readonly id: string;
}

const isFields = (value: unknown): value is Body =>
  Predicate.isReadonlyObject(value);

/** JSON has no `undefined`, and a field without a value isn't there. */
function toJson(value: unknown): Schema.Json {
  if (Array.isArray(value)) return value.map((one) => toJson(one ?? null));
  if (!isFields(value)) return value as Schema.Json;
  if (Predicate.hasProperty(value, 'toJSON')) {
    return toJson(JSON.parse(JSON.stringify(value)));
  }
  const json: Record<string, Schema.Json> = {};
  for (const name of Object.keys(value)) {
    if (value[name] !== undefined) json[name] = toJson(value[name]);
  }
  return json;
}

const openCodec = <T extends object>(
  identifier: string,
  is: (value: unknown) => value is T,
) =>
  Schema.declare(is, {
    identifier,
    expected: identifier,
    toCodecJson: () =>
      Schema.link<T>()(Schema.Json, {
        decode: SchemaGetter.transform((json) => json as unknown as T),
        encode: SchemaGetter.transform((value: T) => toJson(value)),
      }),
  });

/** An answer with fields that nobody lists here: all of them go out. */
export const anyFields = openCodec('Fields', isFields);

/** The same for an answer that has a type of its own. */
export const answerOf = <T extends object>() =>
  openCodec('Answer', (value): value is T => Predicate.isObjectKeyword(value));

export const item = openCodec(
  'Item',
  (value): value is Item => isFields(value) && typeof value['id'] === 'string',
);

/**
 * A field of an answer that can be missing. `Schema.optional` would send `null`
 * for one that is there and `undefined`.
 */
export const maybe = <Field extends Schema.Constraint>(field: Field) =>
  Schema.optionalKey(field).pipe(
    Schema.decodeTo(Schema.optional(Schema.toType(field)), {
      decode: SchemaGetter.passthrough({ strict: false }),
      encode: SchemaGetter.transformOptional(
        Option.filter(
          (value: Field['Type'] | undefined) => value !== undefined,
        ),
      ),
    }),
  );

const MOST_FIELDS = 100;
const LONGEST_TEXT = 10_000;
/** As deep as a condition in a step of a workflow, with a little room. */
const DEEPEST = 7;

function isModest(value: unknown, depth: number): boolean {
  if (typeof value === 'string') return value.length <= LONGEST_TEXT;
  if (typeof value !== 'object' || value === null) return true;
  const inside = Object.values(value);
  return (
    depth > 0 &&
    inside.length <= MOST_FIELDS &&
    inside.every((one) => isModest(one, depth - 1))
  );
}

/**
 * Anything a form can send, but not without end: what comes in here is stored
 * and written again, and a hundred thousand brackets would break both.
 */
export const openFields = anyFields.check(
  Schema.makeFilter(
    // The object itself is one level above what is in it.
    (fields) => isModest(fields, DEEPEST + 1),
    { expected: 'a form of a usual size' },
  ),
);

export const pageOf = <Items extends Schema.Constraint>(items: Items) =>
  Schema.Struct({
    items: Schema.Array(items),
    total: Schema.Int,
    page: Schema.Int,
    pageSize: Schema.Int,
  });

export const textUpTo = (most: number, least = 0) =>
  Schema.String.check(Schema.isMinLength(least), Schema.isMaxLength(most));

export const oneOf = <const Values extends readonly (string | number)[]>(
  values: Values,
) => Schema.Literals(values);

export const wholeBetween = (minimum: number, maximum: number) =>
  Schema.Int.check(Schema.isBetween({ minimum, maximum }));

export const numberBetween = (minimum: number, maximum: number) =>
  Schema.Finite.check(Schema.isBetween({ minimum, maximum }));

/** A whole number in an address, where everything is text. */
export const wholeInAddress = (minimum: number, maximum: number) =>
  Schema.FiniteFromString.check(
    Schema.isInt(),
    Schema.isBetween({ minimum, maximum }),
  );

const isDay = (text: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(text) &&
  new Date(`${text}T00:00:00Z`).toJSON()?.slice(0, 10) === text;

/** `2026-03-01` */
export const day = Schema.String.check(
  Schema.makeFilter(isDay, { expected: 'a day such as 2026-03-01' }),
);

const TIME = /^T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d+)?(Z|[+-]\d{2}:?\d{2})$/i;

/** A day with a time, and always with its zone: `2026-03-01T08:00:00Z` */
export const moment = Schema.String.check(
  Schema.makeFilter(
    (text) => isDay(text.slice(0, 10)) && TIME.test(text.slice(10)),
    { expected: 'a moment such as 2026-03-01T08:00:00Z' },
  ),
);

const isWholeUpTo = (text: string | undefined, most: number) =>
  text === undefined || (/^[1-9]\d*$/.test(text) && Number(text) <= most);

const LONGEST_FILTER = 2000;

/**
 * Lists of more than one thing: a page of them, and whatever they filter by.
 *
 * @param longest for what may be longer or has to be shorter than other filters
 */
export const listQueryWith = (longest: Readonly<Record<string, number>>) => {
  const most: Readonly<Record<string, number>> = {
    text: 200,
    sort: 60,
    ...longest,
  };
  return Schema.Record(Schema.String, Schema.String).check(
    Schema.makeFilter(
      (query) =>
        Object.entries(query).every(
          ([name, { length }]) => length <= (most[name] ?? LONGEST_FILTER),
        ) &&
        isWholeUpTo(query['page'], 100_000) &&
        isWholeUpTo(query['pageSize'], 100),
      { expected: 'a page of a list' },
    ),
  );
};

export const listQuery = listQueryWith({});

/** `demo:12` */
export const sourceId = textUpTo(200).check(
  Schema.isPattern(/^[a-z][a-z0-9-]*:.+$/),
);
