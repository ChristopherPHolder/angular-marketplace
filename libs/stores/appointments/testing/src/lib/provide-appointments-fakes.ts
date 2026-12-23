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
import { Booking } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  bookingMother,
  provideBookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { Store } from '@marketplace/entities/store/model';
import {
  StoreRepositoryFake,
  provideStoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AppointmentsSeed {
  readonly bookings?: readonly Booking[];
  readonly stores?: readonly Store[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAppointmentsFakes({ bookings: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(BookingRepositoryFake).refuse(500)`.
 */
export function provideAppointmentsFakes(
  seed: AppointmentsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['stores.appointments.view', 'stores.appointments.manage'],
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
    provideBookingRepositoryFake(),
    provideStoreRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(BookingRepositoryFake).setBookings(
        seed.bookings ?? bookingMother.list(5),
      );
      inject(StoreRepositoryFake).setStores(seed.stores ?? storeMother.list(5));
    }),
  ]);
}
