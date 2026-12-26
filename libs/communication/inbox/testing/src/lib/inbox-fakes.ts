import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideRealtimeFake } from '@marketplace/core/realtime/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Notification } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';

/** A market where Ada is signed in, and what it told her. */
export function provideInboxFakes(
  notifications: readonly Notification[],
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({
      market: 'wheels',
      name: 'Wheels',
      modules: ['purchase/offers'],
    }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideRealtimeFake(),
    provideNotificationRepositoryFake(),
    provideEnvironmentInitializer(() =>
      inject(NotificationRepositoryFake).set(notifications),
    ),
  ]);
}
