import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ApiKey } from '@marketplace/entities/api-key/model';
import {
  ApiKeyRepositoryFake,
  apiKeyMother,
  provideApiKeyRepositoryFake,
} from '@marketplace/entities/api-key/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ApiExplorerSeed {
  readonly apiKeys?: readonly ApiKey[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideApiExplorerFakes({ apiKeys: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ApiKeyRepositoryFake).refuse(500)`.
 */
export function provideApiExplorerFakes(
  seed: ApiExplorerSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideApiKeyRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ApiKeyRepositoryFake).setApiKeys(
        seed.apiKeys ?? apiKeyMother.list(5),
      );
    }),
  ]);
}
