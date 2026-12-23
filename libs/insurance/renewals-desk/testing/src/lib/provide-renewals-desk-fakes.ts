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
import { Cover } from '@marketplace/entities/cover/model';
import {
  CoverRepositoryFake,
  coverMother,
  provideCoverRepositoryFake,
} from '@marketplace/entities/cover/testing';
import { Notification } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RenewalsDeskSeed {
  readonly covers?: readonly Cover[];
  readonly notifications?: readonly Notification[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRenewalsDeskFakes({ covers: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CoverRepositoryFake).refuse(500)`.
 */
export function provideRenewalsDeskFakes(
  seed: RenewalsDeskSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'insurance.renewals-desk.view',
        'insurance.renewals-desk.manage',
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
    provideCoverRepositoryFake(),
    provideNotificationRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CoverRepositoryFake).setCovers(seed.covers ?? coverMother.list(5));
      inject(NotificationRepositoryFake).setNotifications(
        seed.notifications ?? notificationMother.list(5),
      );
    }),
  ]);
}
