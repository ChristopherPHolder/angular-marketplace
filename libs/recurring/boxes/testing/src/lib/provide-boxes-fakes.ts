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
import { Item } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { Subscription } from '@marketplace/entities/subscription/model';
import {
  SubscriptionRepositoryFake,
  provideSubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BoxesSeed {
  readonly subscriptions?: readonly Subscription[];
  readonly items?: readonly Item[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBoxesFakes({ subscriptions: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SubscriptionRepositoryFake).refuse(500)`.
 */
export function provideBoxesFakes(seed: BoxesSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['recurring.boxes.view', 'recurring.boxes.manage'],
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
    provideSubscriptionRepositoryFake(),
    provideItemRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SubscriptionRepositoryFake).setSubscriptions(
        seed.subscriptions ?? subscriptionMother.list(5),
      );
      inject(ItemRepositoryFake).setItems(seed.items ?? itemMother.list(5));
    }),
  ]);
}
