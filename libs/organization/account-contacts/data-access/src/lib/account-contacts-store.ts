import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { ConversationLoader } from '@marketplace/entities/conversation/data-access';

/** The people on both sides of the relationship. */
@Service()
export class AccountContactsStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'organization/account-contacts';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  readonly conversations = moreOf(ConversationLoader);
  readonly conversation = oneOf(ConversationLoader);
}
