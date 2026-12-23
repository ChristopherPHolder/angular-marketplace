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
import {
  CATALOG_LANGUAGE_OPTIONS,
  Catalog,
} from '@marketplace/entities/catalog/model';
import { CatalogLabel } from '@marketplace/entities/catalog/ui';
import { BuyingGuidesPageItem } from '../buying-guides-page-item/buying-guides-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'procurement-buying-guides-page-table',
  imports: [
    BuyingGuidesPageItem,
    CatalogLabel,
    ChoicePipe,
    DatePipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './buying-guides-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class BuyingGuidesPageTable {
  readonly items = input.required<readonly Catalog[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly languageOptions = CATALOG_LANGUAGE_OPTIONS;
}
