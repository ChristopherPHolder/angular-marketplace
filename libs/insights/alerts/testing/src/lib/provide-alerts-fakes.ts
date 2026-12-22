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
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { Metric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';
import { Notification } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AlertsSeed {
  readonly metrics?: readonly Metric[];
  readonly notifications?: readonly Notification[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAlertsFakes({ notifications: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MetricRepositoryFake).refuse(500)`.
 */
export function provideAlertsFakes(
  seed: AlertsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['insights.alerts.view', 'insights.alerts.manage'],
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
    provideMetricRepositoryFake(),
    provideNotificationRepositoryFake(),
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
      inject(NotificationRepositoryFake).setNotifications(
        seed.notifications ?? notificationMother.list(5),
      );
    }),
  ]);
}
