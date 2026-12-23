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
import { Booking } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  bookingMother,
  provideBookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { Conversation } from '@marketplace/entities/conversation/model';
import {
  ConversationRepositoryFake,
  conversationMother,
  provideConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RemoteHelpSeed {
  readonly conversations?: readonly Conversation[];
  readonly bookings?: readonly Booking[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRemoteHelpFakes({ conversations: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ConversationRepositoryFake).refuse(500)`.
 */
export function provideRemoteHelpFakes(
  seed: RemoteHelpSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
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
    provideBookingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ConversationRepositoryFake).setConversations(
        seed.conversations ?? conversationMother.list(5),
      );
      inject(BookingRepositoryFake).setBookings(
        seed.bookings ?? bookingMother.list(5),
      );
    }),
  ]);
}
