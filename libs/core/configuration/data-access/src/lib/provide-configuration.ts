import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ConfigurationLoader } from './configuration-loader';

/** Goes with `marketGuard` on the route `:market`. */
export function provideConfiguration(): EnvironmentProviders {
  return makeEnvironmentProviders([ConfigurationLoader]);
}
