import { Component, input } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PriceIndexOptions } from '../price-index-options';

/** The numbers themselves, for who wants to know exactly. */
@Component({
  selector: 'discovery-price-index-table',
  imports: [MoneyPipe, Table, TableContainer, TextPipe],
  templateUrl: './price-index-table.html',
  styles: `
    td:last-child,
    th:last-child {
      text-align: end;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PriceIndexTable {
  readonly options = input.required<PriceIndexOptions>();
  readonly points = input.required<readonly ChartSlice[]>();
  readonly currency = input.required<string>();
}
