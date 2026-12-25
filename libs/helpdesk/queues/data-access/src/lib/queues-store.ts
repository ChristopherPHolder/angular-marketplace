import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Role, RoleDraft } from '@marketplace/entities/role/model';
import {
  RoleLoader,
  RoleRepository,
} from '@marketplace/entities/role/data-access';
import { CaseLoader } from '@marketplace/entities/case/data-access';

/** Who takes which kind of question. */
@Service()
export class QueuesStore extends KindStore<Role, RoleDraft> {
  protected readonly domain = 'helpdesk/queues';
  protected readonly loader = inject(RoleLoader);
  protected readonly repository = inject(RoleRepository);
  readonly cases = moreOf(CaseLoader);
  readonly supportCase = oneOf(CaseLoader);
}
