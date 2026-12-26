import { ListRequest, Page } from '@marketplace/core/api/util';
import { askedFilters, searchWithin } from '@marketplace/core/search/util';
import { Kind, KindDescription, KindField, StatusOf, Thing } from './kind';
import { fieldNamed, valueOf } from './kind-fields';
import { readerFor } from './read-kind';

type Values = Readonly<Record<string, unknown>>;

/**
 * Describes a kind of thing, and only takes fields it really has. Everything
 * that is the same for all kinds follows from it:
 *
 * ```ts
 * export const VEHICLE_KIND = describeKind<Vehicle>({ name: 'vehicle', … });
 *
 * VEHICLE_KIND.titleOf(vehicle); // 'Blue van'
 * VEHICLE_KIND.nextOf(vehicle); // ['workshop', 'retired']
 * VEHICLE_KIND.read(answer); // a vehicle, or undefined
 * VEHICLE_KIND.select(vehicles, { text: 'van' }); // a page of them
 * ```
 */
export function describeKind<T extends Thing>({
  filterValues,
  ...about
}: KindDescription<keyof T & string, StatusOf<T>> & {
  /** What a list can be narrowed down by, where a field alone doesn't say it. */
  readonly filterValues?: (one: T) => Values;
}): Kind<T> {
  const { fields, look, search, sort, statuses, title } = about;
  const names = [...title.matchAll(/\{(\w+)\}/g)].map(([, name]) => name);
  let read: ((value: unknown) => T | undefined) | undefined;
  const statusOf = ({ status }: Pick<T, 'status'>) =>
    statuses?.find(({ value }) => value === status);
  const kind: Kind<T> = {
    ...about,
    look: { ...look, title: names.length ? names : [title] },
    titleOf: (one) =>
      names.length
        ? title.replace(/\{(\w+)\}/g, (_, name) => textIn(one, name))
        : textIn(one, title),
    wordsOf: (one) =>
      search
        .flatMap((name) => wordsIn(fieldNamed(kind, name), valueOf(one, name)))
        .filter(Boolean)
        .join(' '),
    nextOf: (one) => statusOf(one)?.next ?? [],
    canBecome: (one, next) =>
      one.status === next ||
      (statusOf(one)?.next.some((status) => status === next) ?? false),
    isOpen: (one) => statusOf(one)?.isOpen ?? false,
    read: (value) => (read ??= readerFor<T>(fields, statuses))(value),
    select: (all, request) =>
      select(kind, all, { sort, ...given(request) }, filterValues),
  };
  return kind;
}

const textIn = (one: Thing, name: string) => String(valueOf(one, name) ?? '');

/** What isn't set doesn't take the place of what is usual. */
const given = (request: ListRequest = {}): ListRequest =>
  Object.fromEntries(
    Object.entries(request).filter(([, value]) => value !== undefined),
  );

function select<T extends Thing>(
  kind: Kind<T>,
  all: readonly T[],
  { text = '', sort = '', page = 1, pageSize = 24, filters }: ListRequest,
  filterValues?: (one: T) => Values,
): Page<T> {
  const { items, total } = searchWithin(
    all,
    { text, sort, page, filters: askedFilters(filters) },
    {
      text: kind.wordsOf,
      values: (one) => ({ ...valuesOf(kind, one), ...filterValues?.(one) }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}

/** With what is inside of a field, so lists can be narrowed down by a city or a color. */
const valuesOf = ({ fields }: Kind, one: Thing) =>
  Object.assign(
    {},
    ...fields
      .filter(({ kind }) => kind === 'attributes' || kind === 'object')
      .map(({ name }) => valueOf(one, name)),
    one,
  );

function wordsIn(
  field: KindField | undefined,
  value: unknown,
): readonly string[] {
  if (value === undefined) return [];
  switch (field?.kind) {
    case 'items':
      return (value as readonly Readonly<Record<string, string>>[]).flatMap(
        (one) => wordFields(field).map((name) => one[name]),
      );
    case 'list':
      return value as readonly string[];
    case 'format':
      return field.words ? [field.words(value as never)] : [];
    default:
      return [String(value)];
  }
}

const wordFields = ({ fields = [] }: KindField): readonly string[] =>
  fields.flatMap(({ name, kind, nameField }) => [
    ...(nameField ? [nameField] : []),
    ...((kind === 'text' || kind === 'long-text') && name !== 'id'
      ? [name]
      : []),
  ]);
