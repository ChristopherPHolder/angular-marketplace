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
import { Partner } from '@marketplace/entities/partner/model';
import {
  PartnerRepositoryFake,
  partnerMother,
  providePartnerRepositoryFake,
} from '@marketplace/entities/partner/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CreatorsSeed {
  readonly partners?: readonly Partner[];
  readonly mediaAssets?: readonly MediaAsset[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCreatorsFakes({ partners: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PartnerRepositoryFake).refuse(500)`.
 */
export function provideCreatorsFakes(
  seed: CreatorsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['marketing.creators.view', 'marketing.creators.manage'],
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
    providePartnerRepositoryFake(),
    provideMediaAssetRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PartnerRepositoryFake).setPartners(
        seed.partners ?? partnerMother.list(5),
      );
      inject(MediaAssetRepositoryFake).setMediaAssets(
        seed.mediaAssets ?? mediaAssetMother.list(5),
      );
    }),
  ]);
}
