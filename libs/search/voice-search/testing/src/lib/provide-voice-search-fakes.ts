import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { provideCategoryRepositoryFake } from '@marketplace/entities/category/testing';

/** A market to test in: `providers: [provideVoiceSearchFakes({ language: 'de' })]`. */
export function provideVoiceSearchFakes(
  market: ConfigurationLayer = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels', ...market }),
    provideCategoryRepositoryFake(),
  ]);
}
