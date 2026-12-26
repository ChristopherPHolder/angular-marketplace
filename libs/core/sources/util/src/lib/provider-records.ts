import { Effect } from 'effect';
import type { HttpMethod } from 'effect/http';
import { ProviderAccount, ProviderResponse } from './provider-account';
import type { SourceError } from './source-errors';

/** One page of a list, and where the one after it is: for most of them, that is a path. */
export interface ProviderPage<T, Place = string> {
  readonly items: readonly T[];
  readonly next?: Place | null | false;
}

export interface PageRequest {
  /** How many came before this page. */
  readonly before: number;
  /** The path to the same list, asked like this. */
  readonly ask: (query: string) => string;
}

/** Everything in a list, however many pages that takes. */
export const everyPage = Effect.fnUntraced(function* <T, Place>(
  first: Place,
  load: (
    place: Place,
    before: number,
  ) => Effect.Effect<ProviderPage<T, Place>, SourceError>,
): Effect.fn.Return<readonly T[], SourceError> {
  const found: T[] = [];
  let place: Place | null | false | undefined = first;
  do {
    const page: ProviderPage<T, Place> = yield* load(place, found.length);
    found.push(...page.items);
    place = page.next;
  } while (place);
  return found;
});

/**
 * An account with lists of things: every kind has a path of its own, and every thing one
 * below that. `Inputs` are the kinds that can be made and changed from here.
 */
export abstract class ProviderRecords<
  Records extends object,
  Inputs extends object = object,
> extends ProviderAccount {
  /** The query for the first page of a list. */
  protected abstract readonly firstPage: string;
  protected readonly changesWith: HttpMethod.HttpMethod = 'PUT';

  protected abstract pageIn(
    answer: unknown,
    request: PageRequest,
    response: ProviderResponse,
  ): ProviderPage<unknown>;

  /** Everything of one kind. */
  all<R extends keyof Records & string>(
    resource: R,
  ): Effect.Effect<readonly Records[R][], SourceError> {
    const ask = (query: string) => this.listPath(resource, query);
    return everyPage(ask(this.firstPage), (path, before) =>
      this.send('GET', path).pipe(
        Effect.flatMap((response) =>
          Effect.map(
            this.read(response),
            (answer) =>
              this.pageIn(answer, { before, ask }, response) as ProviderPage<
                Records[R]
              >,
          ),
        ),
      ),
    );
  }

  one<R extends keyof Records & string>(
    resource: R,
    id: string,
  ): Effect.Effect<Records[R] | undefined, SourceError> {
    return this.askFor<Records[R]>('GET', this.path(resource, id)).pipe(
      Effect.catchTag('NotFound', () => Effect.undefined),
    );
  }

  create<R extends keyof Inputs & keyof Records & string>(
    resource: R,
    input: Inputs[R],
  ): Effect.Effect<Records[R], SourceError> {
    return this.askFor('POST', this.path(resource), this.wrap(input));
  }

  change<R extends keyof Inputs & keyof Records & string>(
    resource: R,
    id: string,
    input: Inputs[R],
  ): Effect.Effect<Records[R], SourceError> {
    return this.askFor(
      this.changesWith,
      this.path(resource, id),
      this.wrap(input),
    );
  }

  remove(
    resource: keyof Inputs & string,
    id: string,
  ): Effect.Effect<void, SourceError> {
    return Effect.asVoid(this.send('DELETE', this.path(resource, id)));
  }

  protected path(resource: string, id?: string): string {
    return `/${this.market}/${resource}${id ? `/${encodeURIComponent(id)}` : ''}`;
  }

  protected listPath(resource: string, query: string): string {
    return `${this.path(resource)}?${query}`;
  }

  /** For providers that put everything into something else. */
  protected wrap(input: unknown): unknown {
    return input;
  }

  protected unwrap(answer: unknown): unknown {
    return answer;
  }

  private askFor<T>(
    method: HttpMethod.HttpMethod,
    path: string,
    body?: unknown,
  ): Effect.Effect<T, SourceError> {
    return Effect.map(
      this.ask(method, path, body),
      (answer) => this.unwrap(answer) as T,
    );
  }
}
