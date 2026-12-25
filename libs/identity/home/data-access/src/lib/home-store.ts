import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { RoleLoader } from '@marketplace/entities/role/data-access';

/** The accounts and their state. */
@Service()
export class HomeStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'identity/home';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['blocked', 'active', 'closed'] as const;
  readonly roles = moreOf(RoleLoader);
  readonly role = oneOf(RoleLoader);
}
