import { isPlatformBrowser } from '@angular/common';
import {
  EnvironmentProviders,
  Injector,
  PLATFORM_ID,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';

/**
 * `?preview` in the address shows a draft of the studio on top of what is
 * published. The server sends the same page as always, and nobody else
 * downloads any of this.
 */
export function providePreview(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      const injector = inject(Injector);
      if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
      if (!new URLSearchParams(location.search).has('preview')) return;
      void import('./draft-preview').then(({ DraftPreview }) =>
        injector.get(DraftPreview).start(),
      );
    }),
  ]);
}
