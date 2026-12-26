import { readPicture } from '@marketplace/core/media/util';
import { KindField, KindFieldType, KindStatus } from './kind';

/** Gives back what it understands, or `undefined`. */
type Reader = (value: unknown) => unknown;
type Values = Readonly<Record<string, unknown>>;

const text: Reader = (value) => (typeof value === 'string' ? value : undefined);

const number: Reader = (value) =>
  typeof value === 'number' && Number.isFinite(value) ? value : undefined;

const flag: Reader = (value) =>
  typeof value === 'boolean' ? value : undefined;

/** Such as `2026-03-09T12:00:00Z`. */
const moment: Reader = (value) =>
  typeof value === 'string' && !Number.isNaN(Date.parse(value))
    ? value
    : undefined;

const isRecord = (value: unknown): value is Values =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const record: Reader = (value) => (isRecord(value) ? value : undefined);

const oneOf =
  (options: readonly { readonly value: string }[] = []): Reader =>
  (value) =>
    options.find((option) => option.value === value)?.value;

/** Leaves out the ones that don't make sense. */
const listOf =
  (read: Reader): Reader =>
  (value) =>
    Array.isArray(value)
      ? value.map(read).filter((one) => one !== undefined)
      : undefined;

type Part = readonly [name: string, read: Reader, isOptional?: boolean];

/** Without a part that is always there it is nothing. Others are left out when they make no sense. */
const object =
  (parts: readonly Part[]): Reader =>
  (value) => {
    if (!isRecord(value)) return undefined;
    const known: [string, unknown][] = [];
    for (const [name, read, isOptional] of parts) {
      const one = read(value[name]);
      if (one !== undefined) known.push([name, one]);
      else if (!isOptional) return undefined;
    }
    return Object.fromEntries(known);
  };

const READERS: Readonly<Record<KindFieldType, (field: KindField) => Reader>> = {
  text: () => text,
  'long-text': () => text,
  reference: () => text,
  number: () => number,
  percentage: () => number,
  rating: () => number,
  date: () => moment,
  flag: () => flag,
  attributes: () => record,
  record: () => record,
  picture: () => readPicture,
  pictures: () => listOf(readPicture),
  list: () => listOf(text),
  money: () =>
    object([
      ['amount', number],
      ['currency', text],
    ]),
  coordinates: () =>
    object([
      ['latitude', number],
      ['longitude', number],
    ]),
  choice: ({ options }) => oneOf(options),
  object: ({ fields = [] }) => object(partsOf(fields)),
  items: ({ fields = [] }) => listOf(object(partsOf(fields))),
  format: ({ read = () => undefined }) => read,
};

const partsOf = (fields: readonly KindField[]): readonly Part[] =>
  fields.flatMap((field) => {
    const { name, nameField, optional } = field;
    const own: Part = [name, READERS[field.kind](field), optional];
    return nameField ? [own, [nameField, text, optional] as const] : [own];
  });

export const readerFor = <T>(
  fields: readonly KindField[],
  statuses: readonly KindStatus[] | undefined,
): ((value: unknown) => T | undefined) =>
  object([
    ['id', text],
    ...(statuses ? [['status', oneOf(statuses)] as const] : []),
    ...partsOf(fields),
  ]) as (value: unknown) => T | undefined;
