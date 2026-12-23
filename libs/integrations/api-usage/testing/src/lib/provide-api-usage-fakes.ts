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
import { ApiRequest } from '@marketplace/entities/api-request/model';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
  provideApiRequestRepositoryFake,
} from '@marketplace/entities/api-request/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ApiUsageSeed {
  readonly apiRequests?: readonly ApiRequest[];
  readonly apiKeys?: readonly ApiKey[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideApiUsageFakes({ apiRequests: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ApiRequestRepositoryFake).refuse(500)`.
 */
export function provideApiUsageFakes(
  seed: ApiUsageSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'integrations.api-usage.view',
        'integrations.api-usage.manage',
      ],
    }),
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
    provideApiRequestRepositoryFake(),
    provideApiKeyRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ApiRequestRepositoryFake).setApiRequests(
        seed.apiRequests ?? apiRequestMother.list(5),
      );
      inject(ApiKeyRepositoryFake).setApiKeys(
        seed.apiKeys ?? apiKeyMother.list(5),
      );
    }),
  ]);
}
