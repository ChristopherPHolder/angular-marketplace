import { Component, computed, input } from '@angular/core';
import { AttributeDefinition, columnsOf } from '@marketplace/core/catalog/util';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { LinePipe } from '../line-pipe';
import { readTable } from '../table';

/** In a table, one line high: the first line, and how many more there are. */
@Component({
  selector: 'field-table-table-cell',
  imports: [LinePipe, NumberPipe],
  template: `
    @if (value(); as rows) {
      {{ rows[0] | line: columns() }}
      @if (rows.length > 1) {
        +{{ rows.length - 1 | number }}
      }
    }
  `,
  styles: `
    :host {
      white-space: nowrap;
    }
  `,
})
export class TableTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTable,
  });

  protected readonly columns = computed(() => columnsOf(this.attribute()));
}
