/**
 * Keeps small things in this browser. On the server it is always empty.
 * `core/storage/data-access` provides it.
 */
export abstract class BrowserStorage {
  abstract get<T>(key: string): T | undefined;
  abstract set(key: string, value: unknown): void;
  abstract remove(key: string): void;
}
