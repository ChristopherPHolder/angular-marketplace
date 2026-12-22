import { BrowserStorage, MemoryStorage } from '@marketplace/core/storage/util';

/** Keeps other scripts on the same address, and us, out of each other's way. */
const PREFIX = 'marketplace:';

export class LocalStorage extends BrowserStorage {
  /** What didn't fit. Better gone after this visit than lost right away. */
  private readonly overflow = new MemoryStorage();

  constructor(private readonly storage: Storage) {
    super();
  }

  get<T>(key: string): T | undefined {
    return this.overflow.get<T>(key) ?? this.read<T>(key);
  }

  set(key: string, value: unknown): void {
    if (value === undefined) return this.remove(key);
    this.overflow.remove(key);
    try {
      this.storage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      this.storage.removeItem(PREFIX + key);
      this.overflow.set(key, value);
    }
  }

  remove(key: string): void {
    this.overflow.remove(key);
    this.storage.removeItem(PREFIX + key);
  }

  private read<T>(key: string): T | undefined {
    try {
      return JSON.parse(this.storage.getItem(PREFIX + key) ?? '') as T;
    } catch {
      // Never kept, or changed by somebody else into something unreadable.
      return undefined;
    }
  }
}
