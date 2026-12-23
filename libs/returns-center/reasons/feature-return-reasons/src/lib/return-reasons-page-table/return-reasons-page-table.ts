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
import { ITEM_KIND_OPTIONS, Item } from '@marketplace/entities/item/model';
import { ItemLabel } from '@marketplace/entities/item/ui';
import { ReturnReasonsPageItem } from '../return-reasons-page-item/return-reasons-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'returns-center-return-reasons-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    ItemLabel,
    MoneyPipe,
    ReturnReasonsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './return-reasons-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class ReturnReasonsPageTable {
  readonly items = input.required<readonly Item[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = ITEM_KIND_OPTIONS;
}
