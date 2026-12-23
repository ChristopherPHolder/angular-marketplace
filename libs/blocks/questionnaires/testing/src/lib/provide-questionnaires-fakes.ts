import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';

/** A market to test in: `providers: [provideQuestionnairesFakes({ language: 'de' })]`. */
export function provideQuestionnairesFakes(
  market: ConfigurationLayer = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels', ...market }),
  ]);
}
