import { BrowserStorage } from './browser-storage';

/** Forgets everything when the page closes. For the server, and for browsers that block storage. */
export class MemoryStorage extends BrowserStorage {
  private readonly values = new Map<string, unknown>();

  get<T>(key: string): T | undefined {
    return this.values.get(key) as T | undefined;
  }

  set(key: string, value: unknown): void {
    this.values.set(key, value);
  }

  remove(key: string): void {
    this.values.delete(key);
  }
}
