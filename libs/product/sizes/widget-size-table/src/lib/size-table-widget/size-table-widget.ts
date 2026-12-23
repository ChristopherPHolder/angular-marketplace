import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Badge } from '@marketplace/design-system/badge';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Frame } from '@marketplace/product/basics/ui';
import { MySizes, injectSizes } from '@marketplace/product/sizes/data-access';
import { UnitSwitch } from '@marketplace/product/sizes/ui';
import { cellIn, isLength } from '@marketplace/product/sizes/util';
import { SIZE_TABLE } from '../size-table-options';

/** Every size, whom it is for, and which of them is this one or yours. */
@Component({
  selector: 'product-size-table-widget',
  imports: [Badge, Frame, Table, TableContainer, TextPipe, UnitSwitch],
  templateUrl: './size-table-widget.html',
  styleUrl: './size-table-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class SizeTableWidget {
  protected readonly my = inject(MySizes);
  protected readonly options = SIZE_TABLE.read(injectWidget().options);
  private readonly sizes = injectSizes(this.options);
  protected readonly listing = this.sizes.listing;

  protected readonly columns = computed(() => {
    const chart = this.sizes.chart();
    if (!chart) return [];
    return [...chart.systems, ...chart.measures].map((column) => ({
      ...column,
      // The label says the unit once, instead of every cell.
      unit: isLength(column.unit) ? this.my.unit() : column.unit,
      from: column.unit,
    }));
  });
  protected readonly canSwitch = computed(
    () => (this.sizes.chart()?.measures.length ?? 0) > 0,
  );
  protected readonly rows = computed(() => {
    const own = this.sizes.own();
    const mine = this.sizes.mine()?.name;
    return (this.sizes.chart()?.rows ?? []).map(({ name, cells }) => ({
      name,
      isThis: name === own,
      isMine: name === mine,
      cells: this.columns().map((column) => ({
        column,
        text: isLength(column.from)
          ? cellIn(cells[column.name], column.from, this.my.unit())
          : cells[column.name],
      })),
    }));
  });
}
