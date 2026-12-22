import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { BrowserStorage, MemoryStorage } from '@marketplace/core/storage/util';

/** Starts empty in every test. Arrange with `set()`, look with `get()`. */
@Service({ autoProvided: false })
export class BrowserStorageFake extends MemoryStorage {
  /** Keeps a copy, as the browser does, so later changes to `value` don't leak in. */
  override set(key: string, value: unknown): void {
    super.set(key, structuredClone(value));
  }
}

export function provideBrowserStorageFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BrowserStorageFake,
    { provide: BrowserStorage, useExisting: BrowserStorageFake },
  ]);
}
