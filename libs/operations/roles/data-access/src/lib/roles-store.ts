import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { User, UserDraft, UserRole } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { PeopleStore } from '@marketplace/operations/people/data-access';

/** Who on the team may do what. */
@Service()
export class RolesStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'operations/roles';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly leavesTracesIn = [inject(PeopleStore)];
  protected override readonly tells = [
    {
      on: 'assign',
      topic: 'role.changed',
      text: '{what} has a new role',
      value: 'name',
    },
  ] as const;

  /** Gives somebody another role. Nothing happens when they have it already. */
  async assign(user: User, role: UserRole): Promise<User> {
    if (user.role === role) return user;
    const assigned = await this.repository.change(user.id, { role });
    this.tell('assign', assigned);
    this.refresh();
    return assigned;
  }
}
