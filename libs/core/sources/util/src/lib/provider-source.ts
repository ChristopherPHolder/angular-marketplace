import { ApiError, DataSource } from '@marketplace/core/api/util';
import type { Kind, Thing } from '@marketplace/core/kinds/util';

type Way = 'create' | 'change' | 'remove';

interface Theirs {
  readonly id: string;
}

interface ReadableAccount<Row, Resource> {
  readonly provider: string;
  all(resource: Resource): Promise<readonly Row[]>;
  one(resource: Resource, id: string): Promise<Row | undefined>;
}

interface WritableAccount<Row, Input, Resource>
  extends ReadableAccount<Row, Resource> {
  create(resource: Resource, input: Input): Promise<Row>;
  change(resource: Resource, id: string, input: Input): Promise<Row>;
  remove(resource: Resource, id: string): Promise<void>;
}

/** What is special about one kind of thing at a provider. The rest works the same for all of them. */
export interface ReadRules<T extends Thing, Row, Resource> {
  readonly kind: Kind<T>;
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
  const refuse = async (what: string): Promise<never> => {
    const things = kind.labelMany.toLowerCase();
    throw new ApiError(
      405,
      `Nobody can ${what} ${things} in the ${account.provider} from here`,
    );
  };
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      kind.select((await account.all(resource)).map(toOurs), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one(resource, toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toOurs);
    },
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
    create: async (draft) =>
      toOurs(await account.create(resource, toTheirs(draft))),
    async change(id, changes) {
      const theirs = await account.one(resource, toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no ${label} ${id}`);
      const before = toOurs(theirs);
      const { status } = changes as { readonly status?: string };
      if (status && !kind.canBecome(before, status)) {
        throw new ApiError(
          409,
          `This ${label} is ${before.status} and can't become ${status}`,
        );
      }
      const after = toTheirs({ ...before, ...changes } as unknown as Draft);
      return toOurs(await account.change(resource, theirs.id, after));
    },
    remove: (id) => account.remove(resource, toOwnId(id)),
  };
  return {
    ...source,
    ...(cannot.includes('create') && { create: reading.create }),
    ...(cannot.includes('change') && { change: reading.change }),
    ...(cannot.includes('remove') && { remove: reading.remove }),
  };
}
