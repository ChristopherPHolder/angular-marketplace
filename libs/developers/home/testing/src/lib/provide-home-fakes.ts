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
import { ApiRequest } from '@marketplace/entities/api-request/model';
import {
  ApiRequestRepositoryFake,
  apiRequestMother,
  provideApiRequestRepositoryFake,
} from '@marketplace/entities/api-request/testing';
import { App } from '@marketplace/entities/app/model';
import {
  AppRepositoryFake,
  appMother,
  provideAppRepositoryFake,
} from '@marketplace/entities/app/testing';
import { Webhook } from '@marketplace/entities/webhook/model';
import {
  WebhookRepositoryFake,
  provideWebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface HomeSeed {
  readonly apps?: readonly App[];
  readonly apiRequests?: readonly ApiRequest[];
  readonly webhooks?: readonly Webhook[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideHomeFakes({ apps: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AppRepositoryFake).refuse(500)`.
 */
export function provideHomeFakes(seed: HomeSeed = {}): EnvironmentProviders {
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
    provideAppRepositoryFake(),
    provideApiRequestRepositoryFake(),
    provideWebhookRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AppRepositoryFake).setApps(seed.apps ?? appMother.list(5));
      inject(ApiRequestRepositoryFake).setApiRequests(
        seed.apiRequests ?? apiRequestMother.list(5),
      );
      inject(WebhookRepositoryFake).setWebhooks(
        seed.webhooks ?? webhookMother.list(5),
      );
    }),
  ]);
}
