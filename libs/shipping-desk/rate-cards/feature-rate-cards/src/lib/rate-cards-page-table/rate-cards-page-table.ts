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
import { RateCardsPageItem } from '../rate-cards-page-item/rate-cards-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'shipping-desk-rate-cards-page-table',
  imports: [
    CarrierLabel,
    NumberPipe,
    RateCardsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './rate-cards-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class RateCardsPageTable {
  readonly items = input.required<readonly Carrier[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
