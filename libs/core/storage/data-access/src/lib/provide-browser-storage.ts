import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  EnvironmentProviders,
  PLATFORM_ID,
  inject,
  makeEnvironmentProviders,
} from '@angular/core';
import { BrowserStorage, MemoryStorage } from '@marketplace/core/storage/util';
import { LocalStorage } from './local-storage';

export function provideBrowserStorage(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: BrowserStorage,
      useFactory: () => {
        const storage = isPlatformBrowser(inject(PLATFORM_ID))
          ? openLocalStorage(inject(DOCUMENT))
          : undefined;
        return storage ? new LocalStorage(storage) : new MemoryStorage();
      },
    },
  ]);
}

/** Only touching it already fails in browsers that block storage. */
function openLocalStorage(document: Document): Storage | undefined {
  try {
    return document.defaultView?.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}
