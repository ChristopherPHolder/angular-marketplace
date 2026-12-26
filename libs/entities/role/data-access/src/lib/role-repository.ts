import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Role, RoleDraft, ROLE_KIND } from '@marketplace/entities/role/model';

/** The roles of the current market, from our own backend. */
@Service()
export class RoleRepository extends KindRepository<Role, RoleDraft> {
  readonly kind = ROLE_KIND;
}
