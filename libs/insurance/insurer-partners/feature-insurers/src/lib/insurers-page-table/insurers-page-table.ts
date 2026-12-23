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
  CONTRACT_KIND_OPTIONS,
  Contract,
} from '@marketplace/entities/contract/model';
import { ContractLabel } from '@marketplace/entities/contract/ui';
import { InsurersPageItem } from '../insurers-page-item/insurers-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'insurance-insurers-page-table',
  imports: [
    ChoicePipe,
    ContractLabel,
    DatePipe,
    InsurersPageItem,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './insurers-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class InsurersPageTable {
  readonly items = input.required<readonly Contract[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = CONTRACT_KIND_OPTIONS;
}
