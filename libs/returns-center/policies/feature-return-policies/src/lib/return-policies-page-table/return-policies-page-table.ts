import { Component, input, model } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { Category } from '@marketplace/entities/category/model';
import { CategoryLabel } from '@marketplace/entities/category/ui';
import { ReturnPoliciesPageItem } from '../return-policies-page-item/return-policies-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'returns-center-return-policies-page-table',
  imports: [
    CategoryLabel,
    NumberPipe,
    ReturnPoliciesPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './return-policies-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class ReturnPoliciesPageTable {
  readonly items = input.required<readonly Category[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
