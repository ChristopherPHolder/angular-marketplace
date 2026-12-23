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
  RATE_CARD_ZONE_OPTIONS,
  RateCard,
} from '@marketplace/entities/rate-card/model';
import { RateCardLabel } from '@marketplace/entities/rate-card/ui';
import { ShippingZonesPageItem } from '../shipping-zones-page-item/shipping-zones-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'shipping-desk-shipping-zones-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    RateCardLabel,
    ShippingZonesPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './shipping-zones-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class ShippingZonesPageTable {
  readonly items = input.required<readonly RateCard[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly zoneOptions = RATE_CARD_ZONE_OPTIONS;
}
