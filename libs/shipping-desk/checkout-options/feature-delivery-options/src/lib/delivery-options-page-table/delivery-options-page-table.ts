import { Component, input, model } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { Carrier } from '@marketplace/entities/carrier/model';
import { CarrierLabel } from '@marketplace/entities/carrier/ui';
import { DeliveryOptionsPageItem } from '../delivery-options-page-item/delivery-options-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'shipping-desk-delivery-options-page-table',
  imports: [
    CarrierLabel,
    DeliveryOptionsPageItem,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './delivery-options-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class DeliveryOptionsPageTable {
  readonly items = input.required<readonly Carrier[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
