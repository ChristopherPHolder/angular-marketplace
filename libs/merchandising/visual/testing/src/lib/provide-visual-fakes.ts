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
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface VisualSeed {
  readonly mediaAssets?: readonly MediaAsset[];
  readonly collections?: readonly Collection[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideVisualFakes({ mediaAssets: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MediaAssetRepositoryFake).refuse(500)`.
 */
export function provideVisualFakes(
  seed: VisualSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['merchandising.visual.view', 'merchandising.visual.manage'],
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
    provideMediaAssetRepositoryFake(),
    provideCollectionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MediaAssetRepositoryFake).setMediaAssets(
        seed.mediaAssets ?? mediaAssetMother.list(5),
      );
      inject(CollectionRepositoryFake).setCollections(
        seed.collections ?? collectionMother.list(5),
      );
    }),
  ]);
}
