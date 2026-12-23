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
import { CarriersPageItem } from '../carriers-page-item/carriers-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'shipping-desk-carriers-page-table',
  imports: [
    CarriersPageItem,
    ChoicePipe,
    ContractLabel,
    DatePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './carriers-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class CarriersPageTable {
  readonly items = input.required<readonly Contract[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = CONTRACT_KIND_OPTIONS;
}
