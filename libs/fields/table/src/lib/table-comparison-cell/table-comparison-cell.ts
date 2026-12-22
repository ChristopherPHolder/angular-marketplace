import { Component, computed, input } from '@angular/core';
import { AttributeDefinition, columnsOf } from '@marketplace/core/catalog/util';
import { LinePipe } from '../line-pipe';
import { readTable } from '../table';

/** Table next to other listings. */
@Component({
  selector: 'field-table-comparison-cell',
  imports: [LinePipe],
  template: `
    <ul>
      @for (row of value(); track $index) {
        <li>{{ row | line: columns() }}</li>
      }
    </ul>
  `,
  styles: `
    ul {
      display: grid;
      gap: var(--space);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class TableComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTable,
  });

  protected readonly columns = computed(() => columnsOf(this.attribute()));
}
