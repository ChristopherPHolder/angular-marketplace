import { type CleanedWhere, createAdapterFactory } from 'better-auth/adapters';
import type { Records, Storage } from '@marketplace/toolkit/storage';

type Row = Record<string, unknown>;

/** As many programs as may introduce themselves without anybody using them. */
const MOST_UNUSED_CLIENTS = 200;
/** How long we remember that somebody said yes. Nobody lets a program in for longer. */
const REMEMBER_A_YES = 30 * 24 * 60 * 60 * 1000;

/**
 * What Better Auth keeps, next to everything else we keep: one list of records
 * for each of its tables. So it needs no database and no migration of its own,
 * and works wherever the server does.
 */
export const keptIn = (storage: Storage) => {
  const rowsOf = (model: string) => storage.records<Row>(`auth/${model}`);
  const found = (model: string, where: readonly CleanedWhere[] = []) =>
    rowsOf(model)
      .entries()
      .filter(([, row]) => fits(row, where));
  const change = (
    records: Records<Row>,
    [key, row]: readonly [string, Row],
    changes: Row,
  ) => {
    const changed = { ...row, ...changes };
    records.set(key, changed);
    return changed;
  };

  return createAdapterFactory({
    config: {
      adapterId: 'marketplace-storage',
      adapterName: 'The storage of the marketplace',
      supportsNumericIds: false,
      // Everything here survives `JSON.stringify`, and a date doesn't.
      supportsDates: false,
      supportsJSON: true,
      supportsArrays: true,
      transaction: false,
    },
    adapter: () => ({
      create: async ({ model, data }) => {
        forgetOld(storage, model);
        const id = `${data['id']}`;
        // What a program signed counts once, and its id says that it did.
        if (rowsOf(model).get(id))
          throw new Error(`${model} has ${id} already`);
        rowsOf(model).set(id, data);
        return data;
      },
      findOne: async <T>({ model, where }: Asked) =>
        (found(model, where)[0]?.[1] ?? null) as T | null,
      findMany: async <T>({
        model,
        where,
        sortBy,
        offset = 0,
        limit,
      }: Partial<Asked> & {
        readonly model: string;
        readonly sortBy?: { field: string; direction: 'asc' | 'desc' };
        readonly offset?: number;
        readonly limit: number;
      }) => {
        const rows = found(model, where).map(([, row]) => row);
        if (sortBy) {
          const { field, direction } = sortBy;
          const sign = direction === 'asc' ? 1 : -1;
          rows.sort((one, other) => sign * compare(one[field], other[field]));
        }
        return rows.slice(offset, offset + limit) as T[];
      },
      count: async ({ model, where }) => found(model, where).length,
      update: async <T>({ model, where, update }: Asked & { update: T }) => {
        const [first] = found(model, where);
        return first
          ? (change(rowsOf(model), first, update as Row) as T)
          : null;
      },
      updateMany: async ({ model, where, update }) => {
        const all = found(model, where);
        for (const one of all) change(rowsOf(model), one, update);
        return all.length;
      },
      delete: async ({ model, where }) => {
        const [first] = found(model, where);
        if (first) rowsOf(model).delete(first[0]);
      },
      deleteMany: async ({ model, where }) => {
        const all = found(model, where);
        for (const [key] of all) rowsOf(model).delete(key);
        return all.length;
      },
      // Nothing waits in between, so nobody else gets the same code.
      consumeOne: async <T>({ model, where }: Asked) => {
        const [first] = found(model, where);
        if (!first) return null;
        rowsOf(model).delete(first[0]);
        return first[1] as T;
      },
      incrementOne: async <T>({
        model,
        where,
        increment,
        set,
      }: Asked & {
        readonly increment: Record<string, number>;
        readonly set?: Row;
      }) => {
        const [first] = found(model, where);
        if (!first) return null;
        const counted = Object.entries(increment).map(([field, by]) => [
          field,
          Number(first[1][field] ?? 0) + by,
        ]);
        return change(rowsOf(model), first, {
          ...Object.fromEntries(counted),
          ...set,
        }) as T;
      },
    }),
  });
};

interface Asked {
  readonly model: string;
  readonly where: readonly CleanedWhere[];
}

/** All that are joined with `AND`, and one of those with `OR`. */
function fits(row: Row, where: readonly CleanedWhere[]): boolean {
  const either = where.filter(({ connector }) => connector === 'OR');
  return (
    where
      .filter(({ connector }) => connector !== 'OR')
      .every((clause) => isSo(row, clause)) &&
    (!either.length || either.some((clause) => isSo(row, clause)))
  );
}

function isSo(
  row: Row,
  { field, operator, value: asked, mode }: CleanedWhere,
): boolean {
  const plain = (one: unknown) =>
    mode === 'insensitive' && typeof one === 'string'
      ? one.toLowerCase()
      : (one ?? null);
  const has = plain(row[field]);
  const value = Array.isArray(asked) ? asked.map(plain) : plain(asked);
  const among = Array.isArray(value) && value.includes(has);
  switch (operator) {
    case 'in':
      return among;
    case 'not_in':
      return !among;
    case 'ne':
      return has !== value;
    case 'lt':
      return has !== null && value !== null && compare(has, value) < 0;
    case 'lte':
      return has !== null && value !== null && compare(has, value) <= 0;
    case 'gt':
      return has !== null && value !== null && compare(has, value) > 0;
    case 'gte':
      return has !== null && value !== null && compare(has, value) >= 0;
    case 'contains':
      return `${has ?? ''}`.includes(`${value}`);
    case 'starts_with':
      return `${has ?? ''}`.startsWith(`${value}`);
    case 'ends_with':
      return `${has ?? ''}`.endsWith(`${value}`);
    default:
      return has === value;
  }
}

function compare(one: unknown, other: unknown): number {
  if (one === other) return 0;
  return (one as string) < (other as string) ? -1 : 1;
}

/**
 * Nobody tidies up after us, so every new row takes the old ones along: those
 * whose time is over, and programs that nobody let in. Anybody can introduce a
 * program, so there have to be few of those.
 */
function forgetOld(storage: Storage, model: string): void {
  const records = storage.records<Row>(`auth/${model}`);
  const now = Date.now();
  const isPast = (moment: unknown, after = 0) =>
    typeof moment === 'string' && Date.parse(moment) + after <= now;
  for (const [key, { expiresAt, createdAt }] of records.entries()) {
    const isOld = model === 'oauthConsent' && isPast(createdAt, REMEMBER_A_YES);
    if (isOld || isPast(expiresAt)) records.delete(key);
  }
  if (model !== 'oauthClient') return;
  const used = new Set(
    storage
      .records<Row>('auth/oauthConsent')
      .entries()
      .map(([, { clientId }]) => clientId),
  );
  const unused = records
    .entries()
    .filter(([, { clientId }]) => !used.has(clientId));
  for (const [key, { clientId }] of unused.slice(0, -MOST_UNUSED_CLIENTS)) {
    records.delete(key);
    const links = storage.records<Row>('auth/oauthClientResource');
    for (const [link, row] of links.entries()) {
      if (row['clientId'] === clientId) links.delete(link);
    }
  }
}
