import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';

/** How to get to a provider. Replaced in tests, and by a stand-in in the demo. */
export interface Reach {
  readonly fetch: typeof globalThis.fetch;
  /** The secret key. It never leaves our server. */
  readonly key: string;
  readonly wait: (milliseconds: number) => Promise<void>;
  readonly now: () => Date;
}

export interface ProviderRequest {
  readonly method: string;
  readonly path: string;
  readonly body?: unknown;
  /** The same for every attempt, for providers that promise to do nothing twice. */
  readonly once: string;
}

/** Trying more often only makes a busy system busier. */
const ATTEMPTS = 3;

/**
 * What one market has at a provider. Waits when they ask for it, tries again, and tells
 * what went wrong in our terms. How they want to be asked is up to each of them.
 */
export abstract class ProviderAccount {
  /** Where all their paths start. */
  protected abstract readonly address: string;
  /** What we call them, such as `shop system`. */
  abstract readonly provider: string;
  protected readonly contentType: string = 'application/json';
  protected readonly market: string;

  constructor(
    readonly configuration: MarketConfiguration,
    protected readonly reach: Reach,
  ) {
    this.market = configuration.market;
  }

  /** How they want to see our key, and whatever else they ask for. */
  protected abstract headersOf(
    request: ProviderRequest,
  ): HeadersInit | Promise<HeadersInit>;

  /** Why they refused, wherever that stands in their answer. */
  protected abstract reasonIn(answer: object): string | undefined;

  /** How long they want us to wait, in milliseconds. */
  protected pauseIn(response: Response, _attempt: number): number {
    return secondsIn(response, 1);
  }

  protected isFine(response: Response): boolean {
    return response.ok;
  }

  /** Whether something changed on our side, so asking again right away can help. */
  protected canAskAgain(_response: Response): boolean {
    return false;
  }

  protected async send(
    method: string,
    path: string,
    body?: unknown,
    once: string = crypto.randomUUID(),
  ): Promise<Response> {
    const request: ProviderRequest = { method, path, body, once };
    for (let attempt = 1; ; attempt++) {
      const response = await this.reachOut(path, {
        method,
        headers: await this.allHeadersOf(request),
        ...(body !== undefined && { body: written(body) }),
      });
      if (this.isFine(response)) return response;
      if (attempt < ATTEMPTS) {
        if (this.canAskAgain(response)) continue;
        if (response.status === 429) {
          await this.reach.wait(this.pauseIn(response, attempt));
          continue;
        }
      }
      const answer = (await response.json().catch(() => ({}))) as object;
      throw this.refusal(response.status, this.reasonIn(answer));
    }
  }

  protected refusal(status: number, reason?: string): ApiError {
    return new ApiError(
      ourStatus(status),
      reason ?? `The ${this.provider} refused, and didn’t say why`,
    );
  }

  protected async reachOut(path: string, init: RequestInit): Promise<Response> {
    try {
      return await this.reach.fetch(this.address + path, init);
    } catch {
      throw new ApiError(0, `The ${this.provider} doesn’t answer`);
    }
  }

  private async allHeadersOf(request: ProviderRequest): Promise<Headers> {
    const headers = new Headers(await this.headersOf(request));
    // A form says itself what it is.
    if (request.body !== undefined && !isForm(request.body))
      headers.set('Content-Type', this.contentType);
    return headers;
  }
}

/** One page of a list, and the path to the one after it. */
export interface ProviderPage<T> {
  readonly items: readonly T[];
  readonly next?: string | null | false;
}

export interface PageRequest {
  /** How many came before this page. */
  readonly before: number;
  /** The path to the same list, asked like this. */
  readonly ask: (query: string) => string;
}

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
  protected readonly changesWith: string = 'PUT';

  protected abstract pageIn(
    answer: unknown,
    request: PageRequest,
    response: Response,
  ): ProviderPage<unknown>;

  /** Everything of one kind, however many pages that takes. */
  async all<R extends keyof Records & string>(
    resource: R,
  ): Promise<readonly Records[R][]> {
    const found: Records[R][] = [];
    const ask = (query: string) => this.listPath(resource, query);
    let path: string | null | false | undefined = ask(this.firstPage);
    while (path) {
      const response = await this.send('GET', path);
      const { items, next } = this.pageIn(
        await response.json(),
        { before: found.length, ask },
        response,
      );
      found.push(...(items as readonly Records[R][]));
      path = next;
    }
    return found;
  }

  async one<R extends keyof Records & string>(
    resource: R,
    id: string,
  ): Promise<Records[R] | undefined> {
    try {
      return await this.read<R>(
        await this.send('GET', this.path(resource, id)),
      );
    } catch (error) {
      if (error instanceof ApiError && error.isMissing) return undefined;
      throw error;
    }
  }

  async create<R extends keyof Inputs & keyof Records & string>(
    resource: R,
    input: Inputs[R],
  ): Promise<Records[R]> {
    return this.read<R>(
      await this.send('POST', this.path(resource), this.wrap(input)),
    );
  }

  async change<R extends keyof Inputs & keyof Records & string>(
    resource: R,
    id: string,
    input: Inputs[R],
  ): Promise<Records[R]> {
    return this.read<R>(
      await this.send(
        this.changesWith,
        this.path(resource, id),
        this.wrap(input),
      ),
    );
  }

  async remove(resource: keyof Inputs & string, id: string): Promise<void> {
    await this.send('DELETE', this.path(resource, id));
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

  private async read<R extends keyof Records>(
    response: Response,
  ): Promise<Records[R]> {
    return this.unwrap(await response.json()) as Records[R];
  }
}

/** What stands in `Retry-After`, in milliseconds. */
export const secondsIn = (response: Response, otherwise: number): number =>
  Number(response.headers.get('Retry-After') ?? otherwise) * 1000;

const isForm = (body: unknown): body is URLSearchParams =>
  body instanceof URLSearchParams;

const written = (body: unknown) => (isForm(body) ? body : JSON.stringify(body));

/** A wrong key is our problem, and nothing a visitor could solve by signing in. */
function ourStatus(status: number): number {
  if (status === 401 || status === 403 || status >= 500) return 502;
  if (status === 429) return 503;
  return status === 400 ? 422 : status;
}
