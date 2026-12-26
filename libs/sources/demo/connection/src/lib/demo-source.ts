import { Effect } from 'effect';
import type { ListRequest, Page } from '@marketplace/core/api/util';
import type { Kind } from '@marketplace/core/kinds/util';
import { Conflict, DataSource, NotFound } from '@marketplace/core/sources/util';
import { rightNow } from './demo-connection';
import type { DemoTable } from './demo-table';

interface Kept {
  readonly id: string;
  readonly status?: string;
}

/**
 * What is special about one kind of thing. The rest works the same for all of them.
 * Whatever depends on the time is told what time it is, as `now`.
 */
export interface DemoRules<T extends Raw, Draft, Raw extends Kept> {
  readonly kind: Pick<Kind<T>, 'label' | 'select' | 'canBecome'>;
  readonly table: DemoTable<T>;
  /** Only when something has to be counted before it is sorted. */
  readonly select?: (
    items: readonly T[],
    request: ListRequest | undefined,
    now: string,
  ) => Page<T>;
  /** Fills in what nobody is asked for, such as when something was made. */
  readonly begin: (draft: Draft, id: string, now: string) => Raw;
  /** Adds names and sums, every time it was made or changed. */
  readonly settle: (item: Raw, now: string) => T;
  /** Remembers when it was changed. */
  readonly touch?: (item: T, now: string, before: T) => T;
  /** Why this can't be made, in words for people. Asked before there is anything. */
  readonly check?: (draft: Draft, now: string) => string | undefined;
  /** Why it can't be like this, in words for people. Asked for a new one and after every change. */
  readonly problem?: (
    after: T,
    before: T | undefined,
    now: string,
  ) => string | undefined;
  /** For what happens somewhere else because of it. */
  readonly made?: (item: T) => void;
}

/**
 * Really lists, finds, makes and changes things, all of it in memory. Between the
 * check and what is written because of it nothing else gets a turn.
 */
export function demoSource<T extends Raw, Draft, Raw extends Kept>({
  kind,
  table,
  select = (items, request) => kind.select(items, request),
  begin,
  settle,
  touch = (item) => item,
  check = () => undefined,
  problem = () => undefined,
  made,
}: DemoRules<T, Draft, Raw>): DataSource<T, Draft> {
  const label = kind.label.toLowerCase();
  const missing = (id: string) =>
    new NotFound({ message: `There is no ${label} ${id}` });
  return {
    list: (request) =>
      Effect.map(rightNow, (now) => select(table.all(), request, now)),
    find: (ids) =>
      Effect.sync(() =>
        ids.map((id) => table.get(id)).filter((item) => item !== undefined),
      ),
    create: Effect.fnUntraced(function* (draft) {
      const now = yield* rightNow;
      const refused = check(draft, now);
      if (refused) return yield* new Conflict({ message: refused });
      const after = settle(begin(draft, table.nextId(), now), now);
      const reason = problem(after, undefined, now);
      if (reason) return yield* new Conflict({ message: reason });
      const item = table.put(after);
      made?.(item);
      return item;
    }),
    change: Effect.fnUntraced(function* (id, changes) {
      const now = yield* rightNow;
      const before = table.get(id);
      if (!before) return yield* missing(id);
      const changed: T = { ...before, ...changes, id: before.id };
      if (changed.status && !kind.canBecome(before, changed.status)) {
        return yield* new Conflict({
          message: `This ${label} is ${before.status} and can't become ${changed.status}`,
        });
      }
      const after = settle(touch(changed, now, before), now);
      const reason = problem(after, before, now);
      if (reason) return yield* new Conflict({ message: reason });
      return table.put(after);
    }),
    remove: (id) =>
      Effect.suspend(() => (table.delete(id) ? Effect.void : missing(id))),
  };
}
