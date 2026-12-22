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
  PAYMENT_PURPOSE_OPTIONS,
  Payment,
} from '@marketplace/entities/payment/model';
import { PaymentLabel } from '@marketplace/entities/payment/ui';
import { EscrowStatusPageItem } from '../escrow-status-page-item/escrow-status-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'purchase-escrow-status-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    EscrowStatusPageItem,
    MoneyPipe,
    PaymentLabel,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './escrow-status-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class EscrowStatusPageTable {
  readonly items = input.required<readonly Payment[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly purposeOptions = PAYMENT_PURPOSE_OPTIONS;
}
