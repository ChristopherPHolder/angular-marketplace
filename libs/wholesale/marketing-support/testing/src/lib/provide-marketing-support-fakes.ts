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
import { Budget } from '@marketplace/entities/budget/model';
import {
  BudgetRepositoryFake,
  budgetMother,
  provideBudgetRepositoryFake,
} from '@marketplace/entities/budget/testing';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface MarketingSupportSeed {
  readonly budgets?: readonly Budget[];
  readonly mediaAssets?: readonly MediaAsset[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideMarketingSupportFakes({ budgets: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(BudgetRepositoryFake).refuse(500)`.
 */
export function provideMarketingSupportFakes(
  seed: MarketingSupportSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'wholesale.marketing-support.view',
        'wholesale.marketing-support.manage',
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
    provideBudgetRepositoryFake(),
    provideMediaAssetRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(BudgetRepositoryFake).setBudgets(
        seed.budgets ?? budgetMother.list(5),
      );
      inject(MediaAssetRepositoryFake).setMediaAssets(
        seed.mediaAssets ?? mediaAssetMother.list(5),
      );
    }),
  ]);
}
