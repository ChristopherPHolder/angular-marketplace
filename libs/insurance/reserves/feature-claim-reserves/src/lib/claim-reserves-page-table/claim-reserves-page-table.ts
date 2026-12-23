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
import { CLAIM_REASON_OPTIONS, Claim } from '@marketplace/entities/claim/model';
import { ClaimLabel } from '@marketplace/entities/claim/ui';
import { ClaimReservesPageItem } from '../claim-reserves-page-item/claim-reserves-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'insurance-claim-reserves-page-table',
  imports: [
    ChoicePipe,
    ClaimLabel,
    ClaimReservesPageItem,
    DatePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './claim-reserves-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class ClaimReservesPageTable {
  readonly items = input.required<readonly Claim[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly reasonOptions = CLAIM_REASON_OPTIONS;
}
