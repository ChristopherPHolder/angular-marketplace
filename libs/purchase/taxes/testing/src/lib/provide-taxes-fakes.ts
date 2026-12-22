import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';

/** A market to test in: `providers: [provideTaxesFakes({ language: 'de' })]`. */
export function provideTaxesFakes(
  market: ConfigurationLayer = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels', ...market }),
  ]);
}
