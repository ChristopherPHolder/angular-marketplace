import { Component, computed, input } from '@angular/core';
import { AttributeDefinition, columnsOf } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { CellPipe } from '../cell-pipe';
import { readTable, tableIn } from '../table';

/** Table on the page of a listing. */
@Component({
  selector: 'field-table-display',
  imports: [CellPipe, Table, TableContainer, TextPipe],
  templateUrl: './table-display.html',
  styles: `
    :host {
      display: block;
      min-inline-size: 0;
    }
    table {
      inline-size: auto;
      max-inline-size: none;
      font-variant-numeric: tabular-nums;
    }
    th[scope='row'] {
      font-weight: inherit;
      text-align: start;
    }
    /* A date over three lines is no date any more. */
    .short {
      white-space: nowrap;
    }
    .visually-hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `,
})
export class TableDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTable,
  });

  protected readonly table = computed(() =>
    tableIn(this.value() ?? [], columnsOf(this.attribute())),
  );
}
