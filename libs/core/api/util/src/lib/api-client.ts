export type QueryParams = Readonly<
  Record<string, string | number | boolean | undefined>
>;

/**
 * Talks to our own backend, the only one the app knows.
 * Paths are relative to `/api`. Rejects with an `ApiError`.
 * `core/api/data-access` provides it.
 */
export abstract class ApiClient {
  /** The same request made twice at once is sent once. */
  abstract get<T>(path: string, params?: QueryParams): Promise<T>;
  /**
   * Asks for what somebody is about to need. The next `get()` of the same takes
   * that answer, if it comes soon.
   */
  abstract ahead(path: string, params?: QueryParams): void;
  abstract post<T>(path: string, body?: unknown): Promise<T>;
  abstract put<T>(path: string, body?: unknown): Promise<T>;
  abstract delete(path: string): Promise<void>;
}
