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
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
  provideBusinessRuleRepositoryFake,
} from '@marketplace/entities/business-rule/testing';
import { Release } from '@marketplace/entities/release/model';
import {
  ReleaseRepositoryFake,
  provideReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RuleReleasesSeed {
  readonly releases?: readonly Release[];
  readonly businessRules?: readonly BusinessRule[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRuleReleasesFakes({ releases: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ReleaseRepositoryFake).refuse(500)`.
 */
export function provideRuleReleasesFakes(
  seed: RuleReleasesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'rules-engine.rule-releases.view',
        'rules-engine.rule-releases.manage',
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
    provideReleaseRepositoryFake(),
    provideBusinessRuleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ReleaseRepositoryFake).setReleases(
        seed.releases ?? releaseMother.list(5),
      );
      inject(BusinessRuleRepositoryFake).setBusinessRules(
        seed.businessRules ?? businessRuleMother.list(5),
      );
    }),
  ]);
}
