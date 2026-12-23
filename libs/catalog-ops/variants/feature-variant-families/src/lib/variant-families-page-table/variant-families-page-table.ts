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
import { VariantFamiliesPageItem } from '../variant-families-page-item/variant-families-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'catalog-ops-variant-families-page-table',
  imports: [
    CategoryLabel,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    VariantFamiliesPageItem,
  ],
  templateUrl: './variant-families-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class VariantFamiliesPageTable {
  readonly items = input.required<readonly Category[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}
