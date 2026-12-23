import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Conversation } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
  provideConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ForumsSeed {
  readonly conversations?: readonly Conversation[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideForumsFakes({ conversations: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ConversationRepositoryFake).refuse(500)`.
 */
export function provideForumsFakes(
  seed: ForumsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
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
    provideEnvironmentInitializer(() => {
      inject(ConversationRepositoryFake).setConversations(
        seed.conversations ?? conversationMother.list(5),
      );
    }),
  ]);
}
