import { Component, input, model } from '@angular/core';
import { ChoicePipe, TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  ADDRESS_USE_OPTIONS,
  Address,
} from '@marketplace/entities/address/model';
import { PickupPointsPageItem } from '../pickup-points-page-item/pickup-points-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'fulfilment-pickup-points-page-table',
  imports: [
    ChoicePipe,
    PickupPointsPageItem,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './pickup-points-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class PickupPointsPageTable {
  readonly items = input.required<readonly Address[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly useOptions = ADDRESS_USE_OPTIONS;
}
