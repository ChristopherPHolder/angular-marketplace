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
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { Task } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  provideTaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface OnboardingProgramSeed {
  readonly sellers?: readonly Seller[];
  readonly tasks?: readonly Task[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideOnboardingProgramFakes({ sellers: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SellerRepositoryFake).refuse(500)`.
 */
export function provideOnboardingProgramFakes(
  seed: OnboardingProgramSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'seller-relations.onboarding-program.view',
        'seller-relations.onboarding-program.manage',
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
    provideSellerRepositoryFake(),
    provideTaskRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SellerRepositoryFake).setSellers(
        seed.sellers ?? sellerMother.list(5),
      );
      inject(TaskRepositoryFake).setTasks(seed.tasks ?? taskMother.list(5));
    }),
  ]);
}
