/** What every list can be asked for. */
export interface ListRequest {
  readonly text?: string;
  /** A field, or `-field` for the highest first. */
  readonly sort?: string;
  /** Starts at 1. */
  readonly page?: number;
  readonly pageSize?: number;
  /** Only the ones with these values: `open`, `open,sold`, `100..500` or `2026-03-01..`. */
  readonly filters?: Readonly<Record<string, string>>;
  /**
   * Only what the person who asks bought, or only what they sell. Our server
   * knows which that is. Somebody can do both, and see both without it.
   */
  readonly side?: Side;
}

export type Side = 'buying' | 'selling';

export interface Page<T> {
  readonly items: readonly T[];
  /** On all pages together. */
  readonly total: number;
  readonly page: number;
  readonly pageSize: number;
}

/**
 * What the app asks for one kind of thing, whoever answers. The sources on our
 * server and the repositories in the browser both do this. Rejects with an
 * `ApiError`: 404 for one that doesn't exist, 405 for what it can't do, 409 for
 * a change that isn't allowed now.
 */
export interface DataSource<T, Draft> {
  /**
   * What this system can't do, so the button isn't shown. Without it, everything
   * works. Only sources say so: they know a thing the way their system does.
   */
  readonly cannot?: readonly ('create' | 'change' | 'remove')[];
  list(request?: ListRequest): Promise<Page<T>>;
  /** In the order asked for. What doesn't exist is left out. */
  find(ids: readonly string[]): Promise<readonly T[]>;
  create(draft: Draft): Promise<T>;
  change(id: string, changes: Partial<Draft>): Promise<T>;
  remove(id: string): Promise<void>;
}

/** Turns a request into the parameters of an address, and leaves out what isn't set. */
export function toQueryParams(
  request: ListRequest,
): Record<string, string | number | undefined> {
  const { text, sort, page, pageSize, filters, side } = request;
  return {
    side,
    text: text || undefined,
    sort: sort || undefined,
    page,
    pageSize,
    ...Object.fromEntries(
      Object.entries(filters ?? {}).map(([name, value]) => [
        `filter.${name}`,
        value,
      ]),
    ),
  };
}

/** The other way around, for the server. Ignores what makes no sense. */
export function fromQueryParams(
  params: Readonly<Record<string, unknown>>,
  maxPageSize = 100,
): ListRequest {
  const text = (value: unknown) =>
    typeof value === 'string' ? value : undefined;
  const whole = (value: unknown, max: number) => {
    const number = Number(value);
    return Number.isInteger(number) && number > 0
      ? Math.min(number, max)
      : undefined;
  };
  const side = params['side'];
  return {
    ...(side === 'buying' || side === 'selling' ? { side } : {}),
    text: text(params['text']),
    sort: text(params['sort']),
    page: whole(params['page'], Number.MAX_SAFE_INTEGER),
    pageSize: whole(params['pageSize'], maxPageSize),
    filters: Object.fromEntries(
      Object.entries(params).flatMap(([name, value]) =>
        name.startsWith('filter.') && typeof value === 'string'
          ? [[name.slice('filter.'.length), value]]
          : [],
      ),
    ),
  };
}
