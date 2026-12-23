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
import { Notification } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { Webhook } from '@marketplace/entities/webhook/model';
import {
  WebhookRepositoryFake,
  provideWebhookRepositoryFake,
  webhookMother,
} from '@marketplace/entities/webhook/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface EventsStreamSeed {
  readonly webhooks?: readonly Webhook[];
  readonly notifications?: readonly Notification[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideEventsStreamFakes({ webhooks: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(WebhookRepositoryFake).refuse(500)`.
 */
export function provideEventsStreamFakes(
  seed: EventsStreamSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'integrations.events-stream.view',
        'integrations.events-stream.manage',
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
    provideWebhookRepositoryFake(),
    provideNotificationRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(WebhookRepositoryFake).setWebhooks(
        seed.webhooks ?? webhookMother.list(5),
      );
      inject(NotificationRepositoryFake).setNotifications(
        seed.notifications ?? notificationMother.list(5),
      );
    }),
  ]);
}
