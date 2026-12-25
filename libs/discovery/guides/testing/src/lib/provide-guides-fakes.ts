import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Guide } from '@marketplace/entities/guide/model';
import {
  GuideRepositoryFake,
  guideMother,
  provideGuideRepositoryFake,
} from '@marketplace/entities/guide/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface GuidesSeed {
  readonly guides?: readonly Guide[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideGuidesFakes({ guides: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(GuideRepositoryFake).refuse(500)`.
 */
export function provideGuidesFakes(
  seed: GuidesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideApiClientFake(),
    provideActionsFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideGuideRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(GuideRepositoryFake).set(seed.guides ?? guideMother.list(5));
    }),
  ]);
}
