import { Effect } from 'effect';
import type { ListRequest, Page } from '@marketplace/core/api/util';
import type { DataSource } from './data-source';
import { Conflict, NotFound, NotPossible, SourceError } from './source-errors';

/** Most of them limit how often we may ask. */
const AT_ONCE = 10;

type Way = 'create' | 'change' | 'remove';

interface Theirs {
  readonly id: string;
}

interface Thing {
  readonly id: string;
  readonly status?: string;
}

/** As much as we need of a `Kind`, which needs what our sources promise. */
interface KindOfThing<T extends Thing> {
  readonly label: string;
  readonly labelMany: string;
  select(all: readonly T[], request?: ListRequest): Page<T>;
  canBecome(one: Pick<T, 'status'>, next: string): boolean;
}

interface ReadableAccount<Row, Resource> {
  readonly provider: string;
  all(resource: Resource): Effect.Effect<readonly Row[], SourceError>;
  one(
    resource: Resource,
    id: string,
  ): Effect.Effect<Row | undefined, SourceError>;
}

interface WritableAccount<Row, Input, Resource>
  extends ReadableAccount<Row, Resource> {
  create(resource: Resource, input: Input): Effect.Effect<Row, SourceError>;
  change(
    resource: Resource,
    id: string,
    input: Input,
  ): Effect.Effect<Row, SourceError>;
  remove(resource: Resource, id: string): Effect.Effect<void, SourceError>;
}

/** What is special about one kind of thing at a provider. The rest works the same for all of them. */
export interface ReadRules<T extends Thing, Row, Resource> {
  readonly kind: KindOfThing<T>;
  readonly account: ReadableAccount<NoInfer<Row>, NoInfer<Resource>>;
  /** What they call it, in their addresses. */
  readonly resource: Resource;
  readonly toOwnId: (id: string) => string;
  readonly toOurs: (theirs: Row) => T;
}

export interface WriteRules<T extends Thing, Draft, Row, Input, Resource>
  extends ReadRules<T, Row, Resource> {
  readonly account: WritableAccount<
    NoInfer<Row>,
    NoInfer<Input>,
    NoInfer<Resource>
  >;
  readonly toTheirs: (ours: Draft) => Input;
  readonly cannot?: readonly Way[];
}

/** Lists and finds what a provider keeps, and changes nothing there. */
export function readOnlySource<
  T extends Thing,
  Draft,
  Row extends Theirs,
  Resource extends string,
>({
  kind,
  account,
  resource,
  toOwnId,
  toOurs,
}: ReadRules<T, Row, Resource>): DataSource<T, Draft> {
  const refuse = (what: string) => {
    const things = kind.labelMany.toLowerCase();
    return Effect.fail(
      new NotPossible({
        message: `Nobody can ${what} ${things} in the ${account.provider} from here`,
      }),
    );
  };
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: (request) =>
      Effect.map(account.all(resource), (all) =>
        kind.select(all.map(toOurs), request),
      ),
    find: (ids) =>
      Effect.forEach(ids, (id) => account.one(resource, toOwnId(id)), {
        concurrency: AT_ONCE,
      }).pipe(
        Effect.map((found) =>
          found.filter((one) => one !== undefined).map(toOurs),
        ),
      ),
    create: () => refuse('make'),
    change: () => refuse('change'),
    remove: () => refuse('remove'),
  };
}

/** Lists, finds, makes and changes what a provider keeps, apart from what it `cannot`. */
export function providerSource<
  T extends Thing,
  Draft,
  Row extends Theirs,
  Input,
  Resource extends string,
>({
  toTheirs,
  cannot = [],
  ...rules
}: WriteRules<T, Draft, Row, Input, Resource>): DataSource<T, Draft> {
  const { kind, account, resource, toOwnId, toOurs } = rules;
  const reading = readOnlySource<T, Draft, Row, Resource>(rules);
  const label = kind.label.toLowerCase();
  const source: DataSource<T, Draft> = {
    ...reading,
    cannot,
    create: (draft) =>
      Effect.map(account.create(resource, toTheirs(draft)), toOurs),
    change: Effect.fnUntraced(function* (id, changes) {
      const theirs = yield* account.one(resource, toOwnId(id));
      if (!theirs) {
        return yield* new NotFound({ message: `There is no ${label} ${id}` });
      }
      const before = toOurs(theirs);
      const { status } = changes as { readonly status?: string };
      if (status && !kind.canBecome(before, status)) {
        return yield* new Conflict({
          message: `This ${label} is ${before.status} and can't become ${status}`,
        });
      }
      const after = toTheirs({ ...before, ...changes } as unknown as Draft);
      return toOurs(yield* account.change(resource, theirs.id, after));
    }),
    remove: (id) => account.remove(resource, toOwnId(id)),
  };
  return {
    ...source,
    ...(cannot.includes('create') && { create: reading.create }),
    ...(cannot.includes('change') && { change: reading.change }),
    ...(cannot.includes('remove') && { remove: reading.remove }),
  };
}
