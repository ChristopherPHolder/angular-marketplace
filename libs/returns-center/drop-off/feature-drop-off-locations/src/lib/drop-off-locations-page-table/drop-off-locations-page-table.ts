import { Component, input, model } from '@angular/core';
import { ChoicePipe, TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  ADDRESS_USE_OPTIONS,
  Address,
} from '@marketplace/entities/address/model';
import { DropOffLocationsPageItem } from '../drop-off-locations-page-item/drop-off-locations-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'returns-center-drop-off-locations-page-table',
  imports: [
    ChoicePipe,
    DropOffLocationsPageItem,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './drop-off-locations-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class DropOffLocationsPageTable {
  readonly items = input.required<readonly Address[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly useOptions = ADDRESS_USE_OPTIONS;
}
