import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  SHIPMENT_DIRECTION_OPTIONS,
  Shipment,
} from '@marketplace/entities/shipment/model';
import { ShipmentLabel } from '@marketplace/entities/shipment/ui';
import { ExpectedReceiptsPageItem } from '../expected-receipts-page-item/expected-receipts-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'procurement-expected-receipts-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    ExpectedReceiptsPageItem,
    MoneyPipe,
    ShipmentLabel,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './expected-receipts-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class ExpectedReceiptsPageTable {
  readonly items = input.required<readonly Shipment[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly directionOptions = SHIPMENT_DIRECTION_OPTIONS;
}
