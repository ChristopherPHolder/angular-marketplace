import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiClient, ApiError, QueryParams } from '@marketplace/core/api/util';

export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export interface ApiRequest {
  readonly method: ApiMethod;
  readonly path: string;
  readonly params: QueryParams;
  readonly body: unknown;
}

/** The answer, a promise of it, or a function that makes it from the request. */
export type ApiAnswer =
  | ((request: ApiRequest) => unknown)
  | object
  | string
  | number
  | boolean
  | null
  | undefined;

/**
 * A backend that knows only what the test told it.
 *
 * ```ts
 * const api = TestBed.inject(ApiClientFake);
 * api.onGet('bag', { lines: [] });
 * api.onGet('listings', ({ params }) => search(params['q']));
 * api.onGet('reviews', new Promise(() => undefined)); // keeps loading
 * api.fail('POST', 'offers', 409, 'Already sold');
 *
 * expect(api.writes).toMatchObject([{ method: 'PUT', path: 'bag/lines/1' }]);
 * ```
 *
 * Reading something it wasn't told about fails and says so. A write it wasn't
 * told about succeeds with nothing, because `writes` shows that it happened.
 */
@Service({ autoProvided: false })
export class ApiClientFake extends ApiClient {
  private readonly answers = new Map<string, ApiAnswer>();
  private readonly requests: ApiRequest[] = [];

  /** Everything that was read, oldest first. */
  get reads(): readonly ApiRequest[] {
    return this.requests.filter(({ method }) => method === 'GET');
  }

  /** Everything that was sent, oldest first, also when it failed. */
  get writes(): readonly ApiRequest[] {
    return this.requests.filter(({ method }) => method !== 'GET');
  }

  onGet(path: string, answer: ApiAnswer): this {
    return this.on('GET', path, answer);
  }

  onPost(path: string, answer: ApiAnswer): this {
    return this.on('POST', path, answer);
  }

  onPut(path: string, answer: ApiAnswer): this {
    return this.on('PUT', path, answer);
  }

  onDelete(path: string, answer: ApiAnswer): this {
    return this.on('DELETE', path, answer);
  }

  /** Until another answer is set for the same request. Status 0 is no connection. */
  fail(
    method: ApiMethod,
    path: string,
    status = 500,
    message = 'It failed on purpose',
  ): this {
    return this.on(method, path, () => {
      throw new ApiError(status, message);
    });
  }

  get<T>(path: string, params: QueryParams = {}): Promise<T> {
    return this.answer<T>({ method: 'GET', path, params, body: undefined });
  }

  ahead(path: string, params: QueryParams = {}): void {
    this.get(path, params).catch(() => undefined);
  }

  post<T>(path: string, body?: unknown): Promise<T> {
    return this.answer<T>({ method: 'POST', path, params: {}, body });
  }

  put<T>(path: string, body?: unknown): Promise<T> {
    return this.answer<T>({ method: 'PUT', path, params: {}, body });
  }

  delete(path: string): Promise<void> {
    return this.answer<void>({
      method: 'DELETE',
      path,
      params: {},
      body: undefined,
    });
  }

  private on(method: ApiMethod, path: string, answer: ApiAnswer): this {
    this.answers.set(`${method} ${path}`, answer);
    return this;
  }

  private async answer<T>(request: ApiRequest): Promise<T> {
    this.requests.push(request);
    const key = `${request.method} ${request.path}`;
    if (request.method === 'GET' && !this.answers.has(key)) {
      const known = [...this.answers.keys()].join(', ') || 'nothing';
      throw new Error(
        `ApiClientFake has no answer for "${key}". It knows: ${known}.`,
      );
    }
    const answer = this.answers.get(key);
    return (await (typeof answer === 'function'
      ? answer(request)
      : answer)) as T;
  }
}

export function provideApiClientFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ApiClientFake,
    { provide: ApiClient, useExisting: ApiClientFake },
  ]);
}
