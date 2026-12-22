import { Component, computed, inject, input, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  SortHeader,
  Table,
  TableContainer,
  TableSort,
} from '@marketplace/design-system/table';
import { Lines, orderLines, sumOf } from '@marketplace/product/basics/util';
import { CellPipe } from '../cell/cell-pipe';

/** The lines a seller wrote, to sort by any column and to add up. */
@Component({
  selector: 'product-lines-table',
  imports: [AmountPipe, CellPipe, SortHeader, Table, TableContainer, TextPipe],
  templateUrl: './lines-table.html',
  styles: `
    :host {
      display: block;
    }
    tfoot td {
      border-block-start: 2px solid var(--color-border);
    }
  `,
})
export class LinesTable {
  private readonly texts = inject(Texts);

  readonly of = input.required<Lines>();
  /** What the table is about, for people who can't see it. */
  readonly label = input.required<string>();
  /** The names of columns to add up. */
  readonly sums = input<readonly string[]>([]);
  /** How many lines to show. All of them count for the sums. */
  readonly most = input(Infinity);

  protected readonly order = signal<TableSort | undefined>(undefined);
  protected readonly shown = computed(() => {
    const { columns, lines } = this.of();
    return orderLines(
      lines,
      this.order(),
      columns,
      this.texts.language(),
    ).slice(0, this.most());
  });
  protected readonly added = computed(() => {
    const { columns, lines } = this.of();
    const added = columns.map((column) => ({
      column,
      sum:
        column.type === 'number' && this.sums().includes(column.name)
          ? sumOf(lines, column)
          : undefined,
    }));
    return lines.length && added.some(({ sum }) => sum !== undefined)
      ? added
      : [];
  });
}
