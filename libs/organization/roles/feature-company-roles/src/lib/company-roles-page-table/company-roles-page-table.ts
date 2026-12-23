import { Component, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Role } from '@marketplace/entities/role/model';
import { RoleLabel } from '@marketplace/entities/role/ui';
import { CompanyRolesPageItem } from '../company-roles-page-item/company-roles-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'organization-company-roles-page-table',
  imports: [
    CompanyRolesPageItem,
    RoleLabel,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './company-roles-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class CompanyRolesPageTable {
  readonly items = input.required<readonly Role[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
