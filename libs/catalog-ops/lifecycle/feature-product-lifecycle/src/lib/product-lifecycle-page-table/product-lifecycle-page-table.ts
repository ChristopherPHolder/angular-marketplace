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
import { ProductLifecyclePageItem } from '../product-lifecycle-page-item/product-lifecycle-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'catalog-ops-product-lifecycle-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    ProductLifecyclePageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TaskLabel,
    TextPipe,
  ],
  templateUrl: './product-lifecycle-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class ProductLifecyclePageTable {
  readonly items = input.required<readonly Task[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = TASK_KIND_OPTIONS;
}
