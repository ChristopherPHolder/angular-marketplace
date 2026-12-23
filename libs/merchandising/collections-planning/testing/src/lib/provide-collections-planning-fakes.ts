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
import { Collection } from '@marketplace/entities/collection/model';
import {
  CollectionRepositoryFake,
  collectionMother,
  provideCollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { Season } from '@marketplace/entities/season/model';
import {
  SeasonRepositoryFake,
  provideSeasonRepositoryFake,
  seasonMother,
} from '@marketplace/entities/season/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CollectionsPlanningSeed {
  readonly collections?: readonly Collection[];
  readonly seasons?: readonly Season[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCollectionsPlanningFakes({ collections: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CollectionRepositoryFake).refuse(500)`.
 */
export function provideCollectionsPlanningFakes(
  seed: CollectionsPlanningSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'merchandising.collections-planning.view',
        'merchandising.collections-planning.manage',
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
    provideCollectionRepositoryFake(),
    provideSeasonRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CollectionRepositoryFake).setCollections(
        seed.collections ?? collectionMother.list(5),
      );
      inject(SeasonRepositoryFake).setSeasons(
        seed.seasons ?? seasonMother.list(5),
      );
    }),
  ]);
}
