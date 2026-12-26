import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Role } from '@marketplace/entities/role/model';
import { RoleRepository } from './role-repository';

/** Loads roles for a page, and follows what is asked for. */
@Service()
export class RoleLoader extends KindLoader<Role> {
  protected readonly repository = inject(RoleRepository);
}
