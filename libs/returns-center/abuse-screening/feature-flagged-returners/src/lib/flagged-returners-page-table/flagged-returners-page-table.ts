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
import { FlaggedReturnersPageItem } from '../flagged-returners-page-item/flagged-returners-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'returns-center-flagged-returners-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    FlaggedReturnersPageItem,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    UserLabel,
  ],
  templateUrl: './flagged-returners-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class FlaggedReturnersPageTable {
  readonly items = input.required<readonly User[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly roleOptions = USER_ROLE_OPTIONS;
}
