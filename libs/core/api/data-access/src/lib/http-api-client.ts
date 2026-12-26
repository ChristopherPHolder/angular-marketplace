import { HttpClient, HttpParams } from '@angular/common/http';
import { REQUEST, Service, inject } from '@angular/core';
import { ApiClient, ApiError, QueryParams } from '@marketplace/core/api/util';
import {
  Observable,
  catchError,
  firstValueFrom,
  retry,
  throwError,
  timer,
} from 'rxjs';
import { toApiError } from './to-api-error';

const RETRIES = 2;
const RETRY_DELAY = 300;
/** Milliseconds somebody who points at a link has to open it. */
const KEPT_AHEAD = 10_000;

@Service({ autoProvided: false })
export class HttpApiClient extends ApiClient {
  private readonly http = inject(HttpClient);
  private readonly running = new Map<string, Promise<unknown>>();
  /** Asked for before anybody needed it. */
  private readonly early = new Map<string, Promise<unknown>>();
  private readonly options = {
    headers: forwardedHeaders(),
    // What the browser should start with is sent along by whoever loads it.
    transferCache: false,
  };

  get<T>(path: string, params: QueryParams = {}): Promise<T> {
    const query = queryOf(params);
    const key = `${path}?${query}`;
    const same = this.early.get(key) ?? this.running.get(key);
    this.early.delete(key);
    if (same) return same as Promise<T>;

    const answer = firstValueFrom(
      this.http
        .get<T>(urlOf(path), { ...this.options, params: query })
        .pipe(rejectWithApiError(), retryWhenTemporary()),
    ).finally(() => {
      if (this.running.get(key) === answer) this.running.delete(key);
    });
    this.running.set(key, answer);
    return answer;
  }

  ahead(path: string, params: QueryParams = {}): void {
    const key = `${path}?${queryOf(params)}`;
    if (this.early.has(key)) return;
    const answer = this.get(path, params);
    this.early.set(key, answer);
    const forget = () => {
      if (this.early.get(key) === answer) this.early.delete(key);
    };
    setTimeout(forget, KEPT_AHEAD);
    // Whoever really needs it asks again.
    answer.catch(forget);
  }

  post<T>(path: string, body?: unknown): Promise<T> {
    return this.write(this.http.post<T>(urlOf(path), body, this.options));
  }

  put<T>(path: string, body?: unknown): Promise<T> {
    return this.write(this.http.put<T>(urlOf(path), body, this.options));
  }

  delete(path: string): Promise<void> {
    return this.write(this.http.delete<void>(urlOf(path), this.options));
  }

  /** Never repeated: the backend may have done it although we heard nothing. */
  private write<T>(request: Observable<T>): Promise<T> {
    return firstValueFrom(request.pipe(rejectWithApiError())).finally(() => {
      // Answers still on their way can be from before this change: don't share them.
      this.running.clear();
      this.early.clear();
    });
  }
}

const urlOf = (path: string) => `/api/${path}`;

/** While rendering on the server, asks as the person whose page it is. */
function forwardedHeaders(): Record<string, string> {
  const cookie = inject(REQUEST, { optional: true })?.headers.get('cookie');
  return cookie ? { cookie } : {};
}

const queryOf = (params: QueryParams) =>
  new HttpParams({ fromObject: withoutEmpty(params) });

function withoutEmpty(params: QueryParams) {
  return Object.fromEntries(
    Object.entries(params).flatMap(([name, value]) =>
      value === undefined ? [] : [[name, value]],
    ),
  );
}

function rejectWithApiError<T>() {
  return catchError<T, Observable<never>>((error: unknown) =>
    throwError(() => toApiError(error)),
  );
}

function retryWhenTemporary<T>() {
  return retry<T>({
    count: RETRIES,
    delay: (error: ApiError, attempt) =>
      error.isTemporary
        ? timer(RETRY_DELAY * attempt)
        : throwError(() => error),
  });
}
