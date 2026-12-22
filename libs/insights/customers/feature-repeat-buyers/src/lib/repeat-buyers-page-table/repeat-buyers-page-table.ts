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
import { USER_ROLE_OPTIONS, User } from '@marketplace/entities/user/model';
import { UserLabel } from '@marketplace/entities/user/ui';
import { RepeatBuyersPageItem } from '../repeat-buyers-page-item/repeat-buyers-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'insights-repeat-buyers-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    NumberPipe,
    RepeatBuyersPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    UserLabel,
  ],
  templateUrl: './repeat-buyers-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class RepeatBuyersPageTable {
  readonly items = input.required<readonly User[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly roleOptions = USER_ROLE_OPTIONS;
}
