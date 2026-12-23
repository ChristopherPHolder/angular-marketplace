import { Component, computed, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  NOTHING_SELECTED,
  Selection,
  selectionState,
  toggle,
  toggleAll,
} from '@marketplace/core/tables/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Role } from '@marketplace/entities/role/model';
import { RoleLabel, RoleTitlePipe } from '@marketplace/entities/role/ui';
import { ReportPermissionsPageItem } from '../report-permissions-page-item/report-permissions-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'reporting-report-permissions-page-table',
  imports: [
    Checkbox,
    ReportPermissionsPageItem,
    RoleLabel,
    RoleTitlePipe,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './report-permissions-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
    ds-checkbox {
      display: inline-flex;
    }
  `,
})
export class ReportPermissionsPageTable {
  readonly items = input.required<readonly Role[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');

  readonly chosen = model<Selection>(NOTHING_SELECTED);

  private readonly ids = computed(() => this.items().map(({ id }) => id));
  protected readonly state = computed(() =>
    selectionState(this.chosen(), this.ids()),
  );

  protected choose(id: string): void {
    this.chosen.update((chosen) => toggle(chosen, id));
  }

  protected chooseAll(): void {
    this.chosen.update((chosen) => toggleAll(chosen, this.ids()));
  }
}
