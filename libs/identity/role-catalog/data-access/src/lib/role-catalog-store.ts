import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Role, RoleDraft } from '@marketplace/entities/role/model';
import {
  RoleLoader,
  RoleRepository,
} from '@marketplace/entities/role/data-access';
import { PolicyLoader } from '@marketplace/entities/policy/data-access';

/** The roles and what they allow. */
@Service()
export class RoleCatalogStore extends KindStore<Role, RoleDraft> {
  protected readonly domain = 'identity/role-catalog';
  protected readonly loader = inject(RoleLoader);
  protected readonly repository = inject(RoleRepository);
  protected override readonly moves = ['active', 'retired'] as const;
  readonly policies = moreOf(PolicyLoader);
  readonly policy = oneOf(PolicyLoader);
}
