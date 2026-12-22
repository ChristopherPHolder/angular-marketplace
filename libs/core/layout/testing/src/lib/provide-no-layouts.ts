import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { LayoutRegistry } from '@marketplace/core/layout/util';

/** Nobody arranged the pages of this market, so they show only their own content. */
export function provideNoLayouts(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
  ]);
}
