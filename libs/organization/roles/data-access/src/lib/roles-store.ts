import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Role, RoleDraft } from '@marketplace/entities/role/model';
import {
  RoleLoader,
  RoleRepository,
} from '@marketplace/entities/role/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Bundles of rights people are given. */
@Service()
export class RolesStore extends KindStore<Role, RoleDraft> {
  protected readonly domain = 'organization/roles';
  protected readonly loader = inject(RoleLoader);
  protected readonly repository = inject(RoleRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
