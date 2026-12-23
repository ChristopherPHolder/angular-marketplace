import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { TASK_KIND_OPTIONS, Task } from '@marketplace/entities/task/model';
import { TaskLabel } from '@marketplace/entities/task/ui';
import { PlannedPriceChangesPageItem } from '../planned-price-changes-page-item/planned-price-changes-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'contract-pricing-planned-price-changes-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    PlannedPriceChangesPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TaskLabel,
    TextPipe,
  ],
  templateUrl: './planned-price-changes-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class PlannedPriceChangesPageTable {
  readonly items = input.required<readonly Task[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = TASK_KIND_OPTIONS;
}
