import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Role, RoleDraft } from '@marketplace/entities/role/model';
import {
  RoleLoader,
  RoleRepository,
} from '@marketplace/entities/role/data-access';
import { ReportLoader } from '@marketplace/entities/report/data-access';

/** Who may see which figures. */
@Service()
export class AccessToDataStore extends KindStore<Role, RoleDraft> {
  protected readonly domain = 'reporting/access-to-data';
  protected readonly loader = inject(RoleLoader);
  protected readonly repository = inject(RoleRepository);
  protected override readonly moves = ['active', 'retired'] as const;
  readonly reports = moreOf(ReportLoader);
  readonly report = oneOf(ReportLoader);
}
