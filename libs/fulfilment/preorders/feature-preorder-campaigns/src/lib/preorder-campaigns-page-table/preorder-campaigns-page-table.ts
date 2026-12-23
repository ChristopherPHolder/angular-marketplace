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
  ORDER_DELIVERY_MODE_OPTIONS,
  Order,
} from '@marketplace/entities/order/model';
import { OrderLabel } from '@marketplace/entities/order/ui';
import { PreorderCampaignsPageItem } from '../preorder-campaigns-page-item/preorder-campaigns-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'fulfilment-preorder-campaigns-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    OrderLabel,
    PreorderCampaignsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './preorder-campaigns-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class PreorderCampaignsPageTable {
  readonly items = input.required<readonly Order[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly deliveryModeOptions = ORDER_DELIVERY_MODE_OPTIONS;
}
