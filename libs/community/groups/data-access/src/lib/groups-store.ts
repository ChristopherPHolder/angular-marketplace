import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { MembersStore } from '@marketplace/community/members/data-access';

/** People who share something. */
@Service()
export class GroupsStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'community/groups';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly leavesTracesIn = [inject(MembersStore)];
}
