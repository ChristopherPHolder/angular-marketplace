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
import { Asset } from '@marketplace/entities/asset/model';
import {
  AssetRepositoryFake,
  assetMother,
  provideAssetRepositoryFake,
} from '@marketplace/entities/asset/testing';
import { Booking } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  bookingMother,
  provideBookingRepositoryFake,
} from '@marketplace/entities/booking/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SpacesSeed {
  readonly assets?: readonly Asset[];
  readonly bookings?: readonly Booking[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSpacesFakes({ assets: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AssetRepositoryFake).refuse(500)`.
 */
export function provideSpacesFakes(
  seed: SpacesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['facilities.spaces.view', 'facilities.spaces.manage'],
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
    provideAssetRepositoryFake(),
    provideBookingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AssetRepositoryFake).setAssets(seed.assets ?? assetMother.list(5));
      inject(BookingRepositoryFake).setBookings(
        seed.bookings ?? bookingMother.list(5),
      );
    }),
  ]);
}
