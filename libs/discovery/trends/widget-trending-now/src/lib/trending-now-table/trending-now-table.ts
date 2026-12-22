import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Category } from '@marketplace/entities/category/model';
import {
  CategoryLabel,
  CategoryTitlePipe,
} from '@marketplace/entities/category/ui';
import { TrendingNowOptions } from '../trending-now-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'discovery-trending-now-table',
  imports: [
    CategoryLabel,
    CategoryTitlePipe,
    Link,
    MarketLink,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './trending-now-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class TrendingNowTable {
  readonly options = input.required<TrendingNowOptions>();
  readonly categories = input.required<readonly Category[]>();
}
