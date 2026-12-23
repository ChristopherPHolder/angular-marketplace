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
import { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';
import {
  WebhookDeliveryRepositoryFake,
  provideWebhookDeliveryRepositoryFake,
  webhookDeliveryMother,
} from '@marketplace/entities/webhook-delivery/testing';
import { Webhook } from '@marketplace/entities/webhook/model';
import {
  WebhookRepositoryFake,
  provideWebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface WebhooksSeed {
  readonly webhooks?: readonly Webhook[];
  readonly webhookDeliveries?: readonly WebhookDelivery[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideWebhooksFakes({ webhooks: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(WebhookRepositoryFake).refuse(500)`.
 */
export function provideWebhooksFakes(
  seed: WebhooksSeed = {},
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
    provideWebhookRepositoryFake(),
    provideWebhookDeliveryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(WebhookRepositoryFake).setWebhooks(
        seed.webhooks ?? webhookMother.list(5),
      );
      inject(WebhookDeliveryRepositoryFake).setWebhookDeliveries(
        seed.webhookDeliveries ?? webhookDeliveryMother.list(5),
      );
    }),
  ]);
}
