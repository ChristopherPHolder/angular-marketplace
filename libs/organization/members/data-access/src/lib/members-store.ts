import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { RoleLoader } from '@marketplace/entities/role/data-access';

/** People who may act for the company. */
@Service()
export class MembersStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'organization/members';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['active', 'blocked'] as const;
  readonly roles = moreOf(RoleLoader);
  readonly role = oneOf(RoleLoader);
}
