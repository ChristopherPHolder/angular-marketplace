import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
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
import {
  METRIC_GROUP_OPTIONS,
  Metric,
} from '@marketplace/entities/metric/model';
import { UsageMetersPageItem } from '../usage-meters-page-item/usage-meters-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'recurring-usage-meters-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    UsageMetersPageItem,
  ],
  templateUrl: './usage-meters-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class UsageMetersPageTable {
  readonly items = input.required<readonly Metric[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly groupOptions = METRIC_GROUP_OPTIONS;
}
