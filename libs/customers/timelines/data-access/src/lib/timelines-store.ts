import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { ConversationLoader } from '@marketplace/entities/conversation/data-access';

/** Every contact with a customer. */
@Service()
export class TimelinesStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'customers/timelines';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['blocked', 'active'] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
  readonly conversations = moreOf(ConversationLoader);
  readonly conversation = oneOf(ConversationLoader);
}
