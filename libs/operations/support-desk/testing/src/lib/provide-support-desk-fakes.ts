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
import { Case } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { Conversation } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
  provideConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SupportDeskSeed {
  readonly cases?: readonly Case[];
  readonly conversations?: readonly Conversation[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSupportDeskFakes({ cases: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CaseRepositoryFake).refuse(500)`.
 */
export function provideSupportDeskFakes(
  seed: SupportDeskSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'operations.support-desk.view',
        'operations.support-desk.manage',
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
    provideCaseRepositoryFake(),
    provideConversationRepositoryFake(),
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CaseRepositoryFake).setCases(seed.cases ?? caseMother.list(5));
      inject(ConversationRepositoryFake).setConversations(
        seed.conversations ?? conversationMother.list(5),
      );
    }),
  ]);
}
