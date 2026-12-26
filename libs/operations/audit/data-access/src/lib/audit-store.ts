import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { PeopleStore } from '@marketplace/operations/people/data-access';

/** Who did what. */
@Service()
export class AuditStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'operations/audit';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly hears = [
    'market.published',
    'role.changed',
    'support-access.started',
    'module.switched',
  ];
  protected override readonly leavesTracesIn = [inject(PeopleStore)];
}
