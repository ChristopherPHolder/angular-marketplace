import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Conversation,
  ConversationDraft,
} from '@marketplace/entities/conversation/model';
import {
  ConversationLoader,
  ConversationRepository,
} from '@marketplace/entities/conversation/data-access';
import { BookingLoader } from '@marketplace/entities/booking/data-access';

/** Fixing things without driving there. */
@Service()
export class RemoteHelpStore extends KindStore<
  Conversation,
  ConversationDraft
> {
  protected readonly domain = 'field-service/remote-help';
  protected readonly loader = inject(ConversationLoader);
  protected readonly repository = inject(ConversationRepository);
  protected override readonly moves = ['open', 'archived'] as const;
  readonly bookings = moreOf(BookingLoader);
  readonly booking = oneOf(BookingLoader);
}
