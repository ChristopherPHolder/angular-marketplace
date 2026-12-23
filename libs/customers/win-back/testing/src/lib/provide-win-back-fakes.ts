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
import { Promotion } from '@marketplace/entities/promotion/model';
import {
  PromotionRepositoryFake,
  promotionMother,
  providePromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';
import { provideSegmentRepositoryFake } from '@marketplace/entities/segment/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface WinBackSeed {
  readonly users?: readonly User[];
  readonly promotions?: readonly Promotion[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideWinBackFakes({ users: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(UserRepositoryFake).refuse(500)`.
 */
export function provideWinBackFakes(
  seed: WinBackSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['customers.win-back.view', 'customers.win-back.manage'],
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
    provideUserRepositoryFake(),
    providePromotionRepositoryFake(),
    provideSegmentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
      inject(PromotionRepositoryFake).setPromotions(
        seed.promotions ?? promotionMother.list(5),
      );
    }),
  ]);
}
