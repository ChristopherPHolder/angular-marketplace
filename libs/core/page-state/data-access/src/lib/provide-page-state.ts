import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { PageAddress } from '@marketplace/core/page-state/util';
import { RouterPageAddress } from './router-page-address';

/** Keeps what widgets share in the real address, where a key asks for that. */
export function providePageState(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RouterPageAddress,
    { provide: PageAddress, useExisting: RouterPageAddress },
  ]);
}
