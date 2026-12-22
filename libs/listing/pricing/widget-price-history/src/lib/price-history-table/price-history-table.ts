import { Component, input } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PriceHistoryOptions } from '../price-history-options';

/** The numbers themselves, for who wants to know exactly. */
@Component({
  selector: 'listing-price-history-table',
  imports: [MoneyPipe, Table, TableContainer, TextPipe],
  templateUrl: './price-history-table.html',
  styles: `
    td:last-child,
    th:last-child {
      text-align: end;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PriceHistoryTable {
  readonly options = input.required<PriceHistoryOptions>();
  readonly points = input.required<readonly ChartSlice[]>();
  readonly currency = input.required<string>();
}
