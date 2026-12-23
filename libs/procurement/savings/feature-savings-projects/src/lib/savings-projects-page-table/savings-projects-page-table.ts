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
import { SavingsProjectsPageItem } from '../savings-projects-page-item/savings-projects-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'procurement-savings-projects-page-table',
  imports: [
    ChoicePipe,
    ContractLabel,
    DatePipe,
    MoneyPipe,
    SavingsProjectsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './savings-projects-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class SavingsProjectsPageTable {
  readonly items = input.required<readonly Contract[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = CONTRACT_KIND_OPTIONS;
}
