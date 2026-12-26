import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';

/** The people of a market. */
@Service()
export class MembersStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'community/members';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
}
