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
import { Rental } from '@marketplace/entities/rental/model';
import {
  RentalRepositoryFake,
  provideRentalRepositoryFake,
  rentalMother,
} from '@marketplace/entities/rental/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AssetReturnsSeed {
  readonly rentals?: readonly Rental[];
  readonly assets?: readonly Asset[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAssetReturnsFakes({ rentals: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RentalRepositoryFake).refuse(500)`.
 */
export function provideAssetReturnsFakes(
  seed: AssetReturnsSeed = {},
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
    provideRentalRepositoryFake(),
    provideAssetRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RentalRepositoryFake).setRentals(
        seed.rentals ?? rentalMother.list(5),
      );
      inject(AssetRepositoryFake).setAssets(seed.assets ?? assetMother.list(5));
    }),
  ]);
}
