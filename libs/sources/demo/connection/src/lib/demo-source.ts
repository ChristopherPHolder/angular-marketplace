import {
  ApiError,
  DataSource,
  ListRequest,
  Page,
} from '@marketplace/core/api/util';
import type { Kind } from '@marketplace/core/kinds/util';
import type { DemoTable } from './demo-table';

interface Kept {
  readonly id: string;
  readonly status?: string;
}

/** What is special about one kind of thing. The rest works the same for all of them. */
export interface DemoRules<T extends Raw, Draft, Raw extends Kept> {
  readonly kind: Pick<Kind<T>, 'label' | 'select' | 'canBecome'>;
  readonly table: DemoTable<T>;
  /** Only when something has to be counted before it is sorted. */
  readonly select?: (items: readonly T[], request?: ListRequest) => Page<T>;
  /** Fills in what nobody is asked for, such as when something was made. */
  readonly begin: (draft: Draft, id: string) => Raw;
  /** Adds names and sums, every time it was made or changed. */
  readonly settle: (item: Raw) => T;
  /** Remembers when it was changed. */
  readonly touch?: (item: T) => T;
  /** Throws an `ApiError` when this can't be made. */
  readonly check?: (draft: Draft) => void;
  /** Why it can't be like this, in words for people. Asked for a new one and after every change. */
  readonly problem?: (after: T, before?: T) => string | undefined;
  /** For what happens somewhere else because of it. */
  readonly made?: (item: T) => void;
}

/** Really lists, finds, makes and changes things, all of it in memory. */
export function demoSource<T extends Raw, Draft, Raw extends Kept>({
  kind,
  table,
  select = kind.select,
  begin,
  settle,
  touch = (item) => item,
  check,
  problem = () => undefined,
  made,
}: DemoRules<T, Draft, Raw>): DataSource<T, Draft> {
  const label = kind.label.toLowerCase();
  const get = (id: string): T => {
    const item = table.get(id);
    if (!item) throw new ApiError(404, `There is no ${label} ${id}`);
    return item;
  };
  const allowed = (after: T, before?: T): T => {
    const reason = problem(after, before);
    if (reason) throw new ApiError(409, reason);
    return after;
  };
  return {
    list: async (request) => select(table.all(), request),
    find: async (ids) =>
      ids.map((id) => table.get(id)).filter((item) => item !== undefined),
    async create(draft) {
      check?.(draft);
      const item = table.put(allowed(settle(begin(draft, table.nextId()))));
      made?.(item);
      return item;
    },
    async change(id, changes) {
      const before = get(id);
      const after: T = { ...before, ...changes, id: before.id };
      if (after.status && !kind.canBecome(before, after.status)) {
        throw new ApiError(
          409,
          `This ${label} is ${before.status} and can't become ${after.status}`,
        );
      }
      return table.put(allowed(settle(touch(after)), before));
    },
    async remove(id) {
      table.delete(get(id).id);
    },
  };
}
