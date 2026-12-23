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
  COLLECTION_KIND_OPTIONS,
  Collection,
} from '@marketplace/entities/collection/model';
import { CollectionLabel } from '@marketplace/entities/collection/ui';
import { LookbooksPageItem } from '../lookbooks-page-item/lookbooks-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'merchandising-lookbooks-page-table',
  imports: [
    ChoicePipe,
    CollectionLabel,
    DatePipe,
    LookbooksPageItem,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './lookbooks-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class LookbooksPageTable {
  readonly items = input.required<readonly Collection[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = COLLECTION_KIND_OPTIONS;
}
