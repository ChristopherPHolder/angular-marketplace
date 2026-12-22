import { Component, input, model } from '@angular/core';
import {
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
import { Offer } from '@marketplace/entities/offer/model';
import { OfferLabel } from '@marketplace/entities/offer/ui';
import { MyOffersPageItem } from '../my-offers-page-item/my-offers-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'purchase-my-offers-page-table',
  imports: [
    DatePipe,
    MoneyPipe,
    MyOffersPageItem,
    OfferLabel,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './my-offers-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class MyOffersPageTable {
  readonly items = input.required<readonly Offer[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
