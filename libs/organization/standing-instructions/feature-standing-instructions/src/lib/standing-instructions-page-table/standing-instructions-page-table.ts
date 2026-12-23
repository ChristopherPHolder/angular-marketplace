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
  DOCUMENT_KIND_OPTIONS,
  Document,
} from '@marketplace/entities/document/model';
import { DocumentLabel } from '@marketplace/entities/document/ui';
import { StandingInstructionsPageItem } from '../standing-instructions-page-item/standing-instructions-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'organization-standing-instructions-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    DocumentLabel,
    MoneyPipe,
    SortHeader,
    SortedBy,
    StandingInstructionsPageItem,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './standing-instructions-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class StandingInstructionsPageTable {
  readonly items = input.required<readonly Document[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = DOCUMENT_KIND_OPTIONS;
}
