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
import { HostedCatalogsPageItem } from '../hosted-catalogs-page-item/hosted-catalogs-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'procurement-hosted-catalogs-page-table',
  imports: [
    CatalogLabel,
    ChoicePipe,
    DatePipe,
    HostedCatalogsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './hosted-catalogs-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class HostedCatalogsPageTable {
  readonly items = input.required<readonly Catalog[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly languageOptions = CATALOG_LANGUAGE_OPTIONS;
}
