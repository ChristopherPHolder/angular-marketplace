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
import { Conversation } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
  provideConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CallsSeed {
  readonly conversations?: readonly Conversation[];
  readonly users?: readonly User[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCallsFakes({ conversations: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ConversationRepositoryFake).refuse(500)`.
 */
export function provideCallsFakes(seed: CallsSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['customers.calls.view', 'customers.calls.manage'],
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
    provideConversationRepositoryFake(),
    provideUserRepositoryFake(),
    provideOrderRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ConversationRepositoryFake).setConversations(
        seed.conversations ?? conversationMother.list(5),
      );
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
    }),
  ]);
}
