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
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';
import { Policy } from '@marketplace/entities/policy/model';
import {
  PolicyRepositoryFake,
  policyMother,
  providePolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PhotoStandardsSeed {
  readonly mediaAssets?: readonly MediaAsset[];
  readonly policies?: readonly Policy[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePhotoStandardsFakes({ mediaAssets: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MediaAssetRepositoryFake).refuse(500)`.
 */
export function providePhotoStandardsFakes(
  seed: PhotoStandardsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'quality.photo-standards.view',
        'quality.photo-standards.manage',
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
    provideMediaAssetRepositoryFake(),
    providePolicyRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MediaAssetRepositoryFake).setMediaAssets(
        seed.mediaAssets ?? mediaAssetMother.list(5),
      );
      inject(PolicyRepositoryFake).setPolicies(
        seed.policies ?? policyMother.list(5),
      );
    }),
  ]);
}
