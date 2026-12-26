import { Component, input, model } from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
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
  Order,
  ORDER_DELIVERY_MODE_OPTIONS,
  ORDER_KIND,
} from '@marketplace/entities/order/model';
import { WarrantiesPageItem } from '../warranties-page-item/warranties-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'orders-warranties-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    KindLabel,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    WarrantiesPageItem,
  ],
  templateUrl: './warranties-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class WarrantiesPageTable {
  protected readonly orderKind = ORDER_KIND;
  readonly items = input.required<readonly Order[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly deliveryModeOptions = ORDER_DELIVERY_MODE_OPTIONS;
}
