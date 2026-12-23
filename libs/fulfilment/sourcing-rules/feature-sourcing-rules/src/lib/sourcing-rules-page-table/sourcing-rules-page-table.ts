import { Component, input, model } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { Store } from '@marketplace/entities/store/model';
import { StoreLabel } from '@marketplace/entities/store/ui';
import { SourcingRulesPageItem } from '../sourcing-rules-page-item/sourcing-rules-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'fulfilment-sourcing-rules-page-table',
  imports: [
    DatePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    SourcingRulesPageItem,
    StoreLabel,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './sourcing-rules-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class SourcingRulesPageTable {
  readonly items = input.required<readonly Store[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
